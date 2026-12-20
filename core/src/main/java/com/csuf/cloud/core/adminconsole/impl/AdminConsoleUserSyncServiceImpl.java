package com.csuf.cloud.core.adminconsole.impl;

import java.security.Principal;
import java.util.Collections;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.UUID;

import javax.jcr.Node;
import javax.jcr.RepositoryException;
import javax.jcr.Session;
import javax.jcr.ValueFactory;

import org.apache.commons.lang3.StringUtils;
import org.apache.jackrabbit.api.security.user.Authorizable;
import org.apache.jackrabbit.api.security.user.Group;
import org.apache.jackrabbit.api.security.user.User;
import org.apache.jackrabbit.api.security.user.UserManager;
import org.apache.jackrabbit.commons.JcrUtils;
import org.apache.sling.api.resource.LoginException;
import org.apache.sling.api.resource.ResourceResolver;
import org.apache.sling.api.resource.ResourceResolverFactory;
import org.apache.sling.jcr.base.util.AccessControlUtil;
import org.osgi.service.component.annotations.Activate;
import org.osgi.service.component.annotations.Component;
import org.osgi.service.component.annotations.Modified;
import org.osgi.service.component.annotations.Reference;
import org.osgi.service.metatype.annotations.Designate;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import com.csuf.cloud.core.adminconsole.AdminConsoleUserSyncConfig;
import com.csuf.cloud.core.adminconsole.AdminConsoleUserSyncResult;
import com.csuf.cloud.core.adminconsole.AdminConsoleUserSyncService;
import com.csuf.cloud.core.adminconsole.AdobeImsJwtClient;
import com.csuf.cloud.core.adminconsole.UmapiClient;
import com.google.gson.JsonObject;

@Component(service = AdminConsoleUserSyncService.class, immediate = true)
@Designate(ocd = AdminConsoleUserSyncConfig.class)
public class AdminConsoleUserSyncServiceImpl implements AdminConsoleUserSyncService {

    private static final Logger LOG = LoggerFactory.getLogger(AdminConsoleUserSyncServiceImpl.class);

    private static final String SUB_SERVICE_NAME = "datawrite";

    @Reference
    private ResourceResolverFactory resolverFactory;

    private volatile AdminConsoleUserSyncConfig config;

    @Activate
    @Modified
    protected void activate(AdminConsoleUserSyncConfig config) {
        this.config = config;
    }

    @Override
    public AdminConsoleUserSyncResult syncFromAdminConsole(boolean dryRun, Integer limit) {
        if (config.testSyncSingleUserOnly() && StringUtils.isNotBlank(config.singleUserTestEmail())) {
            return syncSingleUserFromAdminConsole(dryRun, config.singleUserTestEmail());
        }
        return syncAdminConsoleUsers(dryRun, limit, null);
    }

    @Override
    public AdminConsoleUserSyncResult syncFullGroupFromAdminConsole(boolean dryRun, Integer limit) {
        return syncFullGroupFromAdminConsole(dryRun, limit, null, null);
    }

    @Override
    public AdminConsoleUserSyncResult syncFullGroupFromAdminConsole(boolean dryRun, Integer limit, Integer start,
            Integer end) {
        return syncAdminConsoleUsers(dryRun, limit, null, start, end);
    }

    @Override
    public AdminConsoleUserSyncResult syncSingleUserFromAdminConsole(boolean dryRun, String email) {
        if (StringUtils.isBlank(email)) {
            AdminConsoleUserSyncResult result = new AdminConsoleUserSyncResult();
            result.setDryRun(dryRun);
            result.addMessage("Email is required for single-user sync.");
            result.incrementErrors();
            return result;
        }
        return syncAdminConsoleUsers(dryRun, 1, email.trim(), null, null);
    }

    private AdminConsoleUserSyncResult syncAdminConsoleUsers(boolean dryRun, Integer limit, String singleEmail) {
        return syncAdminConsoleUsers(dryRun, limit, singleEmail, null, null);
    }

