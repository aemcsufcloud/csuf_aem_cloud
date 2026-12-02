package com.csuf.cloud.core.adminconsole;

import java.net.URI;
import java.net.URLEncoder;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.nio.charset.StandardCharsets;
import java.time.Duration;
import java.util.ArrayList;
import java.util.List;

import org.apache.commons.lang3.StringUtils;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import com.google.gson.JsonArray;
import com.google.gson.JsonElement;
import com.google.gson.JsonObject;
import com.google.gson.JsonParser;

/**
 * UMAPI client — paginated {@code Get Users by Group}.
 */
public class UmapiClient {

    private static final Logger LOG = LoggerFactory.getLogger(UmapiClient.class);

    private static final String UMAPI_USERS_BASE = "https://usermanagement.adobe.io/v2/usermanagement/users/";

    private static final String UMAPI_USER_BY_EMAIL_BASE =
            "https://usermanagement.adobe.io/v2/usermanagement/organizations/";

    private final HttpClient httpClient = HttpClient.newBuilder().connectTimeout(Duration.ofSeconds(60)).build();

    private final String orgId;
    private final String groupName;
    private final String apiKey;
    private final int requestDelayMs;
    private final boolean excludeGroups;

    public UmapiClient(String orgId, String groupName, String apiKey, int requestDelayMs, boolean excludeGroups) {
        this.orgId = orgId;
        this.groupName = groupName;
        this.apiKey = apiKey;
        this.requestDelayMs = requestDelayMs;
        this.excludeGroups = excludeGroups;
    }

    public JsonObject fetchUserByEmail(String accessToken, String email, String domain) throws Exception {
        String encodedEmail = URLEncoder.encode(email.trim(), StandardCharsets.UTF_8);
        String url = UMAPI_USER_BY_EMAIL_BASE + orgId + "/users/" + encodedEmail;
        if (StringUtils.isNotBlank(domain)) {
            url += "?domain=" + URLEncoder.encode(domain.trim(), StandardCharsets.UTF_8);
        }
        JsonObject body = getJson(url, accessToken);
        if (body.has("user") && body.get("user").isJsonObject()) {
            return body.getAsJsonObject("user");
        }
        throw new IllegalStateException("UMAPI user not found for email: " + email);
    }

    public List<JsonObject> fetchAllUsersInGroup(String accessToken, Integer maxUsers) throws Exception {
        List<JsonObject> users = new ArrayList<>();
        String encodedGroup = URLEncoder.encode(groupName, StandardCharsets.UTF_8);
        int page = 0;
        boolean lastPage = false;

        while (!lastPage) {
            String query = "?directOnly=false";
            if (excludeGroups) {
                query += "&excludeGroups=true";
            }
            String url = UMAPI_USERS_BASE + orgId + "/" + page + "/" + encodedGroup + query;
            JsonObject pageBody = getJson(url, accessToken);
            JsonArray batch = pageBody.has("users") && pageBody.get("users").isJsonArray()
                    ? pageBody.getAsJsonArray("users")
                    : new JsonArray();
            for (JsonElement el : batch) {
                if (el.isJsonObject()) {
                    users.add(el.getAsJsonObject());
                }
                if (maxUsers != null && users.size() >= maxUsers) {
                    LOG.info("UMAPI fetch stopped at limit {}", maxUsers);
                    return users;
                }
            }
            lastPage = pageBody.has("lastPage") && pageBody.get("lastPage").getAsBoolean();
            LOG.info("UMAPI page {} returned {} users (running total {})", page, batch.size(), users.size());
            page++;
            if (!lastPage && requestDelayMs > 0) {
                Thread.sleep(requestDelayMs);
            }
        }
        return users;
    }

    private JsonObject getJson(String url, String accessToken) throws Exception {
        HttpRequest request = HttpRequest.newBuilder()
                .uri(URI.create(url))
                .header("Authorization", "Bearer " + accessToken)
                .header("X-Api-Key", apiKey)
                .header("Content-Type", "application/json")
                .GET()
                .timeout(Duration.ofSeconds(120))
                .build();
        HttpResponse<String> response = httpClient.send(request, HttpResponse.BodyHandlers.ofString());
        if (response.statusCode() == 429) {
            LOG.warn("UMAPI rate limited; backing off {} ms", requestDelayMs * 2);
            Thread.sleep(requestDelayMs * 2L);
            return getJson(url, accessToken);
        }
        if (response.statusCode() >= 400) {
            throw new IllegalStateException("UMAPI GET failed: HTTP " + response.statusCode() + " " + response.body());
        }
        return JsonParser.parseString(response.body()).getAsJsonObject();
    }
}