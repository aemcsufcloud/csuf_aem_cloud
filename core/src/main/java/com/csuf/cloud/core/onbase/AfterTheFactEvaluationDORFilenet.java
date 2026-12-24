package com.csuf.cloud.core.onbase;


import java.io.IOException;
import java.io.InputStream;
import java.sql.Connection;
import java.util.Arrays;
import java.util.Base64;

import org.apache.commons.lang3.StringUtils;
import org.apache.sling.api.resource.ResourceResolver;
import org.osgi.framework.Constants;
import org.osgi.service.component.annotations.Component;
import org.osgi.service.component.annotations.Reference;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.w3c.dom.Document;
import org.w3c.dom.Element;

import com.adobe.granite.workflow.WorkflowException;
import com.adobe.granite.workflow.WorkflowSession;
import com.adobe.granite.workflow.exec.WorkItem;
import com.adobe.granite.workflow.exec.WorkflowProcess;
import com.adobe.granite.workflow.metadata.MetaDataMap;
import com.google.gson.JsonObject;
import com.csuf.cloud.core.services.FormService;
import com.csuf.cloud.core.services.GlobalConfigCSUFService;
import com.csuf.cloud.core.services.JDBCConnectionHelperService;
import com.csuf.cloud.core.utils.CSUFUtils;
import com.csuf.cloud.core.utils.FilenetUtil;
import com.csuf.cloud.core.utils.XMLUtils;

@Component(property = { Constants.SERVICE_DESCRIPTION + "=After The Fact Evaluation DOR Filenet",
		Constants.SERVICE_VENDOR + "=Thoughtfocus", "process.label" + "=AfterTheFactEvaluationDORFilenet" })
public class AfterTheFactEvaluationDORFilenet implements WorkflowProcess {

	private static final Logger log = LoggerFactory.getLogger(AfterTheFactEvaluationDORFilenet.class);

	@Reference
	private GlobalConfigCSUFService globalConfigFilenetService;

	@Reference
	private JDBCConnectionHelperService jdbcConnectionService;

	@Reference
	private FormService formService;

	private static final String FORM_PATH = "/content/forms/af/after-the-fact-evaluation/after-the-fact-evaluation";
	private static final String DOR_FILE_NAME = "After_The_Fact_Evaluation.pdf";
	private static final String FORM_NAME = "After the Fact Evaluation";

	@Override
	public void execute(WorkItem workItem, WorkflowSession workflowSession, MetaDataMap processArguments)
			throws WorkflowException {
		JsonObject json = null;
		com.adobe.aemfd.docmanager.Document dorDocument = null;
		Document doc = null;
		InputStream is = null;
		String params = processArguments.get("PROCESS_ARGS", String.class);
		String dataSourceVal = globalConfigFilenetService.getAEMFormsDatabaseSource();
		String filenetUrl = globalConfigFilenetService.getATGuidelinesFilenetURL();
		ResourceResolver resolver = workflowSession.adaptTo(ResourceResolver.class);
		String payloadPath = workItem.getWorkflowData().getPayload().toString();
		if (StringUtils.isNotBlank(payloadPath)) {
			try (Connection conn = jdbcConnectionService.getDBConn(dataSourceVal);) {
				is = CSUFUtils.getDataXMLStreamFromPayloadPath(resolver, payloadPath, "Data.xml");
				if (null != is) {
					doc = XMLUtils.getDomDocument(is);
					String xml = XMLUtils.prettyPrintAsString(doc);
					dorDocument = formService.getDoR(xml, FORM_PATH, DOR_FILE_NAME);
					if (null != dorDocument) {
						Element afBoundDataElement = XMLUtils.getParentNode(doc, "afBoundData");
						if (null != afBoundDataElement && afBoundDataElement.hasChildNodes()) {
							Element element = XMLUtils.getChildNode(afBoundDataElement, "AfterTheFact");
							json = prepareFilenetJson(element, params, dorDocument);
							FilenetUtil fUtil = new FilenetUtil();
							String resultVal = fUtil.sendToFilenet(json.toString(), filenetUrl, conn, FORM_NAME);
							log.debug(
									"Result Value returned from filenet in After The Fact Evaluation Filenet : {}",
									resultVal);
						}
					}
				}
			} catch (Exception e) {
				log.error(Arrays.toString(e.getStackTrace()));
			} finally {
				if (null != is)
					try {
						is.close();
					} catch (IOException e) {
						log.error("IOException in After The Fact Evaluation Filenet {}",
								Arrays.toString(e.getStackTrace()));
					}
			}
		}
	}

	private JsonObject prepareFilenetJson(Element eElement, String params,
			com.adobe.aemfd.docmanager.Document dorDocument) throws IOException {
		JsonObject json = new JsonObject();
		json.addProperty("FirstName", XMLUtils.getChildNodeContent(eElement, "FacultyFirstName"));
		json.addProperty("LastName", XMLUtils.getChildNodeContent(eElement, "FacultyLastName"));
		json.addProperty("EmployeeID", XMLUtils.getChildNodeContent(eElement, "CWID"));
		json.addProperty("StartTerm", XMLUtils.getChildNodeContent(eElement, "Term"));
		json.addProperty("EndTerm", XMLUtils.getChildNodeContent(eElement, "Term"));
		json.addProperty("WTUPerTerm", XMLUtils.getChildNodeContent(eElement, "WTUPerTerm"));
		json.addProperty("ReassignedTimeReason", XMLUtils.getChildNodeContent(eElement, "TimeReason"));
        json.addProperty("InitiatorUserName", "admin");
		json.addProperty("College", XMLUtils.getChildNodeContent(eElement, "College"));
		json.addProperty("DeptID", XMLUtils.getChildNodeContent(eElement, "DeptId"));
		json.addProperty("DeptName", XMLUtils.getChildNodeContent(eElement, "DeptName"));
		json.addProperty("DocType", "FATAAF");
		byte[] bytes = CSUFUtils.toByteArrayFromInputStream(dorDocument.getInputStream());
		json.addProperty("Attachment", Base64.getEncoder().encodeToString(bytes));
		json.addProperty("AttachmentMimeType", "application/pdf");
		return json;
	}
}