    private AdminConsoleUserSyncResult syncAdminConsoleUsers(boolean dryRun, Integer limit, String singleEmail,
            Integer start, Integer end) {
        AdminConsoleUserSyncResult result = new AdminConsoleUserSyncResult();
        result.setDryRun(dryRun);

        if (start != null && start < 1) {
            result.addMessage("start must be 1 or greater.");
            result.incrementErrors();
            return result;
        }
        if (start != null && end == null) {
            result.addMessage("end is required when start is set. Example: start=501&end=1000.");
            result.incrementErrors();
            return result;
        }
        if (end != null && end < 1) {
            result.addMessage("end must be 1 or greater.");
            result.incrementErrors();
            return result;
        }
        if (start != null && end != null && end < start) {
            result.addMessage("end must be greater than or equal to start.");
            result.incrementErrors();
            return result;
        }

        boolean singleUserMode = StringUtils.isNotBlank(singleEmail);
        if (!config.enabled() && !dryRun) {
            if (!(singleUserMode && config.allowSingleUserTestSync())) {
                result.addMessage("Sync disabled in OSGi (enabled=false). Use dryRun=true or enable single-user test sync.");
                return result;
            }
        }
        boolean legacyJwt = StringUtils.isNotBlank(config.privateKeyPem());
        if (StringUtils.isAnyBlank(config.orgId(), config.apiKey(), config.clientSecret())) {
            result.addMessage("UMAPI credentials incomplete: set API Key (Client ID) and Client Secret.");
            result.incrementErrors();
            return result;
        }
        if (legacyJwt && StringUtils.isBlank(config.technicalAccountId())) {
            result.addMessage("JWT mode requires Technical Account ID and private key; or leave private key empty for OAuth Server-to-Server.");
            result.incrementErrors();
            return result;
        }

        try {
            String token = new AdobeImsJwtClient().getAccessToken(
                    config.apiKey(),
                    config.clientSecret(),
                    config.orgId(),
                    config.technicalAccountId(),
                    config.privateKeyPem(),
                    config.imsHost(),
                    config.oauthScopes());
            UmapiClient umapi = new UmapiClient(
                    config.orgId(),
                    config.adminConsoleGroupName(),
                    config.apiKey(),
                    config.requestDelayMs(),
                    config.excludeGroupsInUmapiResponse());
            List<JsonObject> users;
            if (singleUserMode) {
                JsonObject user = umapi.fetchUserByEmail(token, singleEmail, config.federatedDomain());
                users = Collections.singletonList(user);
            } else {
                users = umapi.fetchUsersInGroup(token, start, end, limit);
            }
            AdminConsoleUserSyncResult synced = syncFromPayload(users, dryRun);
            if (singleUserMode) {
                synced.addMessage("UMAPI single user: " + singleEmail);
            } else if (start != null || end != null) {
                synced.addMessage("UMAPI range start=" + (start == null ? 1 : start)
                        + " end=" + (end == null ? "last" : end));
            }
            return synced;
        } catch (Exception e) {
            LOG.error("Admin Console user sync failed", e);
            result.incrementErrors();
            result.addMessage(e.getMessage());
            return result;
        }
    }

