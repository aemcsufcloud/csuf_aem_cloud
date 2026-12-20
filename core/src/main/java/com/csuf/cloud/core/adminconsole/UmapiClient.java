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
        return fetchUsersInGroup(accessToken, 1, maxUsers, maxUsers);
    }

    /**
     * Fetch a 1-based inclusive user range. Jumps to the UMAPI page that contains
     * {@code start} so a later browser batch does not re-read every earlier page.
     */
    public List<JsonObject> fetchUsersInGroup(String accessToken, Integer start, Integer end, Integer maxUsers)
            throws Exception {
        int from = (start == null || start < 1) ? 1 : start;
        Integer to = end;
        if (to == null && maxUsers != null) {
            to = from + maxUsers - 1;
        }
        if (to != null && to < from) {
            throw new IllegalArgumentException("end must be greater than or equal to start");
        }

        UmapiPage firstPage = getGroupPage(accessToken, 0);
        int pageSize = firstPage.pageSize > 0 ? firstPage.pageSize : firstPage.users.size();
        if (pageSize <= 0) {
            return new ArrayList<>();
        }

        int firstPageIndex = (from - 1) / pageSize;
        if (firstPageIndex > 0 && firstPage.lastPage) {
            return new ArrayList<>();
        }
        int lastPageIndex = to == null ? Integer.MAX_VALUE : (to - 1) / pageSize;
        List<JsonObject> collected = new ArrayList<>();
        int page = firstPageIndex;
        boolean lastPage = false;

        if (firstPageIndex > 0 && requestDelayMs > 0) {
            Thread.sleep(requestDelayMs);
        }

        while (!lastPage && page <= lastPageIndex) {
            UmapiPage current = page == 0 ? firstPage : getGroupPage(accessToken, page);
            if (current.currentPage >= 0 && current.currentPage != page) {
                LOG.info("UMAPI returned page {} for requested page {}; range is past the end",
                        current.currentPage, page);
                break;
            }
            collected.addAll(current.users);
            lastPage = current.lastPage;
            LOG.info("UMAPI page {} returned {} users (page size {})", page, current.users.size(), pageSize);
            page++;
            if (!lastPage && page <= lastPageIndex && requestDelayMs > 0) {
                Thread.sleep(requestDelayMs);
            }
        }

        int collectedStartIndex = firstPageIndex * pageSize;
        int sliceFrom = Math.max(0, (from - 1) - collectedStartIndex);
        int sliceTo = collected.size();
        if (to != null) {
            sliceTo = Math.min(collected.size(), to - collectedStartIndex);
        }
        if (sliceFrom >= sliceTo) {
            return new ArrayList<>();
        }
        return new ArrayList<>(collected.subList(sliceFrom, sliceTo));
    }

    private UmapiPage getGroupPage(String accessToken, int page) throws Exception {
        String encodedGroup = URLEncoder.encode(groupName, StandardCharsets.UTF_8);
        String query = "?directOnly=false";
        if (excludeGroups) {
            query += "&excludeGroups=true";
        }
        String url = UMAPI_USERS_BASE + orgId + "/" + page + "/" + encodedGroup + query;
        HttpResponse<String> response = sendGet(url, accessToken);
        JsonObject body = JsonParser.parseString(response.body()).getAsJsonObject();
        List<JsonObject> users = new ArrayList<>();
        JsonArray batch = body.has("users") && body.get("users").isJsonArray()
                ? body.getAsJsonArray("users")
                : new JsonArray();
        for (JsonElement el : batch) {
            if (el.isJsonObject()) {
                users.add(el.getAsJsonObject());
            }
        }
        int pageSize = response.headers().firstValue("X-Page-Size").map(UmapiClient::parseIntOrZero).orElse(0);
        int currentPage = response.headers().firstValue("X-Current-Page").map(UmapiClient::parseIntOrZero).orElse(-1);
        boolean lastPage = body.has("lastPage") && body.get("lastPage").getAsBoolean();
        return new UmapiPage(users, pageSize, currentPage, lastPage);
    }

    private JsonObject getJson(String url, String accessToken) throws Exception {
        HttpResponse<String> response = sendGet(url, accessToken);
        return JsonParser.parseString(response.body()).getAsJsonObject();
    }

    private HttpResponse<String> sendGet(String url, String accessToken) throws Exception {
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
            return sendGet(url, accessToken);
        }
        if (response.statusCode() >= 400) {
            throw new IllegalStateException("UMAPI GET failed: HTTP " + response.statusCode() + " " + response.body());
        }
        return response;
    }

    private static int parseIntOrZero(String value) {
        try {
            return Integer.parseInt(value);
        } catch (NumberFormatException e) {
            return 0;
        }
    }

    private static final class UmapiPage {
        private final List<JsonObject> users;
        private final int pageSize;
        private final int currentPage;
        private final boolean lastPage;

        private UmapiPage(List<JsonObject> users, int pageSize, int currentPage, boolean lastPage) {
            this.users = users;
            this.pageSize = pageSize;
            this.currentPage = currentPage;
            this.lastPage = lastPage;
        }
    }
}