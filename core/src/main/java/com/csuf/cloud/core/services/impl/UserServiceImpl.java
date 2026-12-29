package com.csuf.cloud.core.services.impl;

import java.util.ArrayList;
import java.util.Arrays;
import java.util.HashMap;
import java.util.Iterator;
import java.util.List;
import java.util.Map;

import javax.jcr.Node;
import javax.jcr.RepositoryException;
import javax.jcr.Session;

import org.apache.commons.lang3.StringUtils;
import org.apache.jackrabbit.api.security.user.Authorizable;
import org.apache.jackrabbit.api.security.user.Group;
import org.apache.jackrabbit.api.security.user.User;
import org.apache.jackrabbit.api.security.user.UserManager;
import org.apache.jackrabbit.commons.JcrUtils;
import org.apache.sling.api.resource.Resource;
import org.apache.sling.jcr.base.util.AccessControlUtil;
import org.osgi.service.component.annotations.Component;
import org.osgi.service.component.annotations.Reference;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import com.day.cq.search.PredicateGroup;
import com.day.cq.search.Query;
import com.day.cq.search.QueryBuilder;
import com.day.cq.search.result.SearchResult;
import com.csuf.cloud.core.services.GlobalConfigService;
import com.csuf.cloud.core.services.UserService;

@Component(service = UserService.class)
public class UserServiceImpl implements UserService {

	protected final Logger log = LoggerFactory.getLogger(this.getClass());

	@Reference
	private QueryBuilder queryBuilder;

	@Reference
	private GlobalConfigService globalConfigService;

	@Override
	public String getUserName(Session session, String userId) {
		String userName = null;
		try {
			Node userProfile = getUserProfile(session, userId);
			userName = resolveNameFromProfile(userProfile);

			if (StringUtils.isBlank(userName)) {
				UserManager userManager = AccessControlUtil.getUserManager(session);
				User currentUser = (User) userManager.getAuthorizable(userId);
				if (currentUser != null) {
					Node userNode = JcrUtils.getNodeIfExists(currentUser.getPath(), session);
					if (userNode != null && userNode.hasProperty("rep:fullname")) {
						userName = userNode.getProperty("rep:fullname").getString();
					} else {
						userName = currentUser.getPrincipal().getName();
					}
				}
			}
			userName = formatFullName(userName);
		} catch (RepositoryException | NullPointerException e) {
			log.error(Arrays.toString(e.getStackTrace()));
		}
		return userName;
	}

	private String resolveNameFromProfile(Node userProfile) throws RepositoryException {
		if (userProfile == null) {
			return null;
		}
		String givenName = userProfile.hasProperty("givenName")
				? userProfile.getProperty("givenName").getString()
				: StringUtils.EMPTY;
		String familyName = userProfile.hasProperty("familyName")
				? userProfile.getProperty("familyName").getString()
				: StringUtils.EMPTY;
		String fullFromParts = StringUtils.trim(givenName + " " + familyName);

		String userName = null;
		if (userProfile.hasProperty("displayName")) {
			userName = userProfile.getProperty("displayName").getString();
		} else if (userProfile.hasProperty("name")) {
			userName = userProfile.getProperty("name").getString();
		}

		if (StringUtils.isNotBlank(fullFromParts)
				&& (StringUtils.isBlank(userName) || userName.equalsIgnoreCase(familyName)
						|| userName.equalsIgnoreCase(givenName))) {
			return fullFromParts;
		}
		if (StringUtils.isNotBlank(userName)) {
			return userName;
		}
		return StringUtils.isNotBlank(fullFromParts) ? fullFromParts : familyName;
	}

	/** Converts "Last, First" (LDAP/SSO) to "First Last". */
	private String formatFullName(String name) {
		if (StringUtils.isBlank(name) || !name.contains(",")) {
			return StringUtils.isBlank(name) ? name : name.trim();
		}
		String[] parts = name.split(",", 2);
		return StringUtils.trim(parts[1] + " " + parts[0]);
	}

	@Override
	public String getCanonicalName(Session session, String userId) {
		try {

			Node userProfile = getUserProfile(session, userId);
			if (userProfile != null && userProfile.hasProperty("canonicalName")) {
				return userProfile.getProperty("canonicalName").getString();
			}
		} catch (RepositoryException | NullPointerException e) {
			log.error(Arrays.toString(e.getStackTrace()));
		}
		return null;
	}

