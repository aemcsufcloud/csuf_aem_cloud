package com.csuf.cloud.core.adminconsole;

import org.osgi.service.metatype.annotations.AttributeDefinition;
import org.osgi.service.metatype.annotations.AttributeType;
import org.osgi.service.metatype.annotations.ObjectClassDefinition;

@ObjectClassDefinition(
        name = "CSUF Admin Console User Sync (POC)",
        description = "Pull users from Adobe Admin Console via UMAPI into AEM Author for workflow participant resolution.")
public @interface AdminConsoleUserSyncConfig {

    @AttributeDefinition(name = "Enabled", type = AttributeType.BOOLEAN)
    boolean enabled() default false;

    @AttributeDefinition(name = "Adobe Organization ID", description = "e.g. F22A6CE15E4DC4360A495C09@AdobeOrg")
    String orgId() default "F22A6CE15E4DC4360A495C09@AdobeOrg";

    @AttributeDefinition(name = "Admin Console group name", description = "User group name (not numeric ID), e.g. SG-DUO-AD-Verified")
    String adminConsoleGroupName() default "SG-DUO-AD-Verified";

    @AttributeDefinition(name = "API Key (Client ID)")
    String apiKey() default "";

    @AttributeDefinition(name = "Client Secret")
    String clientSecret() default "";

    @AttributeDefinition(name = "Technical Account ID", description = "xxx@techacct.adobe.com")
    String technicalAccountId() default "";

    @AttributeDefinition(
            name = "IMS JWT Private Key (PEM)",
            description = "Legacy Service Account (JWT) only — leave empty for OAuth Server-to-Server credentials (no private.key).",
            type = AttributeType.STRING)
    String privateKeyPem() default "";

    @AttributeDefinition(
            name = "OAuth scopes",
            description = "For OAuth Server-to-Server — match Developer Console Scopes, e.g. openid,AdobeID,user_management_sdk")
    String oauthScopes() default "openid,AdobeID,user_management_sdk";

    @AttributeDefinition(name = "IMS host")
    String imsHost() default "https://ims-na1.adobelogin.com";

    @AttributeDefinition(name = "UMAPI request delay (ms)", description = "Throttle ~25 req/min; default 2500")
    int requestDelayMs() default 2500;

    @AttributeDefinition(name = "AEM group ID for synced members", description = "Workflow can target this group for dynamic assignment")
    String targetAemGroupId() default "sg-duo-ad-verified-sync";

    @AttributeDefinition(name = "Batch save size", description = "Session.save() every N users during sync")
    int batchSaveSize() default 50;

    @AttributeDefinition(name = "Exclude group memberships in UMAPI response", type = AttributeType.BOOLEAN)
    boolean excludeGroupsInUmapiResponse() default true;

    @AttributeDefinition(
            name = "User intermediate path",
            description = "Relative to /home/users — use ims for Admin Console Federated IDs (e.g. /home/users/ims/...).")
    String userIntermediatePath() default "ims";

    @AttributeDefinition(
            name = "Single-user test email",
            description = "When set with test sync mode, only this Federated ID is fetched from Admin Console (no group paging).")
    String singleUserTestEmail() default "joe@fullerton.edu";

    @AttributeDefinition(
            name = "Test sync single user only",
            description = "POC: sync only singleUserTestEmail instead of the full Admin Console group.",
            type = AttributeType.BOOLEAN)
    boolean testSyncSingleUserOnly() default true;

    @AttributeDefinition(
            name = "Allow single-user test sync when disabled",
            type = AttributeType.BOOLEAN)
    boolean allowSingleUserTestSync() default true;

    @AttributeDefinition(
            name = "Federated user domain (UMAPI query param)",
            description = "Recommended domain query for federated users, e.g. fullerton.edu")
    String federatedDomain() default "fullerton.edu";
}