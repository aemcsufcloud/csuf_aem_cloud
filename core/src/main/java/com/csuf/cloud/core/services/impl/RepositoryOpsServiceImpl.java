package com.csuf.cloud.core.services.impl;

import java.util.Arrays;
import java.util.HashSet;
import java.util.Set;

import javax.jcr.Node;
import javax.jcr.NodeIterator;
import javax.jcr.Property;
import javax.jcr.PropertyIterator;
import javax.jcr.PropertyType;
import javax.jcr.RepositoryException;
import javax.jcr.Session;
import javax.jcr.Value;
import javax.jcr.ValueFactory;

import org.apache.commons.lang3.StringUtils;
import org.apache.jackrabbit.api.JackrabbitSession;
import org.apache.jackrabbit.api.security.user.Authorizable;
import org.apache.jackrabbit.api.security.user.Group;
import org.apache.jackrabbit.api.security.user.UserManager;
import org.json.JSONArray;
import org.json.JSONObject;
import org.osgi.service.component.annotations.Component;
import org.osgi.service.component.annotations.Reference;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import com.csuf.cloud.core.services.RepositoryOpsConfigService;
import com.csuf.cloud.core.services.RepositoryOpsService;
import com.csuf.cloud.core.services.TaskService;

@Component(service = RepositoryOpsService.class, immediate = true)
public class RepositoryOpsServiceImpl implements RepositoryOpsService {

	private static final Logger log = LoggerFactory.getLogger(RepositoryOpsServiceImpl.class);

	@Reference
	private RepositoryOpsConfigService configService;

	@Reference
	private TaskService taskService;

	@Override
	public boolean isCallerAuthorized(Session userSession) {
		if (userSession == null) {
			return false;
		}
		try {
			String userId = userSession.getUserID();
			if ("admin".equalsIgnoreCase(userId)) {
				return true;
			}
			UserManager userManager = ((JackrabbitSession) userSession).getUserManager();
			Authorizable user = userManager.getAuthorizable(userId);
			if (user == null) {
				return false;
			}
			for (String groupId : configService.getAuthorizedGroups()) {
				if (StringUtils.isBlank(groupId)) {
					continue;
				}
				Authorizable groupAuth = userManager.getAuthorizable(groupId.trim());
				if (groupAuth != null && groupAuth.isGroup()) {
					Group group = (Group) groupAuth;
					if (group.isMember(user)) {
						return true;
					}
				}
			}
		} catch (RepositoryException e) {
			log.error("Authorization check failed", e);
		}
		return false;
	}

	@Override
	public boolean isPathAllowed(String path) {
		if (StringUtils.isBlank(path)) {
			return false;
		}
		String normalized = normalizePath(path);
		if (normalized.contains("..") || normalized.contains("//")) {
			return false;
		}
		for (String prefix : configService.getAllowedPathPrefixes()) {
			if (StringUtils.isNotBlank(prefix) && normalized.startsWith(prefix.trim())) {
				return true;
			}
		}
		return false;
	}

	@Override
	public JSONObject getConfigForClient() {
		JSONObject json = new JSONObject();
		json.put("enabled", configService.isEnabled());
		JSONArray roots = new JSONArray();
		for (String prefix : configService.getAllowedPathPrefixes()) {
			if (StringUtils.isNotBlank(prefix)) {
				roots.put(prefix.trim());
			}
		}
		json.put("allowedRoots", roots);
		json.put("allowAddNode", configService.isAllowAddNode());
		json.put("allowDeleteNode", configService.isAllowDeleteNode());
		json.put("allowDeleteProperty", configService.isAllowDeleteProperty());
		return json;
	}

	@Override
	public JSONObject readNode(Session adminSession, String path) throws Exception {
		String normalized = normalizePath(path);
		if (!adminSession.nodeExists(normalized)) {
			throw new IllegalArgumentException("Node does not exist: " + normalized);
		}
		Node node = adminSession.getNode(normalized);
		JSONObject result = new JSONObject();
		result.put("path", normalized);
		result.put("primaryType", node.getPrimaryNodeType().getName());
		result.put("properties", collectProperties(node, true));
		return result;
	}