	@Override
	public String getUserEmail(Session session, String userId) {
		try {
			Node userProfile = getUserProfile(session, userId);
			if (userProfile != null && userProfile.hasProperty("email")) {
				return userProfile.getProperty("email").getString();
			}
		} catch (RepositoryException | NullPointerException e) {
			log.error(Arrays.toString(e.getStackTrace()));
		}
		return null;
	}

	@Override
	public Node getUserProfile(Session session, String userId) {
		try {
			UserManager userManager = AccessControlUtil.getUserManager(session);
			Authorizable currentUserOrGroup = userManager.getAuthorizable(userId);
			Node userNode = JcrUtils.getNodeIfExists(currentUserOrGroup.getPath(), session);
			return userNode.getNode("profile");
		} catch (RepositoryException | NullPointerException e) {
			log.error(Arrays.toString(e.getStackTrace()));
		}
		return null;
	}

	@Override
	public String resolveDelegateeId(Session session, String userId, String email, String name) {
		if (session == null) {
			return userId;
		}
		try {
			UserManager userManager = AccessControlUtil.getUserManager(session);
			log.info("Resolving delegatee as session user {}", session.getUserID());
			if (StringUtils.isNotBlank(userId) && userManager.getAuthorizable(userId) != null) {
				return userId;
			}
			String emailId = authorizableIdForEmail(userManager, email);
			if (StringUtils.isNotBlank(emailId)) {
				return emailId;
			}
			String namedId = findAuthorizableIdByName(session, userManager, name);
			if (StringUtils.isNotBlank(namedId)) {
				log.info("Resolved delegatee '{}' to SSO user '{}'", userId, namedId);
				return namedId;
			}
		} catch (RepositoryException e) {
			log.error(Arrays.toString(e.getStackTrace()));
		}
		return userId;
	}

	private String authorizableIdForEmail(UserManager userManager, String email) throws RepositoryException {
		if (StringUtils.isBlank(email)) {
			return null;
		}
		Authorizable byEmail = userManager.getAuthorizable(email);
		if (byEmail == null && !email.equals(email.toLowerCase())) {
			byEmail = userManager.getAuthorizable(email.toLowerCase());
		}
		return byEmail == null ? null : byEmail.getID();
	}

	private String findAuthorizableIdByName(Session session, UserManager userManager, String name)
			throws RepositoryException {
		if (StringUtils.isBlank(name) || !name.contains(",")) {
			return null;
		}
		String[] parts = name.split(",");
		if (parts.length < 2) {
			return null;
		}
		String left = parts[0].trim();
		String right = parts[1].trim();
		String id = findByFamilyAndGiven(session, userManager, right, left);
		if (StringUtils.isBlank(id)) {
			id = findByFamilyAndGiven(session, userManager, left, right);
		}
		return id;
	}

	private String findByFamilyAndGiven(Session session, UserManager userManager, String familyName, String givenName)
			throws RepositoryException {
		if (StringUtils.isBlank(familyName) || StringUtils.isBlank(givenName)) {
			return null;
		}
		Map<String, String> predicates = new HashMap<>();
		predicates.put("path", "/home/users");
		predicates.put("type", "rep:User");
		predicates.put("1_property", "profile/familyName");
		predicates.put("1_property.value", familyName);
		predicates.put("p.limit", "25");
		SearchResult result = queryBuilder.createQuery(PredicateGroup.create(predicates), session).getResult();
		log.info("SSO name query family='{}' hits={}", familyName, result.getTotalMatches());
		List<String> matches = new ArrayList<>();
		List<String> familyIds = new ArrayList<>();
		Iterator<Resource> iterator = result.getResources();
		while (iterator.hasNext()) {
			Resource userResource = iterator.next();
			Node userNode = session.getNode(userResource.getPath());
			if (!userNode.hasProperty("rep:authorizableId") && userNode.getParent() != null
					&& userNode.getParent().hasProperty("rep:authorizableId")) {
				userNode = userNode.getParent();
			}
			if (!userNode.hasNode("profile") || !userNode.hasProperty("rep:authorizableId")) {
				continue;
			}
			Node profile = userNode.getNode("profile");
			String profileGiven = profile.hasProperty("givenName") ? profile.getProperty("givenName").getString()
					: StringUtils.EMPTY;
			String authorizableId = userNode.getProperty("rep:authorizableId").getString();
			familyIds.add(authorizableId);
			if (givenNamesMatch(profileGiven, givenName)) {
				matches.add(authorizableId);
			}
		}
		if (matches.size() == 1) {
			return matches.get(0);
		}
		// Nicknames such as Joe / Joseph still identify the person when only one
		// authorizable has that family name.
		if (matches.isEmpty() && familyIds.size() == 1) {
			return familyIds.get(0);
		}
		return null;
	}

