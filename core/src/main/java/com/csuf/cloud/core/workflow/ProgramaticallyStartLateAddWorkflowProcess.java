package com.csuf.cloud.core.workflow;

import java.io.InputStream;
import java.util.Arrays;
import java.util.HashMap;
import java.util.Map;

import javax.jcr.Session;

import org.apache.commons.lang3.StringUtils;
import org.apache.sling.api.resource.ResourceResolver;
import org.osgi.service.component.annotations.Component;
import org.osgi.service.component.annotations.Reference;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.w3c.dom.Document;
import org.w3c.dom.Element;
import org.w3c.dom.Node;

import com.adobe.granite.workflow.WorkflowException;
import com.adobe.granite.workflow.WorkflowSession;
import com.adobe.granite.workflow.exec.WorkItem;
import com.adobe.granite.workflow.exec.Workflow;
import com.adobe.granite.workflow.exec.WorkflowData;
import com.adobe.granite.workflow.exec.WorkflowProcess;
import com.adobe.granite.workflow.metadata.MetaDataMap;
import com.adobe.granite.workflow.model.WorkflowModel;
import com.google.gson.JsonArray;
import com.google.gson.JsonElement;
import com.google.gson.JsonObject;
import com.google.gson.JsonParser;
import com.csuf.cloud.core.services.AssetService;
import com.csuf.cloud.core.utils.CSUFUtils;
import com.csuf.cloud.core.utils.XMLUtils;

@Component(property = { "service.description==Start LateAdd Workflow Programatically",
		"process.label" + "=ProgramaticallyStartLateAddWorkflowProcess" })
public class ProgramaticallyStartLateAddWorkflowProcess implements WorkflowProcess {

	private static final Logger log = LoggerFactory.getLogger(ProgramaticallyStartLateAddWorkflowProcess.class);

	@Reference
	private AssetService assetService;

	private static final String ALLOWED_CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";

	private static final String WF_MODEL = "/var/workflow/models/lateadds";
	private static final String WF_MODEL_TITLE = "LateAdds";

	public void execute(WorkItem workItem, WorkflowSession workflowSession, MetaDataMap processArguments)
			throws WorkflowException {
		Document doc = null;
		InputStream is = null;
		JsonObject json = null;
		JsonArray jsArray = null;
		ResourceResolver resolver = workflowSession.adaptTo(ResourceResolver.class);
		String payload = workItem.getWorkflowData().getPayload().toString();
		try {
			is = CSUFUtils.getDataXMLStreamFromPayloadPath(resolver, payload, "Data.xml");
			if (null != is) {
				doc = XMLUtils.getDomDocument(is);
				Element afUnBoundDataElement = XMLUtils.getParentNode(doc, "afUnboundData");
				if (null != afUnBoundDataElement && afUnBoundDataElement.hasChildNodes()) {
					String tableJsonData = XMLUtils.getChildNodeContent(afUnBoundDataElement, "table_json_data");
					log.debug("tableJsonData : {}", tableJsonData);
					JsonParser parser = new JsonParser();
					if (StringUtils.isNotBlank(tableJsonData)) {
						jsArray = parser.parse(tableJsonData).getAsJsonArray();
					} else {
						throw new Exception("Error : tableJsonData not found!");
					}
					WorkflowModel workModel = workflowSession.getModel(WF_MODEL);

					for (int i = 0; i < jsArray.size(); i++) {
						if (null != jsArray && !jsArray.isJsonNull() && jsArray.isJsonArray()) {
							JsonElement jsonElement = jsArray.get(i);
							if (null != jsonElement && !jsonElement.isJsonNull()) {
								json = jsonElement.getAsJsonObject();
							}

							try {
								Element xmlRoot = doc.getDocumentElement();
								// log.debug("XMLRoot XML = {}", xmlRoot);
								Element rowElement = XMLUtils.getChildNode(xmlRoot, "Row1");
								if (null != rowElement && rowElement.hasChildNodes()) {
									String xml = XMLUtils.prettyPrintAsString(doc);
									doc = XMLUtils.parseXmlFile(xml);
									XMLUtils.removeRecursively(doc, Node.ELEMENT_NODE, "Row1");
									XMLUtils.removeRecursively(doc, Node.COMMENT_NODE, null);
									doc.normalize();
								}

								Element nonEIPQuestionsElement = XMLUtils.getChildNode(xmlRoot, "NonEIPQuestions");
								if (null != nonEIPQuestionsElement && nonEIPQuestionsElement.hasChildNodes()) {
									String xml = XMLUtils.prettyPrintAsString(doc);
									doc = XMLUtils.parseXmlFile(xml);
									XMLUtils.removeRecursively(doc, Node.ELEMENT_NODE, "NonEIPQuestions");
									XMLUtils.removeRecursively(doc, Node.COMMENT_NODE, null);
									doc.normalize();
								}
							} catch (Exception e) {
								log.error(Arrays.toString(e.getStackTrace()), e);
							}
							Session session = workflowSession.adaptTo(Session.class);
							String newPayloadPath = createNewPayloadPath(session, payload, doc, json);
							if (StringUtils.isNotBlank(newPayloadPath)) {
								final Map<String, Object> workflowMetadata = new HashMap<>();
								workflowMetadata.put("workflowTitle", WF_MODEL_TITLE);
								processArguments.entrySet().stream().forEach(arg -> {
									workflowMetadata.put(arg.getKey(), arg.getValue());
								});
								WorkflowData wfData = workflowSession.newWorkflowData("JCR_PATH", newPayloadPath);
								workflowMetadata.entrySet().stream().forEach(arg -> {
									workflowMetadata.put(arg.getKey(), arg.getValue());
									log.debug("workflowMetadata key : {}, value : {}", arg.getKey(), arg.getValue());
								});
								Workflow wf = workflowSession.startWorkflow(workModel, wfData, workflowMetadata);
								log.debug("wf instance id : {}", wf.getId());
							} else {
								log.error("Error : new workflow could not be started");
							}
						}
					}
				}
			}
		} catch (Exception e) {
			log.error(Arrays.toString(e.getStackTrace()));
		}
	}