	@Override
	public JSONObject listChildren(Session adminSession, String path) throws Exception {
		String normalized = normalizePath(path);
		if (!adminSession.nodeExists(normalized)) {
			throw new IllegalArgumentException("Node does not exist: " + normalized);
		}
		Node node = adminSession.getNode(normalized);
		JSONObject result = new JSONObject();
		result.put("path", normalized);
		JSONArray children = new JSONArray();
		int max = configService.getBrowseMaxChildren();
		int count = 0;
		NodeIterator it = node.getNodes();
		while (it.hasNext() && count < max) {
			Node child = it.nextNode();
			JSONObject childJson = new JSONObject();
			childJson.put("name", child.getName());
			childJson.put("path", child.getPath());
			childJson.put("primaryType", child.getPrimaryNodeType().getName());
			children.put(childJson);
			count++;
		}
		result.put("children", children);
		result.put("truncated", count >= max);
		return result;
	}

	@Override
	public JSONObject updateNode(Session adminSession, String path, JSONObject properties, String[] removeProperties,
			String auditUserId) throws Exception {
		String normalized = normalizePath(path);
		if (!adminSession.nodeExists(normalized)) {
			throw new IllegalArgumentException("Node does not exist: " + normalized);
		}
		Node node = adminSession.getNode(normalized);
		JSONObject changes = new JSONObject();
		String assigneeValue = null;

		if (properties != null) {
			for (String key : properties.keySet()) {
				boolean isNew = !node.hasProperty(key);
				if (!canSetProperty(key, isNew)) {
					throw new SecurityException("Property not allowed: " + key);
				}
				Object raw = properties.get(key);
				String type = "String";
				String value;
				boolean multi = false;
				if (raw instanceof JSONObject) {
					JSONObject spec = (JSONObject) raw;
					value = spec.optString("value", null);
					type = spec.optString("type", "String");
					multi = spec.optBoolean("multi", false);
				} else {
					value = raw == null ? null : String.valueOf(raw);
					if (node.hasProperty(key)) {
						Property existing = node.getProperty(key);
						if (existing.getType() == PropertyType.BINARY) {
							continue;
						}
						type = PropertyType.nameFromValue(existing.getType());
						multi = existing.isMultiple();
					}
				}
				if (value == null) {
					continue;
				}
				if ("assignee".equals(key)) {
					assigneeValue = value;
				}
				String prior = node.hasProperty(key) ? propertyToDisplayString(node.getProperty(key)) : null;
				setNodeProperty(node, key, type, value, multi);
				changes.put(key, new JSONObject().put("before", prior).put("after", value));
			}
		}

		if (removeProperties != null && configService.isAllowDeleteProperty()) {
			for (String key : removeProperties) {
				if (StringUtils.isBlank(key) || !canSetProperty(key, false)) {
					throw new SecurityException("Cannot delete property: " + key);
				}
				if (node.hasProperty(key)) {
					String prior = node.getProperty(key).getString();
					node.getProperty(key).remove();
					changes.put(key, new JSONObject().put("before", prior).put("after", JSONObject.NULL));
				}
			}
		}

		adminSession.save();

		if (configService.isAuditLogEnabled()) {
			log.info("REPOSITORY_OPS user={} path={} changes={}", auditUserId, normalized, changes);
		}

		boolean inboxSynced = false;
		if (assigneeValue != null && configService.isSyncAssigneeToTaskDetails()
				&& normalized.contains("/workItems/")) {
			inboxSynced = taskService.updateTaskAssignee(normalized, assigneeValue);
		}

		JSONObject result = new JSONObject();
		result.put("path", normalized);
		result.put("changes", changes);
		result.put("inboxAssigneeSynced", inboxSynced);
		result.put("properties", collectProperties(node, true));
		return result;
	}

