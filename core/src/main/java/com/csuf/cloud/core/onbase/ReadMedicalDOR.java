package com.csuf.cloud.core.onbase;

import java.io.InputStream;
import java.util.Base64;
import java.util.Iterator;

import javax.jcr.Node;
import javax.xml.xpath.XPath;
import javax.xml.xpath.XPathConstants;
import javax.xml.xpath.XPathExpressionException;
import javax.xml.xpath.XPathFactory;

import org.apache.commons.lang3.StringUtils;
import org.apache.sling.api.resource.Resource;
import org.apache.sling.api.resource.ResourceResolver;
import org.osgi.service.component.annotations.Component;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.w3c.dom.Document;

import com.adobe.granite.workflow.WorkflowException;
import com.adobe.granite.workflow.WorkflowSession;
import com.adobe.granite.workflow.exec.WorkItem;
import com.adobe.granite.workflow.exec.WorkflowProcess;
import com.adobe.granite.workflow.metadata.MetaDataMap;
import com.csuf.cloud.core.utils.CSUFUtils;
import com.csuf.cloud.core.utils.FilenetUtil;
import com.csuf.cloud.core.utils.XMLUtils;
import com.google.gson.JsonObject;

@Component(property = {
		"service.description=Save Medical DOR",
		"service.vendor=ThoughtFocus",
		"process.label=Save Medical DOR"
})
public class ReadMedicalDOR implements WorkflowProcess {

	private static final Logger log = LoggerFactory.getLogger(ReadMedicalDOR.class);

	private static final String DATA_XML_NAME = "Data.xml";
	private static final String DOR_PDF_NAME = "Student_Course_Withdrawal_Medical_Withdrawal.pdf";

	@Override
	public void execute(WorkItem workItem, WorkflowSession workflowSession, MetaDataMap processArguments)
			throws WorkflowException {
		log.info("Entered ReadMedicalDOR OnBase Class");

		ResourceResolver resolver = workflowSession.adaptTo(ResourceResolver.class);
		String payloadPath = workItem.getWorkflowData().getPayload().toString();
		log.info("ReadMedicalDOR OnBase payloadPath={}", payloadPath);

		if (resolver == null || StringUtils.isBlank(payloadPath)) {
			log.error("ResourceResolver or payloadPath is empty in ReadMedicalDOR");
			return;
		}

		String firstName = "";
		String lastName = "";
		String encodedPDF = null;
		String studentID = "";
		String caseID = "";
		String major = "";
		String termCode = "";
		String termDescription = "";
		String typeOfForm = "";
		String withdrawalType = "";
		String medicalVal = "";
		String withdrawalDecision = "";

		try {
			Resource payloadResource = resolver.getResource(payloadPath);
			if (payloadResource == null) {
				log.error("Payload resource not found at path: {}", payloadPath);
				return;
			}

			Iterator<Resource> children = payloadResource.listChildren();
			while (children.hasNext()) {
				Resource child = children.next();
				String childPath = child.getPath();

				if (childPath.contains(DATA_XML_NAME)) {
					Resource contentRes = resolver.getResource(childPath + "/jcr:content");
					Node subNode = contentRes != null ? contentRes.adaptTo(Node.class) : null;
					if (subNode != null && subNode.hasProperty("jcr:data")) {
						try (InputStream is = subNode.getProperty("jcr:data").getBinary().getStream()) {
							Document doc = XMLUtils.getDomDocument(is);
							XPath xpath = XPathFactory.newInstance().newXPath();

							firstName = getXPathValue(xpath, "//FirstName", doc);
							lastName = getXPathValue(xpath, "//LastName", doc);
							studentID = getXPathValue(xpath, "//StudentID", doc);
							caseID = getXPathValue(xpath, "//caseId", doc);
							major = getXPathValue(xpath, "//Major", doc);
							termCode = getXPathValue(xpath, "//TermCode", doc);
							termDescription = getXPathValue(xpath, "//TermDesc", doc);
							typeOfForm = getXPathValue(xpath, "//typeOfForm", doc);

							if ("1".equals(typeOfForm)) {
								withdrawalType = "Non-Medical";
							} else {
								withdrawalType = "Medical";
							}

							medicalVal = getXPathValue(xpath, "//RecommendMedical", doc);
							if ("1".equals(medicalVal)) {
								withdrawalDecision = "Approval";
							} else {
								withdrawalDecision = "Denial";
							}
						}
					} else {
						log.error("jcr:data missing for {}", childPath);
					}
				} else if (childPath.contains(DOR_PDF_NAME)) {
					Resource contentRes = resolver.getResource(childPath + "/jcr:content");
					Node subNode = contentRes != null ? contentRes.adaptTo(Node.class) : null;
					if (subNode != null && subNode.hasProperty("jcr:data")) {
						try (InputStream is = subNode.getProperty("jcr:data").getBinary().getStream()) {
							byte[] bytes = CSUFUtils.toByteArrayFromInputStream(is);
							encodedPDF = Base64.getEncoder().encodeToString(bytes);
							log.info("ReadMedicalDOR encoded length = {}", encodedPDF.length());
						}
					} else {
						log.error("jcr:data missing for {}", childPath);
					}
				}
			}

			if (StringUtils.isNotBlank(encodedPDF) && StringUtils.isNotBlank(lastName)
					&& StringUtils.isNotBlank(firstName)) {
				FilenetUtil fUtil = new FilenetUtil();
				JsonObject json = prepareOnbaseJson(studentID, firstName, lastName, termCode, termDescription, major,
						typeOfForm, withdrawalType, caseID, withdrawalDecision, encodedPDF, fUtil);

				String resultVal = fUtil.sendToOnbase(json.toString());
				log.info("Result Value returned from OnBase in ReadMedicalDOR : {}", resultVal);
			} else {
				log.error("Missing required data in ReadMedicalDOR (encodedPDF present={}, firstName={}, lastName={})",
						StringUtils.isNotBlank(encodedPDF), firstName, lastName);
			}
		} catch (Exception e) {
			log.error("Exception from Class Name: ReadMedicalDOR", e);
		}
	}

