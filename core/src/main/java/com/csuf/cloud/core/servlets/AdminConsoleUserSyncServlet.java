package com.csuf.cloud.core.servlets;

import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.util.ArrayList;
import java.util.List;

import javax.servlet.Servlet;
import javax.servlet.ServletException;

import org.apache.commons.io.IOUtils;
import org.apache.commons.lang3.StringUtils;
import org.apache.sling.api.SlingHttpServletRequest;
import org.apache.sling.api.SlingHttpServletResponse;
import org.apache.sling.api.servlets.HttpConstants;
import org.apache.sling.api.servlets.SlingAllMethodsServlet;
import org.json.JSONArray;
import org.json.JSONObject;
import org.osgi.framework.Constants;
import org.osgi.service.component.annotations.Component;
import org.osgi.service.component.annotations.Reference;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import com.csuf.cloud.core.adminconsole.AdminConsoleUserSyncResult;
import com.csuf.cloud.core.adminconsole.AdminConsoleUserSyncService;
import com.google.gson.JsonObject;
import com.google.gson.JsonParser;

@Component(
        service = Servlet.class,
        property = {
                Constants.SERVICE_DESCRIPTION + "=POC sync users from Adobe Admin Console to AEM Author",
                "sling.servlet.methods=" + HttpConstants.METHOD_GET,
                "sling.servlet.methods=" + HttpConstants.METHOD_POST,
                "sling.servlet.paths=/bin/csuf/adminConsoleUserSync"
        })
public class AdminConsoleUserSyncServlet extends SlingAllMethodsServlet {

    private static final Logger LOG = LoggerFactory.getLogger(AdminConsoleUserSyncServlet.class);

    @Reference
    private transient AdminConsoleUserSyncService syncService;

    @Override
    protected void doGet(SlingHttpServletRequest request, SlingHttpServletResponse response)
            throws ServletException, IOException {
        boolean dryRun = parseBoolean(request.getParameter("dryRun"), true);
        Integer limit = parseLimit(request.getParameter("limit"));
        Integer start = parseLimit(request.getParameter("start"));
        Integer end = parseLimit(request.getParameter("end"));
        boolean sync = parseBoolean(request.getParameter("sync"), false);
        String email = StringUtils.trimToNull(request.getParameter("email"));
        boolean fullGroup = parseBoolean(request.getParameter("fullGroup"), false);
        boolean ranged = start != null || end != null;
        if (sync) {
            dryRun = false;
        }
        AdminConsoleUserSyncResult result;
        if (StringUtils.isNotBlank(email)) {
            result = syncService.syncSingleUserFromAdminConsole(dryRun, email);
        } else if (fullGroup || ranged) {
            result = syncService.syncFullGroupFromAdminConsole(dryRun, limit, start, end);
        } else {
            result = syncService.syncFromAdminConsole(dryRun, limit);
        }
        writeJson(response, result);
    }

    @Override
    protected void doPost(SlingHttpServletRequest request, SlingHttpServletResponse response)
            throws ServletException, IOException {
        String body = IOUtils.toString(request.getInputStream(), StandardCharsets.UTF_8);
        boolean dryRun = true;
        Integer limit = null;
        Integer start = null;
        Integer end = null;
        List<JsonObject> users = null;
        String email = null;
        boolean fullGroup = false;

        if (StringUtils.isNotBlank(body)) {
            JSONObject json = new JSONObject(body);
            if (json.has("dryRun")) {
                dryRun = json.getBoolean("dryRun");
            }
            if (json.has("limit") && !json.isNull("limit")) {
                limit = json.getInt("limit");
            }
            if (json.has("start") && !json.isNull("start")) {
                start = json.getInt("start");
            }
            if (json.has("end") && !json.isNull("end")) {
                end = json.getInt("end");
            }
            if (json.has("email") && !json.isNull("email")) {
                email = StringUtils.trimToNull(json.getString("email"));
            }
            if (json.has("fullGroup")) {
                fullGroup = json.getBoolean("fullGroup");
            }
            if (json.has("users") && json.get("users") instanceof JSONArray) {
                users = new ArrayList<>();
                JSONArray arr = json.getJSONArray("users");
                for (int i = 0; i < arr.length(); i++) {
                    users.add(JsonParser.parseString(arr.getJSONObject(i).toString()).getAsJsonObject());
                }
            }
        }

        AdminConsoleUserSyncResult result;
        if (users != null) {
            if (limit != null && users.size() > limit) {
                users = users.subList(0, limit);
            }
            result = syncService.syncFromPayload(users, dryRun);
        } else if (StringUtils.isNotBlank(email)) {
            result = syncService.syncSingleUserFromAdminConsole(dryRun, email);
        } else if (fullGroup || start != null || end != null) {
            result = syncService.syncFullGroupFromAdminConsole(dryRun, limit, start, end);
        } else {
            result = syncService.syncFromAdminConsole(dryRun, limit);
        }
        writeJson(response, result);
    }

    private static boolean parseBoolean(String value, boolean defaultValue) {
        if (StringUtils.isBlank(value)) {
            return defaultValue;
        }
        return Boolean.parseBoolean(value) || "1".equals(value) || "yes".equalsIgnoreCase(value);
    }

    private static Integer parseLimit(String value) {
        if (StringUtils.isBlank(value)) {
            return null;
        }
        try {
            return Integer.parseInt(value);
        } catch (NumberFormatException e) {
            return null;
        }
    }

    private void writeJson(SlingHttpServletResponse response, AdminConsoleUserSyncResult result) throws IOException {
        JSONObject out = new JSONObject();
        out.put("dryRun", result.isDryRun());
        out.put("fetched", result.getFetched());
        out.put("created", result.getCreated());
        out.put("updated", result.getUpdated());
        out.put("skipped", result.getSkipped());
        out.put("addedToGroup", result.getAddedToGroup());
        out.put("errors", result.getErrors());
        out.put("messages", new JSONArray(result.getMessages()));
        response.setContentType("application/json");
        response.setCharacterEncoding(StandardCharsets.UTF_8.name());
        response.getWriter().write(out.toString());
    }
}