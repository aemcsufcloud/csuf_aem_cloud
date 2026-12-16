package com.csuf.cloud.core.services;

import javax.jcr.Session;

import org.json.JSONObject;

public interface RepositoryOpsService {

	boolean isCallerAuthorized(Session userSession);

	boolean isPathAllowed(String path);

	JSONObject getConfigForClient();

	JSONObject readNode(Session adminSession, String path) throws Exception;

	JSONObject listChildren(Session adminSession, String path) throws Exception;

	JSONObject updateNode(Session adminSession, String path, JSONObject properties, String[] removeProperties,
			String auditUserId) throws Exception;

	JSONObject addChildNode(Session adminSession, String parentPath, String nodeName, String primaryType,
			JSONObject properties, String auditUserId) throws Exception;

	JSONObject deleteNode(Session adminSession, String path, String auditUserId) throws Exception;

	JSONObject addProperty(Session adminSession, String path, String name, String type, String value, boolean multi,
			String auditUserId) throws Exception;
}