	private String getXPathValue(XPath xpath, String expression, Document doc) throws XPathExpressionException {
		org.w3c.dom.Node node = (org.w3c.dom.Node) xpath.evaluate(expression, doc, XPathConstants.NODE);
		if (node != null && node.getTextContent() != null) {
			return node.getTextContent().trim();
		}
		return "";
	}

	private JsonObject prepareOnbaseJson(String studentID, String firstName, String lastName, String termCode,
			String termDescription, String major, String typeOfForm, String withdrawalType, String caseID,
			String withdrawalDecision, String encodedPDF, FilenetUtil fUtil) {
		log.info("ReadMedicalDOR prepareOnbaseJson method");

		String[] keyArray = {
				"CWID-8",
				"First_Name-8",
				"Last_Name-8",
				"Term-8",
				"Doc_Type-8",
				"Term_Description-8",
				"Major-8",
				"Course_Withdrawal_Type-8",
				"Case_ID-8",
				"Course_Withdrawal_Decision-8"
		};

		String[] keyValueArray = {
				studentID,
				firstName,
				lastName,
				termCode,
				"Final_DOR",
				termDescription,
				major,
				withdrawalType,
				caseID,
				withdrawalDecision
		};

		JsonObject json = new JsonObject();
		json.add("keywordTypes", fUtil.getKeywords(keyArray, keyValueArray));
		json.addProperty("attachment", encodedPDF);
		json.addProperty("attachmentMimeType", "application/pdf");
		json.addProperty("attachmentType", "FinalDOR");

		if ("1".equals(typeOfForm)) {
			json.addProperty("Document_Type", "RR Course Withdrawal");
		} else {
			json.addProperty("Document_Type", "RR Course Withdrawal Medical");
		}

		return json;
	}
}