	private boolean givenNamesMatch(String profileGiven, String directoryGiven) {
		String left = letters(profileGiven);
		String right = letters(directoryGiven);
		if (left.length() < 3 || right.length() < 3) {
			return false;
		}
		String shorter = left.length() <= right.length() ? left : right;
		String longer = left.length() <= right.length() ? right : left;
		if (shorter.length() > longer.length()) {
			return false;
		}
		for (int index = 0; index < shorter.length(); index++) {
			if (shorter.charAt(index) != longer.charAt(index)) {
				return false;
			}
		}
		return true;
	}

	private String letters(String value) {
		if (value == null) {
			return StringUtils.EMPTY;
		}
		StringBuilder letters = new StringBuilder();
		for (char character : value.toLowerCase().toCharArray()) {
			if (character >= 'a' && character <= 'z') {
				letters.append(character);
			}
		}
		return letters.toString();
	}

	@Override
	public boolean addAuthorizableToGroup(Session session, String authorizableId, String groupId) {
		Group group = null;
		try {
			UserManager userManager = AccessControlUtil.getUserManager(session);
			log.debug("authorizableId : {}", authorizableId);
			Authorizable userOrGroup = userManager.getAuthorizable(authorizableId);
			log.debug("userOrGroup : {}", userOrGroup);
			Authorizable groupOnly = userManager.getAuthorizable(groupId);
			log.debug("groupOnly : {}", groupOnly);
			if (null != userOrGroup && null != groupOnly && groupOnly.isGroup()) {
				group = (Group) groupOnly;
				if (!group.isMember(userOrGroup)) {
					group.addMember(userOrGroup);
					session.save();
					log.debug("Authorizable with authorizableId : ".concat(authorizableId)
							.concat(" successfully added to the group with groupId : ".concat(groupId)));
					return true;
				} else {
					log.debug("Authorizable with authorizableId : ".concat(authorizableId)
							.concat(" is already a member of the group with groupId : ".concat(groupId)));
					return true;
				}
			} else {
				log.debug("user/group argument is not valid inside addAuthorizableToGroup method");
			}
		} catch (RepositoryException | NullPointerException e) {
			log.error(Arrays.toString(e.getStackTrace()));
		}
		return false;
	}

	@Override
	public boolean removeAuthorizableFromGroup(Session session, String authorizableId, String groupId) {
		Group group = null;
		try {
			UserManager userManager = AccessControlUtil.getUserManager(session);
			Authorizable userOrGroup = userManager.getAuthorizable(authorizableId);
			Authorizable groupOnly = userManager.getAuthorizable(groupId);
			if (null != userOrGroup && null != groupOnly && groupOnly.isGroup()) {
				group = (Group) groupOnly;
				if (group.isMember(userOrGroup)) {
					group.removeMember(userOrGroup);
					session.save();
					log.debug("Authorizable with authorizableId : ".concat(authorizableId)
							.concat(" successfully removed from the group with groupId : ".concat(groupId)));
					return true;
				} else {
					log.debug("Authorizable with authorizableId : ".concat(authorizableId)
							.concat(" is already removed from the group with groupId : ".concat(groupId)));
					return true;
				}
			} else {
				log.debug("user/group argument is not valid inside removeUserFromGroup method");
			}
		} catch (RepositoryException | NullPointerException e) {
			log.error(Arrays.toString(e.getStackTrace()));
		}
		return false;
	}

	@Override
	public String fetchUserJcrPath(String userId, Session session) {
		Map<String, String> map = new HashMap<>();
		log.debug("session userId : {}", session.getUserID());
		map.put("path", "/home/users");
		map.put("type", "rep:User");
		map.put("property", "rep:authorizableId");
		map.put("property.value", userId);

		Query query = queryBuilder.createQuery(PredicateGroup.create(map), session);
		SearchResult result = query.getResult();
		if (null != result) {
			log.debug("Query Result count : ", result.getTotalMatches());
			Iterator<Resource> iterator = result.getResources();
			if (iterator.hasNext()) {
				Resource resource = iterator.next();
				if (null != resource)
					return resource.getPath();
			}
		}
		return null;
	}
}