    @Override
    public AdminConsoleUserSyncResult syncFromPayload(List<JsonObject> umapiUsers, boolean dryRun) {
        AdminConsoleUserSyncResult result = new AdminConsoleUserSyncResult();
        result.setDryRun(dryRun);
        if (umapiUsers == null) {
            umapiUsers = Collections.emptyList();
        }
        result.setFetched(umapiUsers.size());

        if (dryRun) {
            for (int i = 0; i < Math.min(5, umapiUsers.size()); i++) {
                result.addMessage(sampleUserLine(umapiUsers.get(i)));
            }
            return result;
        }

        Map<String, Object> params = new HashMap<>();
        params.put(ResourceResolverFactory.SUBSERVICE, SUB_SERVICE_NAME);

        try (ResourceResolver resolver = resolverFactory.getServiceResourceResolver(params)) {
            Session session = resolver.adaptTo(Session.class);
            if (session == null) {
                result.addMessage("Unable to obtain JCR session for service user datawrite.");
                result.incrementErrors();
                return result;
            }

            UserManager userManager;
            try {
                userManager = AccessControlUtil.getUserManager(session);
            } catch (RepositoryException e) {
                result.incrementErrors();
                result.addMessage("Unable to obtain UserManager: " + e.getMessage());
                return result;
            }
            Group targetGroup;
            try {
                targetGroup = ensureGroup(userManager, session, config.targetAemGroupId());
            } catch (RepositoryException e) {
                result.incrementErrors();
                result.addMessage("Unable to create target AEM group: " + e.getMessage());
                return result;
            }

            int sinceLastSave = 0;
            for (JsonObject userJson : umapiUsers) {
                try {
                    String userId = resolveAemUserId(userJson);
                    if (StringUtils.isBlank(userId)) {
                        result.incrementSkipped();
                        continue;
                    }

                    Authorizable existing = userManager.getAuthorizable(userId);
                    String intermediatePath = StringUtils.defaultIfBlank(config.userIntermediatePath(), "ims");
                    if (existing == null) {
                        Principal principal = () -> userId;
                        User created = userManager.createUser(
                                userId,
                                UUID.randomUUID().toString(),
                                principal,
                                intermediatePath);
                        applyProfile(session, created, userJson);
                        result.incrementCreated();
                        result.addMessage("Created user at " + created.getPath());
                        existing = created;
                    } else {
                        applyProfile(session, existing, userJson);
                        result.incrementUpdated();
                        result.addMessage("Updated existing user at " + existing.getPath());
                        if (!existing.getPath().startsWith("/home/users/" + intermediatePath + "/")) {
                            result.addMessage("Note: user exists outside /home/users/" + intermediatePath
                                    + "/ — AEM does not relocate users; delete or use matching SAML intermediate path.");
                        }
                    }

                    if (targetGroup != null && existing != null && !targetGroup.isMember(existing)) {
                        targetGroup.addMember(existing);
                        result.incrementAddedToGroup();
                    }
                    sinceLastSave++;
                    if (sinceLastSave >= config.batchSaveSize()) {
                        try {
                            session.save();
                        } catch (RepositoryException saveEx) {
                            LOG.warn("Batch save failed: {}", saveEx.getMessage());
                            result.incrementErrors();
                        }
                        sinceLastSave = 0;
                    }
                } catch (Exception userEx) {
                    LOG.warn("Failed to sync user {}: {}", userJson, userEx.getMessage());
                    result.incrementErrors();
                }
            }
            try {
                session.save();
            } catch (RepositoryException saveEx) {
                LOG.error("Final session save failed", saveEx);
                result.incrementErrors();
                result.addMessage(saveEx.getMessage());
            }
        } catch (LoginException e) {
            LOG.error("Service user login failed for {}", SUB_SERVICE_NAME, e);
            result.incrementErrors();
            result.addMessage("LoginException: " + e.getMessage());
        }
        return result;
    }

    private static Group ensureGroup(UserManager userManager, Session session, String groupId) throws RepositoryException {
        Authorizable auth = userManager.getAuthorizable(groupId);
        if (auth != null && auth.isGroup()) {
            return (Group) auth;
        }
        Group group = userManager.createGroup(groupId);
        session.save();
        return group;
    }

    private static String resolveAemUserId(JsonObject user) {
        if (user.has("email") && !user.get("email").isJsonNull()) {
            return user.get("email").getAsString().trim().toLowerCase();
        }
        if (user.has("username") && !user.get("username").isJsonNull()) {
            return user.get("username").getAsString().trim().toLowerCase();
        }
        return null;
    }

    private static void applyProfile(Session session, Authorizable authorizable, JsonObject user) throws RepositoryException {
        if (authorizable == null) {
            return;
        }
        String email = stringField(user, "email");
        String first = stringField(user, "firstname");
        String last = stringField(user, "lastname");
        String display = stringField(user, "displayName");
        if (StringUtils.isBlank(display)) {
            display = StringUtils.defaultString(first) + " " + StringUtils.defaultString(last);
            display = display.trim();
        }

        Node userNode = JcrUtils.getNodeIfExists(authorizable.getPath(), session);
        if (userNode == null) {
            return;
        }
        Node profile = userNode.hasNode("profile") ? userNode.getNode("profile") : userNode.addNode("profile", "nt:unstructured");
        ValueFactory vf = session.getValueFactory();
        if (StringUtils.isNotBlank(email)) {
            profile.setProperty("email", vf.createValue(email));
        }
        if (StringUtils.isNotBlank(first)) {
            profile.setProperty("givenName", vf.createValue(first));
        }
        if (StringUtils.isNotBlank(last)) {
            profile.setProperty("familyName", vf.createValue(last));
        }
        if (StringUtils.isNotBlank(display)) {
            profile.setProperty("displayName", vf.createValue(display));
        }
        String type = stringField(user, "type");
        if (StringUtils.isNotBlank(type)) {
            profile.setProperty("adminConsoleIdentityType", vf.createValue(type));
        }
    }

    private static String stringField(JsonObject obj, String name) {
        if (obj.has(name) && !obj.get(name).isJsonNull()) {
            return obj.get(name).getAsString();
        }
        return null;
    }

    private static String sampleUserLine(JsonObject user) {
        return resolveAemUserId(user) + " | type=" + stringField(user, "type") + " | status=" + stringField(user, "status");
    }
}