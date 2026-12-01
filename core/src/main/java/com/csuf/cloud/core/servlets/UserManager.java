package com.csuf.cloud.core.servlets;

import java.io.IOException;
import java.time.LocalDate;

import javax.jcr.Session;
import javax.servlet.Servlet;
import javax.servlet.ServletException;

import org.apache.sling.api.SlingHttpServletRequest;
import org.apache.sling.api.SlingHttpServletResponse;
import org.apache.sling.api.resource.ResourceResolver;
import org.apache.sling.api.servlets.HttpConstants;
import org.apache.sling.api.servlets.SlingSafeMethodsServlet;
import org.json.JSONObject;
import org.apache.commons.lang3.StringUtils;
import org.osgi.framework.Constants;
import org.osgi.service.component.annotations.Component;
import org.osgi.service.component.annotations.Reference;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import com.csuf.cloud.core.services.UserService;

/*@Component(service = { Servlet.class }, property = { "sling.servlet.resourceTypes=sling/servlet/default",
        "sling.servlet.methods=GET", "sling.servlet.selectors=/bin/getLoggedUserId", "sling.servlet.extensions=json" })*/

@Component(service = Servlet.class, property = { Constants.SERVICE_DESCRIPTION + "=Loggedin User Servlet",
		"sling.servlet.methods=" + HttpConstants.METHOD_GET, "sling.servlet.paths=" + "/bin/getLoggedUserId" })
public class UserManager extends SlingSafeMethodsServlet {
	transient private final Logger logger = LoggerFactory.getLogger(getClass());
	private static final long serialVersionUID = 1L;

	@Reference
	private transient UserService userService;

	@Override
	protected void doGet(final SlingHttpServletRequest req, final SlingHttpServletResponse response)
			throws ServletException, IOException {
		JSONObject userValues = null;
		try {
			userValues = getCurrentUserId(req);
		} catch (Exception e) {
			e.printStackTrace();
		}
		response.setContentType("application/json");
		response.setCharacterEncoding("UTF-8");
		response.getWriter().write(userValues.toString());
	}

	public JSONObject getCurrentUserId(SlingHttpServletRequest request) throws Exception {
		JSONObject userDetails = new JSONObject();
		ResourceResolver resolver = request.getResourceResolver();
		Session session = resolver.adaptTo(Session.class);
		LocalDate serverDate = LocalDate.now();

		// Session session = globalService.getAdminSession();
		String userId = session.getUserID();

		if (userId != null && userId.endsWith("@fullerton.edu")) {
			userId.substring(0, userId.indexOf("@"));
		}
		userDetails.put("userId", userId);
		userDetails.put("Status", "Success");
		userDetails.put("SERVER_DATE", serverDate);
		userDetails.put("email", session.getUserID());
		String username = userService.getUserName(session, session.getUserID());
		if (StringUtils.isBlank(username)) {
			username = userId;
		}
		userDetails.put("username", username);

		logger.error("userDetails=" + userDetails.length());

		if (session != null) {
			session.logout();
		}
		return userDetails;

	}

}
