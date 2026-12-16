package com.csuf.cloud.core.servlets;

import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.util.Scanner;

import javax.jcr.Session;
import javax.servlet.Servlet;
import javax.servlet.ServletException;
import javax.servlet.http.HttpServletResponse;

import org.apache.commons.lang3.StringUtils;
import org.apache.sling.api.SlingHttpServletRequest;
import org.apache.sling.api.SlingHttpServletResponse;
import org.apache.sling.api.resource.ResourceResolver;
import org.apache.sling.api.servlets.HttpConstants;
import org.apache.sling.api.servlets.SlingAllMethodsServlet;
import org.json.JSONArray;
import org.json.JSONObject;
import org.osgi.framework.Constants;
import org.osgi.service.component.annotations.Component;
import org.osgi.service.component.annotations.Reference;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import com.csuf.cloud.core.services.GlobalConfigService;
import com.csuf.cloud.core.services.RepositoryOpsConfigService;
import com.csuf.cloud.core.services.RepositoryOpsService;

/**
 * Scoped CRXDE-like API: read and update allowlisted JCR paths (workflow instances).
 */
@Component(service = Servlet.class, property = {
		Constants.SERVICE_DESCRIPTION + "=CSUF Repository Operations Servlet",
		"sling.servlet.paths=/bin/csuf/repositoryOps",
		"sling.servlet.methods=" + HttpConstants.METHOD_GET,
		"sling.servlet.methods=" + HttpConstants.METHOD_POST })
public class RepositoryOpsServlet extends SlingAllMethodsServlet {

	private static final long serialVersionUID = 1L;
	private static final Logger log = LoggerFactory.getLogger(RepositoryOpsServlet.class);
	private static final String CONTENT_TYPE = "application/json;charset=UTF-8";

	@Reference
	private RepositoryOpsService repositoryOpsService;

	@Reference
	private RepositoryOpsConfigService configService;

	@Reference
	private GlobalConfigService globalConfigService;

	@Override
	protected void doGet(SlingHttpServletRequest request, SlingHttpServletResponse response)
			throws ServletException, IOException {
		writeJson(response, handleGet(request));
	}

	@Override
	protected void doPost(SlingHttpServletRequest request, SlingHttpServletResponse response)
			throws ServletException, IOException {
		writeJson(response, handlePost(request));
	}

	private JSONObject handleGet(SlingHttpServletRequest request) {
		JSONObject envelope = new JSONObject();
		try {
			if (!configService.isEnabled()) {
				return error(HttpServletResponse.SC_FORBIDDEN, "Repository operations are disabled on this instance");
			}
			Session userSession = request.getResourceResolver().adaptTo(Session.class);
			if (!repositoryOpsService.isCallerAuthorized(userSession)) {
				return error(HttpServletResponse.SC_FORBIDDEN, "Not authorized");
			}

			String action = StringUtils.defaultString(request.getParameter("action"), "config");
			if ("config".equalsIgnoreCase(action)) {
				envelope.put("status", "success");
				envelope.put("data", repositoryOpsService.getConfigForClient());
				return envelope;
			}

			ResourceResolver serviceResolver = globalConfigService.getResourceResolver();
			if (serviceResolver == null || !serviceResolver.isLive()) {
				return error(HttpServletResponse.SC_INTERNAL_SERVER_ERROR, "Service resolver unavailable");
			}
			Session serviceSession = serviceResolver.adaptTo(Session.class);
			if (serviceSession == null) {
				closeServiceResolver(serviceResolver, null);
				return error(HttpServletResponse.SC_INTERNAL_SERVER_ERROR, "Service session unavailable");
			}

			try {
				String path = request.getParameter("path");
				if (StringUtils.isBlank(path)) {
					return error(HttpServletResponse.SC_BAD_REQUEST, "path is required");
				}
				if (!repositoryOpsService.isPathAllowed(path)) {
					return error(HttpServletResponse.SC_FORBIDDEN, "Path not allowlisted");
				}

				if ("read".equalsIgnoreCase(action) || "getNode".equalsIgnoreCase(action)) {
					envelope.put("status", "success");
					envelope.put("data", repositoryOpsService.readNode(serviceSession, path));
				} else if ("children".equalsIgnoreCase(action) || "listChildren".equalsIgnoreCase(action)) {
					envelope.put("status", "success");
					envelope.put("data", repositoryOpsService.listChildren(serviceSession, path));
				} else if ("tree".equalsIgnoreCase(action)) {
					envelope.put("status", "success");
					JSONObject data = new JSONObject();
					data.put("node", repositoryOpsService.readNode(serviceSession, path));
					data.put("children", repositoryOpsService.listChildren(serviceSession, path));
					envelope.put("data", data);
				} else {
					return error(HttpServletResponse.SC_BAD_REQUEST, "Unknown action");
				}
			} finally {
				closeServiceResolver(serviceResolver, serviceSession);
			}
		} catch (Exception e) {
			log.error("Repository ops GET failed", e);
			return error(HttpServletResponse.SC_INTERNAL_SERVER_ERROR, e.getMessage());
		}
		return envelope;
	}

