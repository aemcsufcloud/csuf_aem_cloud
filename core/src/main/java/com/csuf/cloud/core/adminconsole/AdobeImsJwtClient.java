package com.csuf.cloud.core.adminconsole;

import java.net.URI;
import java.net.URLEncoder;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.nio.charset.StandardCharsets;
import java.security.KeyFactory;
import java.security.PrivateKey;
import java.security.Signature;
import java.security.spec.PKCS8EncodedKeySpec;
import java.time.Duration;
import java.time.Instant;
import java.util.Base64;

import org.apache.commons.lang3.StringUtils;
import org.json.JSONObject;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

/**
 * Adobe IMS access for UMAPI: OAuth Server-to-Server ({@code client_credentials}) or legacy JWT exchange.
 */
public final class AdobeImsJwtClient {

    private static final Logger LOG = LoggerFactory.getLogger(AdobeImsJwtClient.class);

    private final HttpClient httpClient = HttpClient.newBuilder().connectTimeout(Duration.ofSeconds(60)).build();

    public String getAccessToken(
            String clientId,
            String clientSecret,
            String orgId,
            String technicalAccountId,
            String privateKeyPem,
            String imsHost,
            String oauthScopes) throws Exception {
        if (StringUtils.isBlank(privateKeyPem)) {
            return getAccessTokenClientCredentials(clientId, clientSecret, imsHost, oauthScopes);
        }
        String jwt = buildJwt(clientId, orgId, technicalAccountId, privateKeyPem, imsHost);
        String body = "client_id=" + urlEncode(clientId)
                + "&client_secret=" + urlEncode(clientSecret)
                + "&jwt_token=" + urlEncode(jwt);
        HttpRequest request = HttpRequest.newBuilder()
                .uri(URI.create(imsHost + "/ims/exchange/jwt"))
                .header("Content-Type", "application/x-www-form-urlencoded")
                .POST(HttpRequest.BodyPublishers.ofString(body))
                .timeout(Duration.ofSeconds(60))
                .build();
        HttpResponse<String> response = httpClient.send(request, HttpResponse.BodyHandlers.ofString());
        if (response.statusCode() >= 400) {
            throw new IllegalStateException("IMS JWT exchange failed: HTTP " + response.statusCode() + " " + response.body());
        }
        JSONObject json = new JSONObject(response.body());
        if (!json.has("access_token")) {
            throw new IllegalStateException("IMS response missing access_token: " + response.body());
        }
        return json.getString("access_token");
    }

    /**
     * OAuth Server-to-Server (no private.key) — POST /ims/token/v3.
     */
    public String getAccessTokenClientCredentials(
            String clientId, String clientSecret, String imsHost, String scopes) throws Exception {
        String scopeValue = StringUtils.defaultIfBlank(scopes, "openid,AdobeID,user_management_sdk");
        String body = "grant_type=client_credentials"
                + "&client_id=" + urlEncode(clientId)
                + "&client_secret=" + urlEncode(clientSecret)
                + "&scope=" + urlEncode(scopeValue);
        HttpRequest request = HttpRequest.newBuilder()
                .uri(URI.create(imsHost + "/ims/token/v3"))
                .header("Content-Type", "application/x-www-form-urlencoded")
                .POST(HttpRequest.BodyPublishers.ofString(body))
                .timeout(Duration.ofSeconds(60))
                .build();
        HttpResponse<String> response = httpClient.send(request, HttpResponse.BodyHandlers.ofString());
        if (response.statusCode() >= 400) {
            throw new IllegalStateException(
                    "IMS client_credentials failed: HTTP " + response.statusCode() + " " + response.body());
        }
        JSONObject json = new JSONObject(response.body());
        if (!json.has("access_token")) {
            throw new IllegalStateException("IMS response missing access_token: " + response.body());
        }
        LOG.debug("IMS access token obtained via OAuth Server-to-Server");
        return json.getString("access_token");
    }

    static String buildJwt(
            String clientId,
            String orgId,
            String technicalAccountId,
            String privateKeyPem,
            String imsHost) throws Exception {
        long exp = Instant.now().getEpochSecond() + 3600;
        String header = base64UrlEncode("{\"alg\":\"RS256\",\"typ\":\"JWT\"}");
        String aud = imsHost + "/c/" + clientId;
        String payloadJson = new JSONObject()
                .put("exp", exp)
                .put("iss", orgId)
                .put("sub", technicalAccountId)
                .put("aud", aud)
                .put("https://ims.adobe.io/organization@AdobeOrg", orgId)
                .toString();
        String payload = base64UrlEncode(payloadJson);
        String signingInput = header + "." + payload;
        byte[] signature = signRs256(signingInput.getBytes(StandardCharsets.UTF_8), parsePrivateKey(privateKeyPem));
        return signingInput + "." + base64UrlEncode(signature);
    }

    private static byte[] signRs256(byte[] data, PrivateKey privateKey) throws Exception {
        Signature signer = Signature.getInstance("SHA256withRSA");
        signer.initSign(privateKey);
        signer.update(data);
        return signer.sign();
    }

    private static PrivateKey parsePrivateKey(String pem) throws Exception {
        String normalized = pem
                .replace("-----BEGIN PRIVATE KEY-----", "")
                .replace("-----END PRIVATE KEY-----", "")
                .replaceAll("\\s", "");
        byte[] decoded = Base64.getDecoder().decode(normalized);
        return KeyFactory.getInstance("RSA").generatePrivate(new PKCS8EncodedKeySpec(decoded));
    }

    private static String base64UrlEncode(String value) {
        return base64UrlEncode(value.getBytes(StandardCharsets.UTF_8));
    }

    private static String base64UrlEncode(byte[] bytes) {
        return Base64.getUrlEncoder().withoutPadding().encodeToString(bytes);
    }

    private static String urlEncode(String value) {
        return URLEncoder.encode(value, StandardCharsets.UTF_8);
    }
}