	@Override
	public JSONObject addProperty(Session adminSession, String path, String name, String type, String value,
			boolean multi, String auditUserId) throws Exception {
		String normalized = normalizePath(path);
		if (!adminSession.nodeExists(normalized)) {
			throw new IllegalArgumentException("Node does not exist: " + normalized);
		}
		if (StringUtils.isBlank(name)) {
			throw new IllegalArgumentException("Property name is required");
		}
		Node node = adminSession.getNode(normalized);
		boolean isNew = !node.hasProperty(name);
		if (!isNew) {
			throw new IllegalArgumentException("Property already exists: " + name);
		}
		if (!canSetProperty(name, true)) {
			throw new SecurityException("Property not allowed: " + name);
		}
		setNodeProperty(node, name, StringUtils.defaultIfBlank(type, "String"), value, multi);
		adminSession.save();
		if (configService.isAuditLogEnabled()) {
			log.info("REPOSITORY_OPS_ADD_PROPERTY user={} path={} name={} type={} multi={}", auditUserId, normalized,
					name, type, multi);
		}
		return readNode(adminSession, normalized);
	}

	@Override
	public JSONObject addChildNode(Session adminSession, String parentPath, String nodeName, String primaryType,
			JSONObject properties, String auditUserId) throws Exception {
		if (!configService.isAllowAddNode()) {
			throw new SecurityException("Add node is disabled");
		}
		String parent = normalizePath(parentPath);
		if (!isPathAllowed(parent)) {
			throw new SecurityException("Parent path not allowlisted");
		}
		validateNodeName(nodeName);
		String type = StringUtils.defaultIfBlank(primaryType, "nt:unstructured");
		if (!isPrimaryTypeAllowed(type)) {
			throw new SecurityException("Primary type not allowed: " + type);
		}
		if (!adminSession.nodeExists(parent)) {
			throw new IllegalArgumentException("Parent node does not exist: " + parent);
		}
		Node parentNode = adminSession.getNode(parent);
		if (parentNode.hasNode(nodeName)) {
			throw new IllegalArgumentException("Child already exists: " + nodeName);
		}
		Node child = parentNode.addNode(nodeName, type);
		if (properties != null) {
			for (String key : properties.keySet()) {
				if (!canSetProperty(key, true)) {
					throw new SecurityException("Property not allowed: " + key);
				}
				child.setProperty(key, String.valueOf(properties.get(key)));
			}
		}
		adminSession.save();
		String childPath = child.getPath();
		if (configService.isAuditLogEnabled()) {
			log.info("REPOSITORY_OPS_ADD_NODE user={} parent={} child={} type={}", auditUserId, parent, childPath, type);
		}
		return readNode(adminSession, childPath);
	}

	@Override
	public JSONObject deleteNode(Session adminSession, String path, String auditUserId) throws Exception {
		if (!configService.isAllowDeleteNode()) {
			throw new SecurityException("Delete node is disabled");
		}
		String normalized = normalizePath(path);
		if (!isPathAllowed(normalized)) {
			throw new SecurityException("Path not allowlisted");
		}
		if (!isDeleteDepthAllowed(normalized)) {
			throw new SecurityException(
					"Node delete blocked: path too shallow (workflow instance root and above cannot be deleted)");
		}
		if (!adminSession.nodeExists(normalized)) {
			throw new IllegalArgumentException("Node does not exist: " + normalized);
		}
		Node node = adminSession.getNode(normalized);
		if (node.getNodes().hasNext()) {
			throw new IllegalArgumentException("Node has children; delete children first");
		}
		String primaryType = node.getPrimaryNodeType().getName();
		Node parent = node.getParent();
		node.remove();
		adminSession.save();
		if (configService.isAuditLogEnabled()) {
			log.info("REPOSITORY_OPS_DELETE_NODE user={} path={} primaryType={}", auditUserId, normalized, primaryType);
		}
		JSONObject result = new JSONObject();
		result.put("deletedPath", normalized);
		result.put("parentPath", parent.getPath());
		return result;
	}

	private JSONArray collectProperties(Node node, boolean includeValues) throws RepositoryException {
		JSONArray props = new JSONArray();
		PropertyIterator it = node.getProperties();
		while (it.hasNext()) {
			Property property = it.nextProperty();
			String name = property.getName();
			if (name.startsWith("jcr:uuid") || name.equals("jcr:created") || name.equals("jcr:createdBy")) {
				continue;
			}
			JSONObject prop = new JSONObject();
			prop.put("name", name);
			prop.put("editable", property.getType() != PropertyType.BINARY && canSetProperty(name, false));
			if (includeValues) {
				prop.put("type", PropertyType.nameFromValue(property.getType()));
				prop.put("value", formatPropertyValue(property));
			}
			props.put(prop);
		}
		return props;
	}