	private JSONObject handlePost(SlingHttpServletRequest request) {
		try {
			if (!configService.isEnabled()) {
				return error(HttpServletResponse.SC_FORBIDDEN, "Repository operations are disabled on this instance");
			}
			Session userSession = request.getResourceResolver().adaptTo(Session.class);
			if (!repositoryOpsService.isCallerAuthorized(userSession)) {
				return error(HttpServletResponse.SC_FORBIDDEN, "Not authorized");
			}

			String body = readBody(request);
			JSONObject payload = new JSONObject(body);
			String action = StringUtils.defaultString(payload.optString("action"), "updateProperties");

			ResourceResolver serviceResolver = globalConfigService.getResourceResolver();
			if (serviceResolver == null || !serviceResolver.isLive()) {
				return error(HttpServletResponse.SC_INTERNAL_SERVER_ERROR, "Service resolver unavailable");
			}
			Session serviceSession = serviceResolver.adaptTo(Session.class);
			if (serviceSession == null) {
				closeServiceResolver(serviceResolver, null);
				return error(HttpServletResponse.SC_INTERNAL_SERVER_ERROR, "Service session unavailable");
			}
			try {
				String auditUser = userSession != null ? userSession.getUserID() : "unknown";
				JSONObject data;
				if ("addNode".equalsIgnoreCase(action)) {
					String parentPath = payload.optString("parentPath", null);
					String nodeName = payload.optString("nodeName", null);
					String primaryType = payload.optString("primaryType", "nt:unstructured");
					JSONObject properties = payload.optJSONObject("properties");
					if (StringUtils.isAnyBlank(parentPath, nodeName)) {
						return error(HttpServletResponse.SC_BAD_REQUEST, "parentPath and nodeName are required");
					}
					if (!repositoryOpsService.isPathAllowed(parentPath)) {
						return error(HttpServletResponse.SC_FORBIDDEN, "Parent path not allowlisted");
					}
					data = repositoryOpsService.addChildNode(serviceSession, parentPath, nodeName, primaryType,
							properties, auditUser);
				} else if ("addProperty".equalsIgnoreCase(action)) {
					String path = payload.optString("path", null);
					String name = payload.optString("name", null);
					String type = payload.optString("type", "String");
					String value = payload.optString("value", null);
					boolean multi = payload.optBoolean("multi", false);
					if (StringUtils.isAnyBlank(path, name)) {
						return error(HttpServletResponse.SC_BAD_REQUEST, "path and name are required");
					}
					if (!repositoryOpsService.isPathAllowed(path)) {
						return error(HttpServletResponse.SC_FORBIDDEN, "Path not allowlisted");
					}
					data = repositoryOpsService.addProperty(serviceSession, path, name, type, value, multi, auditUser);
				} else if ("deleteNode".equalsIgnoreCase(action)) {
					String path = payload.optString("path", null);
					if (StringUtils.isBlank(path)) {
						return error(HttpServletResponse.SC_BAD_REQUEST, "path is required");
					}
					if (!repositoryOpsService.isPathAllowed(path)) {
						return error(HttpServletResponse.SC_FORBIDDEN, "Path not allowlisted");
					}
					data = repositoryOpsService.deleteNode(serviceSession, path, auditUser);
				} else {
					String path = payload.optString("path", null);
					if (StringUtils.isBlank(path)) {
						return error(HttpServletResponse.SC_BAD_REQUEST, "path is required");
					}
					if (!repositoryOpsService.isPathAllowed(path)) {
						return error(HttpServletResponse.SC_FORBIDDEN, "Path not allowlisted");
					}
					JSONObject properties = payload.optJSONObject("properties");
					JSONArray removeArr = payload.optJSONArray("removeProperties");
					String[] remove = null;
					if (removeArr != null) {
						remove = new String[removeArr.length()];
						for (int i = 0; i < removeArr.length(); i++) {
							remove[i] = removeArr.getString(i);
						}
					}
					data = repositoryOpsService.updateNode(serviceSession, path, properties, remove, auditUser);
				}
				JSONObject envelope = new JSONObject();
				envelope.put("status", "success");
				envelope.put("data", data);
				return envelope;
			} finally {
				closeServiceResolver(serviceResolver, serviceSession);
			}
		} catch (Exception e) {
			log.error("Repository ops POST failed", e);
			return error(HttpServletResponse.SC_INTERNAL_SERVER_ERROR, e.getMessage());
		}
	}

	private static JSONObject error(int code, String message) {
		JSONObject json = new JSONObject();
		json.put("status", "error");
		json.put("code", code);
		json.put("message", message);
		return json;
	}

	private static void writeJson(SlingHttpServletResponse response, JSONObject json) throws IOException {
		int code = json.optInt("code", HttpServletResponse.SC_OK);
		if ("error".equals(json.optString("status"))) {
			response.setStatus(code > 0 ? code : HttpServletResponse.SC_BAD_REQUEST);
		}
		response.setContentType(CONTENT_TYPE);
		response.getWriter().write(json.toString());
	}

	private static String readBody(SlingHttpServletRequest request) throws IOException {
		try (Scanner scanner = new Scanner(request.getInputStream(), StandardCharsets.UTF_8.name())) {
			scanner.useDelimiter("\\A");
			return scanner.hasNext() ? scanner.next() : "{}";
		}
	}

	private static void closeServiceResolver(ResourceResolver resolver, Session session) {
		if (session != null) {
			session.logout();
		}
		if (resolver != null && resolver.isLive()) {
			resolver.close();
		}
	}
}