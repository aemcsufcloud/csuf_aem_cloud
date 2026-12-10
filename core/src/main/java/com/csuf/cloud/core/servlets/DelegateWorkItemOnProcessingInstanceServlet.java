/*package com.csuf.cloud.core.servlets;

import java.io.IOException;
import java.io.PrintWriter;
import java.util.Arrays;

import javax.servlet.Servlet;
import javax.servlet.ServletException;

import org.apache.sling.api.SlingHttpServletRequest;
import org.apache.sling.api.SlingHttpServletResponse;
import org.apache.sling.api.servlets.SlingSafeMethodsServlet;
import org.osgi.service.component.annotations.Component;
import org.osgi.service.component.annotations.Reference;
import org.osgi.service.component.propertytypes.ServiceDescription;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import com.csuf.cloud.core.services.TaskService;

@Component(service = { Servlet.class }, immediate = true, property = {
		"sling.servlet.paths=/bin/delegateWorkItemOnProcessingInstance" })
@ServiceDescription("Delegate WorkItem On Processing Instance Servlet")
public class DelegateWorkItemOnProcessingInstanceServlet extends SlingSafeMethodsServlet {

	private static final long serialVersionUID = 1L;

	private final Logger log = LoggerFactory.getLogger(this.getClass());

	@Reference
	private TaskService taskService;

	@Override
	protected void doGet(SlingHttpServletRequest request, SlingHttpServletResponse response)
			throws ServletException, IOException {
		PrintWriter out = response.getWriter();
		try {	
			String url = request.getParameter("url");
			log.error("Bank DoGet url="+url);
			out.print(taskService.getTaskDetailsFromProcessingInstance(url));
		} catch (Exception e) {
			log.error(Arrays.toString(e.getStackTrace()));
		}
	}
}*/

package com.csuf.cloud.core.servlets;

import java.io.IOException;
import java.io.PrintWriter;
import java.net.URLDecoder;
import java.net.URLEncoder;
import java.nio.charset.StandardCharsets;
import java.util.Arrays;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

import javax.jcr.Session;
import javax.servlet.Servlet;
import javax.servlet.ServletException;

import org.apache.commons.lang3.StringUtils;
import org.apache.sling.api.SlingHttpServletRequest;
import org.apache.sling.api.SlingHttpServletResponse;
import org.apache.sling.api.servlets.SlingSafeMethodsServlet;
import org.osgi.service.component.annotations.Component;
import org.osgi.service.component.annotations.Reference;
import org.osgi.service.component.propertytypes.ServiceDescription;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import com.csuf.cloud.core.services.ProcessingInstanceConfigService;
import com.csuf.cloud.core.services.TaskService;
import com.csuf.cloud.core.services.UserService;

@Component(service = { Servlet.class }, immediate = true, property = {
		"sling.servlet.paths=/bin/delegateWorkItemOnProcessingInstance" })
@ServiceDescription("Delegate WorkItem On Processing Instance Servlet")
public class DelegateWorkItemOnProcessingInstanceServlet extends SlingSafeMethodsServlet {

	private static final long serialVersionUID = 1L;

	private final Logger log = LoggerFactory.getLogger(this.getClass());

	@Reference
	private TaskService taskService;

	@Reference
	private UserService userService;

	@Reference
	private ProcessingInstanceConfigService processingInstanceConfigService;

	@Override
	protected void doGet(SlingHttpServletRequest request, SlingHttpServletResponse response)
			throws ServletException, IOException {
		PrintWriter out = response.getWriter();
		try {
			String url = request.getParameter("url");
			url = rewriteCloudDelegatee(request, url);
			out.print(taskService.getTaskDetailsFromProcessingInstance(url));
		} catch (Exception e) {
			log.error(Arrays.toString(e.getStackTrace()));
		}
	}

	/**
	 * The directory still sends the LDAP user id. On an AEMaaCS author the principal
	 * is the SSO email, so swap the id before the processing instance assigns the task.
	 */
	private String rewriteCloudDelegatee(SlingHttpServletRequest request, String url) {
		String processingUrl = processingInstanceConfigService.processingUrl();
		if (StringUtils.isBlank(url) || StringUtils.isBlank(processingUrl)
				|| !processingUrl.contains("adobeaemcloud.com") || !url.contains("/bin/delegateWorkitems")) {
			return url;
		}
		Session session = request.getResourceResolver().adaptTo(Session.class);
		String user = queryParam(url, "user");
		String email = queryParam(url, "email");
		String name = queryParam(url, "name");
		log.info("Delegate request user='{}' email='{}' name='{}'", user, email, name);
		String resolved = userService.resolveDelegateeId(session, user, email, name);
		if (StringUtils.isBlank(resolved) || resolved.equalsIgnoreCase(user)) {
			return url;
		}
		log.info("Delegating to SSO user {} instead of directory id {}", resolved, user);
		url = replaceQueryParam(url, "user", resolved);
		String profileEmail = userService.getUserEmail(session, resolved);
		if (StringUtils.isNotBlank(profileEmail)) {
			url = replaceQueryParam(url, "email", profileEmail);
		}
		return url;
	}

	private String queryParam(String url, String key) {
		int queryStart = url.indexOf('?');
		if (queryStart < 0) {
			return null;
		}
		for (String part : url.substring(queryStart + 1).split("&")) {
			int separator = part.indexOf('=');
			if (separator <= 0 || !key.equals(part.substring(0, separator))) {
				continue;
			}
			return URLDecoder.decode(part.substring(separator + 1), StandardCharsets.UTF_8);
		}
		return null;
	}

	private String replaceQueryParam(String url, String key, String value) {
		String encoded = URLEncoder.encode(value, StandardCharsets.UTF_8);
		Pattern pattern = Pattern.compile("([?&]" + Pattern.quote(key) + "=)[^&]*");
		Matcher matcher = pattern.matcher(url);
		if (matcher.find()) {
			return matcher.replaceFirst("$1" + Matcher.quoteReplacement(encoded));
		}
		return url + (url.contains("?") ? "&" : "?") + key + "=" + encoded;
	}
}