	private String createNewPayloadPath(Session session, String existingPayload, Document doc, JsonObject json)
			throws Exception {
		// String xmlFileAsString = XMLUtils.prettyPrintAsString(doc);
		// log.debug("Initial XML inside createNewPayloadPath method = {}",
		// xmlFileAsString);
		String afPath = null;
		int lastSlashIndex = existingPayload.lastIndexOf("/");
		String trimmedPath = existingPayload.substring(0, lastSlashIndex + 1);
		String payloadPathString = existingPayload.substring(lastSlashIndex + 1, existingPayload.length());
		int payloadPathStringIndex = payloadPathString.lastIndexOf("_");

		// generate the jcr Node path for the payload for the new Data.xml
		String randomString = CSUFUtils.generateRandomString(payloadPathStringIndex, ALLOWED_CHARS);
		String newJCRPayloadPath = trimmedPath.concat(randomString);
		log.debug("The new JCR Payload node path = {}", newJCRPayloadPath);

		try {
			Element xmlRoot = doc.getDocumentElement();
			Element lateAddElement = XMLUtils.getChildNode(xmlRoot, "LateAdds");

			// log.debug("lateAddElement XML = {}", lateAddElement);
			if (null != json && !json.isJsonNull() && json.isJsonObject()) {

				XMLUtils.createXMLParentElement(doc, lateAddElement, "NonEIPQuestions");
				Element nonEIPQuestionsElement = XMLUtils.getChildNode(xmlRoot, "NonEIPQuestions");

				XMLUtils.createXMLChildElement(doc, nonEIPQuestionsElement, "QuestionsForClassNumber",
						(json.has("QUESTION_FOR_CLASS_NUMBER") && null != json.get("QUESTION_FOR_CLASS_NUMBER"))
								? json.get("QUESTION_FOR_CLASS_NUMBER").getAsString()
								: StringUtils.EMPTY);

				XMLUtils.createXMLChildElement(doc, nonEIPQuestionsElement, "AttendedCourseContinuously",
						(json.has("ATTENDED_COURSE_CONTINUOSLY") && null != json.get("ATTENDED_COURSE_CONTINUOSLY"))
								? json.get("ATTENDED_COURSE_CONTINUOSLY").getAsString()
								: StringUtils.EMPTY);

				XMLUtils.createXMLChildElement(doc, nonEIPQuestionsElement, "CourseStartDate",
						(json.has("COURSE_START_DATE") && null != json.get("COURSE_START_DATE"))
								? json.get("COURSE_START_DATE").getAsString()
								: StringUtils.EMPTY);

				XMLUtils.createXMLChildElement(doc, nonEIPQuestionsElement, "MiniOrShortCourse",
						(json.has("MINI_OR_SHORT_COURSE") && null != json.get("MINI_OR_SHORT_COURSE"))
								? json.get("MINI_OR_SHORT_COURSE").getAsString()
								: StringUtils.EMPTY);

				XMLUtils.createXMLChildElement(doc, nonEIPQuestionsElement, "MiniOrShortCourseDate",
						(json.has("MINI_OR_SHORT_COURSE_DATE") && null != json.get("MINI_OR_SHORT_COURSE_DATE"))
								? json.get("MINI_OR_SHORT_COURSE_DATE").getAsString()
								: StringUtils.EMPTY);

				XMLUtils.createXMLParentElement(doc, lateAddElement, "Row1");
				Element rowElement = XMLUtils.getChildNode(xmlRoot, "Row1");
				XMLUtils.createXMLChildElement(doc, rowElement, "ClassNumber", json.get("CLASS_NBR").getAsString());
				XMLUtils.createXMLChildElement(doc, rowElement, "SemesterTaken", json.get("STRM").getAsString());
				XMLUtils.createXMLChildElement(doc, rowElement, "DepartmentCourse",
						json.get("CRSE_NAME").getAsString());
				XMLUtils.createXMLChildElement(doc, rowElement, "ScheduleNumber", json.get("CRSE_ID").getAsString());
				XMLUtils.createXMLChildElement(doc, rowElement, "NumberOfUnits",
						json.get("UNITS_MINIMUM").getAsString());
				XMLUtils.createXMLChildElement(doc, rowElement, "ReasonForFailure", json.get("REASON").getAsString());
				XMLUtils.createXMLChildElement(doc, rowElement, "InstructorCompleteName",
						json.get("INSTR_NAME").getAsString());
				XMLUtils.createXMLChildElement(doc, rowElement, "InstructorFirstName",
						json.get("INSTR_F_NAME").getAsString());
				XMLUtils.createXMLChildElement(doc, rowElement, "InstructorLastName",
						json.get("INSTR_L_NAME").getAsString());
				XMLUtils.createXMLChildElement(doc, rowElement, "InstructorUserID",
						json.get("INSTR_USERID").getAsString());
				XMLUtils.createXMLChildElement(doc, rowElement, "InstructorCWID", json.get("INSTR_ID").getAsString());

				XMLUtils.createXMLChildElement(doc, rowElement, "InstructorEmail",
						json.get("INSTR_EMAIL").getAsString());
				// XMLUtils.createXMLChildElement(doc, rowElement, "InstructorEmail",
				// "ajeet.chhonkar@thoughtfocus.com");

				XMLUtils.createXMLChildElement(doc, rowElement, "ChairUserID", json.get("CHAIR_USERID").getAsString());
				XMLUtils.createXMLChildElement(doc, rowElement, "ChairCWID", json.get("CHAIR_EMPLID").getAsString());
				XMLUtils.createXMLChildElement(doc, rowElement, "ChairName", json.get("CHAIR_NAME").getAsString());
				XMLUtils.createXMLChildElement(doc, rowElement, "ChairEmail", json.get("CHAIR_EMAIL").getAsString());
				// XMLUtils.createXMLChildElement(doc, rowElement, "ChairEmail",
				// "ajeet.chhonkar@thoughtfocus.com");

				XMLUtils.createXMLChildElement(doc, rowElement, "DeanUserID", json.get("DEAN_USERID").getAsString());
				XMLUtils.createXMLChildElement(doc, rowElement, "DeanCWID", json.get("DEAN_EMPLID").getAsString());
				XMLUtils.createXMLChildElement(doc, rowElement, "DeanName", json.get("DEAN_NAME").getAsString());
				XMLUtils.createXMLChildElement(doc, rowElement, "DeanEmail", json.get("DEAN_EMAIL").getAsString());

				// XMLUtils.createXMLChildElement(doc, rowElement, "DeanEmail",
				// "ajeet.chhonkar@thoughtfocus.com");
				XMLUtils.createXMLChildElement(doc, rowElement, "DepartmentName", json.get("DEPTNAME").getAsString());
				XMLUtils.createXMLChildElement(doc, rowElement, "DepartmentID", json.get("DEPTID").getAsString());

				String xmlFileAsString = XMLUtils.prettyPrintAsString(doc);
				log.debug("Final manupulated XML inside createNewPayloadPath method = {}", xmlFileAsString);
			}

			Element afParentElement = XMLUtils.getParentNode(doc, "afSubmissionInfo");

			if (null != afParentElement && afParentElement.hasChildNodes()) {
				afPath = XMLUtils.getChildNodeContent(afParentElement, "afPath");
				log.debug("afPath = {}", afPath);
			}
			InputStream is = XMLUtils.getInputStreamFromXMLDocument(doc);
			boolean isNewPayloadJCRPathCreated = assetService.writeNtFileToPayloadPath(session, "Data.xml", afPath,
					newJCRPayloadPath, is);
			log.debug("new payload node got created with status = {}", isNewPayloadJCRPathCreated);
			if (isNewPayloadJCRPathCreated) {
				return newJCRPayloadPath;
			}
		} catch (Exception e) {
			log.error(Arrays.toString(e.getStackTrace()), e);
		}
		return null;
	}
}
