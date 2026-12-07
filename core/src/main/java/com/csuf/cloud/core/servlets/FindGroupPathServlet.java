package com.csuf.cloud.core.servlets;

import java.io.IOException;
import java.util.ArrayList;
import java.util.Iterator;
import java.util.List;

import javax.jcr.RepositoryException;
import javax.jcr.Session;
import javax.servlet.Servlet;
import javax.servlet.ServletException;

import org.apache.commons.lang3.StringUtils;
import org.apache.jackrabbit.api.JackrabbitSession;
import org.apache.jackrabbit.api.security.user.Authorizable;
import org.apache.jackrabbit.api.security.user.Group;
import org.apache.jackrabbit.api.security.user.UserManager;
import org.apache.sling.api.SlingHttpServletRequest;
import org.apache.sling.api.SlingHttpServletResponse;
import org.apache.sling.api.servlets.HttpConstants;
import org.apache.sling.api.servlets.SlingSafeMethodsServlet;
import org.osgi.framework.Constants;
import org.osgi.service.component.annotations.Component;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import com.csuf.cloud.core.utils.CSUFUtils;
import com.google.gson.JsonArray;
import com.google.gson.JsonObject;

/**
 * Resolves AEM group JCR paths by group ID (e.g. Fee-Waiver-Reviewers) for packaging/replication.
 * Restricted to administrators.
 */
@Component(service = Servlet.class, property = {
		Constants.SERVICE_DESCRIPTION + "=Find Group JCR Path Servlet",
		"sling.servlet.methods=" + HttpConstants.METHOD_GET,
		"sling.servlet.paths=/bin/findGroupPath" })
public class FindGroupPathServlet extends SlingSafeMethodsServlet {
	//https://author-p161404-e1797318.adobeaemcloud.com/bin/findGroupPath?groupId=Fee-Waiver-Reviewers
	private static final long serialVersionUID = 1L;
	private static final Logger log = LoggerFactory.getLogger(FindGroupPathServlet.class);
	/** {@link UserManager#GROUP} */
	private static final int GROUP_SEARCH = 2;

	@Override
	protected void doGet(SlingHttpServletRequest request, SlingHttpServletResponse response)
			throws ServletException, IOException {
		response.setContentType("application/json");
		response.setCharacterEncoding("UTF-8");

		JsonObject result = new JsonObject();
		Session session = request.getResourceResolver().adaptTo(Session.class);
		if (session == null) {
			writeError(response, result, 500, "Could not obtain JCR session.");
			return;
		}

		if (!CSUFUtils.isCurrentUserAnAdministrator(session)) {
			writeError(response, result, 403, "Access denied. Administrators only.");
			return;
		}

		String groupId = StringUtils.trimToNull(request.getParameter("groupId"));
		String query = StringUtils.trimToNull(request.getParameter("query"));
		String searchTerm = groupId != null ? groupId : query;
		if (searchTerm == null) {
			writeError(response, result, 400,
					"Missing parameter. Use groupId=Fee-Waiver-Reviewers or query=Fee-Waiver (partial match).");
			return;
		}

		boolean includeMembers = "true".equalsIgnoreCase(request.getParameter("includeMembers"));
		boolean currentUserMembership = "true".equalsIgnoreCase(request.getParameter("checkCurrentUser"));

		try {
			if (!(session instanceof JackrabbitSession)) {
				writeError(response, result, 500, "Session is not a JackrabbitSession.");
				return;
			}

			UserManager userManager = ((JackrabbitSession) session).getUserManager();
			List<Authorizable> matches = resolveGroups(userManager, searchTerm, groupId != null);

			JsonArray groups = new JsonArray();
			String currentUserId = session.getUserID();
			Authorizable currentUser = userManager.getAuthorizable(currentUserId);

			for (Authorizable authorizable : matches) {
				if (authorizable == null || !authorizable.isGroup()) {
					continue;
				}
				Group group = (Group) authorizable;
				JsonObject groupJson = new JsonObject();
				groupJson.addProperty("groupId", group.getID());
				groupJson.addProperty("path", group.getPath());
				groupJson.addProperty("isGroup", true);

				if (currentUserMembership && currentUser != null) {
					groupJson.addProperty("currentUserIsMember", group.isMember(currentUser));
					groupJson.addProperty("currentUserId", currentUserId);
				}

				if (includeMembers) {
					JsonArray members = new JsonArray();
					Iterator<Authorizable> declared = group.getDeclaredMembers();
					while (declared.hasNext()) {
						Authorizable member = declared.next();
						if (member != null) {
							members.add(member.getID());
						}
					}
					groupJson.add("declaredMembers", members);
					groupJson.addProperty("declaredMemberCount", members.size());
				}

				groups.add(groupJson);
			}

			result.addProperty("success", true);
			result.addProperty("searchTerm", searchTerm);
			result.addProperty("exactMatch", groupId != null);
			result.addProperty("matchCount", groups.size());
			result.add("groups", groups);

			if (groups.size() == 0) {
				result.addProperty("hint",
						"No group found. Verify the ID in Tools > Security > Groups (ID is case-sensitive).");
			}

			response.setStatus(200);
			response.getWriter().write(result.toString());
		} catch (RepositoryException e) {
			log.error("FindGroupPathServlet error for searchTerm={}", searchTerm, e);
			writeError(response, result, 500, "Repository error: " + e.getMessage());
		}
	}

	private static List<Authorizable> resolveGroups(UserManager userManager, String searchTerm, boolean exactId)
			throws RepositoryException {
		List<Authorizable> matches = new ArrayList<>();

		Authorizable direct = userManager.getAuthorizable(searchTerm);
		if (direct != null && direct.isGroup()) {
			matches.add(direct);
			if (exactId) {
				return matches;
			}
		}

		String wildcard = exactId ? searchTerm : ("*" + searchTerm + "*");
		Iterator<Authorizable> containsId = userManager.findAuthorizables("rep:authorizableId", wildcard, GROUP_SEARCH);
		while (containsId.hasNext()) {
			Authorizable next = containsId.next();
			if (next != null && next.isGroup()) {
				if (exactId) {
					if (next.getID().equals(searchTerm) || next.getID().equalsIgnoreCase(searchTerm)) {
						addUnique(matches, next);
					}
				} else {
					addUnique(matches, next);
				}
			}
		}

		return matches;
	}

	private static void addUnique(List<Authorizable> list, Authorizable authorizable) throws RepositoryException {
		if (!containsAuthorizable(list, authorizable)) {
			list.add(authorizable);
		}
	}

	private static boolean containsAuthorizable(List<Authorizable> list, Authorizable candidate)
			throws RepositoryException {
		for (Authorizable a : list) {
			if (a.getID().equals(candidate.getID())) {
				return true;
			}
		}
		return false;
	}

	private static void writeError(SlingHttpServletResponse response, JsonObject result, int status, String message)
			throws IOException {
		result.addProperty("success", false);
		result.addProperty("error", message);
		response.setStatus(status);
		response.getWriter().write(result.toString());
	}
}