	private Object formatPropertyValue(Property property) throws RepositoryException {
		int type = property.getType();
		if (type == PropertyType.BINARY) {
			return "[binary]";
		}
		if (property.isMultiple()) {
			Value[] values = property.getValues();
			JSONArray arr = new JSONArray();
			for (Value v : values) {
				arr.put(v.getString());
			}
			return arr;
		}
		return property.getString();
	}

	private boolean canSetProperty(String name, boolean isNewProperty) {
		if (StringUtils.isBlank(name)) {
			return false;
		}
		for (String prefix : configService.getProtectedPropertyPrefixes()) {
			if (StringUtils.isNotBlank(prefix) && name.startsWith(prefix.trim())) {
				return false;
			}
		}
		if (configService.isAllowAllPropertiesOnAllowedPaths()) {
			return true;
		}
		Set<String> allowed = new HashSet<>(Arrays.asList(configService.getEditablePropertyNames()));
		if (allowed.contains(name)) {
			return true;
		}
		if (isNewProperty && configService.isAllowAddNewProperties()) {
			return true;
		}
		return false;
	}

	private void setNodeProperty(Node node, String name, String type, String value, boolean multi)
			throws RepositoryException {
		if (StringUtils.isBlank(value)) {
			return;
		}
		String normalizedType = StringUtils.defaultIfBlank(type, "String");
		if (multi) {
			String[] parts = value.split(",");
			for (int i = 0; i < parts.length; i++) {
				parts[i] = parts[i].trim();
			}
			int propertyType = PropertyType.STRING;
			try {
				propertyType = PropertyType.valueFromName(normalizedType);
			} catch (IllegalArgumentException e) {
				propertyType = PropertyType.STRING;
			}
			if (propertyType == PropertyType.UNDEFINED || propertyType == PropertyType.BINARY) {
				propertyType = PropertyType.STRING;
			}
			node.setProperty(name, parts, propertyType);
			return;
		}
		switch (normalizedType) {
		case "Boolean":
			node.setProperty(name, Boolean.parseBoolean(value));
			break;
		case "Long":
			node.setProperty(name, Long.parseLong(value.trim()));
			break;
		case "Double":
			node.setProperty(name, Double.parseDouble(value.trim()));
			break;
		case "Date":
			ValueFactory vf = node.getSession().getValueFactory();
			node.setProperty(name, vf.createValue(value.trim(), PropertyType.DATE));
			break;
		case "Name":
			node.setProperty(name, value, PropertyType.NAME);
			break;
		case "Path":
			node.setProperty(name, value, PropertyType.PATH);
			break;
		case "String":
		default:
			node.setProperty(name, value);
			break;
		}
	}

	private String propertyToDisplayString(Property property) throws RepositoryException {
		if (property.isMultiple()) {
			Value[] values = property.getValues();
			StringBuilder sb = new StringBuilder();
			for (int i = 0; i < values.length; i++) {
				if (i > 0) {
					sb.append(", ");
				}
				sb.append(values[i].getString());
			}
			return sb.toString();
		}
		return property.getString();
	}

	private String normalizePath(String path) {
		String p = path.trim();
		if (!p.startsWith("/")) {
			p = "/" + p;
		}
		while (p.endsWith("/") && p.length() > 1) {
			p = p.substring(0, p.length() - 1);
		}
		return p;
	}

	private void validateNodeName(String nodeName) {
		if (StringUtils.isBlank(nodeName) || nodeName.contains("/") || nodeName.contains(":") || "..".equals(nodeName)) {
			throw new IllegalArgumentException("Invalid node name");
		}
	}

	private boolean isPrimaryTypeAllowed(String primaryType) {
		for (String allowed : configService.getAllowedPrimaryTypesForAdd()) {
			if (StringUtils.isNotBlank(allowed) && allowed.trim().equals(primaryType)) {
				return true;
			}
		}
		return false;
	}

	private boolean isDeleteDepthAllowed(String path) {
		int depth = path.split("/").length;
		return depth >= configService.getMinPathDepthForNodeDelete();
	}
}