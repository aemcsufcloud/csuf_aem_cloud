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
		"service.description=Read Support Doc3",
		"service.vendor=ThoughtFocus",
		"process.label=Read Support Doc3"
})
public class ReadSupportDoc3 implements WorkflowProcess {

	private static final Logger log = LoggerFactory.getLogger(ReadSupportDoc3.class);

	private static final String DATA_XML_NAME = "Data.xml";
	private static final String SUPPORT_DOC_FOLDER = "supportDoc3";

	@Override
	public void execute(WorkItem workItem, WorkflowSession workflowSession, MetaDataMap processArguments)
			throws WorkflowException {
		log.info("Entered ReadSupportDoc3 OnBase Class");

		ResourceResolver resolver = workflowSession.adaptTo(ResourceResolver.class);
		String payloadPath = workItem.getWorkflowData().getPayload().toString();
		log.info("ReadSupportDoc3 OnBase payloadPath={}", payloadPath);

		if (resolver == null || StringUtils.isBlank(payloadPath)) {
			log.error("ResourceResolver or payloadPath is empty in ReadSupportDoc3");
			return;
		}

		String firstName = "";
		String lastName = "";
		String docEncoded = null;
		String mimeType = "application/pdf";
		String studentID = "";
		String caseID = "";
		String major = "";
		String termCode = "";
		String termDescription = "";
		String typeOfForm = "";
		String withdrawalType = "";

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

				if (childPath.contains("attachments")) {
					String supportDocPath = payloadPath + "/attachments/" + SUPPORT_DOC_FOLDER;
					Resource attachmentFolder = resolver.getResource(supportDocPath);
					if (attachmentFolder != null) {
						Iterator<Resource> attFiles = attachmentFolder.listChildren();
						while (attFiles.hasNext()) {
							Resource supDoc = attFiles.next();
							String fileName = supDoc.getName().toLowerCase();
							if (fileName.endsWith(".jpg") || fileName.endsWith(".jpeg")) {
								mimeType = "image/jpeg";
							} else if (fileName.endsWith(".pdf")) {
								mimeType = "application/pdf";
							} else if (fileName.endsWith(".png")) {
								mimeType = "image/png";
							} else if (fileName.endsWith(".tiff")) {
								mimeType = "image/tiff";
							} else {
								mimeType = "application/pdf";
							}

							Resource contentRes = resolver.getResource(supDoc.getPath() + "/jcr:content");
							Node subNode = contentRes != null ? contentRes.adaptTo(Node.class) : null;
							if (subNode != null && subNode.hasProperty("jcr:data")) {
								try (InputStream sd = subNode.getProperty("jcr:data").getBinary().getStream()) {
									byte[] bytes = CSUFUtils.toByteArrayFromInputStream(sd);
									docEncoded = Base64.getEncoder().encodeToString(bytes);
									log.info("ReadSupportDoc3 encoded length = {}", docEncoded.length());
								}
							} else {
								log.error("jcr:data missing for {}", supDoc.getPath());
							}
						}
					}
				} else if (childPath.contains(DATA_XML_NAME)) {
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
						}
					} else {
						log.error("jcr:data missing for {}", childPath);
					}
				}
			}

			if (StringUtils.isNotBlank(docEncoded) && StringUtils.isNotBlank(lastName)
					&& StringUtils.isNotBlank(firstName)) {
				FilenetUtil fUtil = new FilenetUtil();
				JsonObject json = prepareOnbaseJson(studentID, firstName, lastName, termCode, termDescription, major,
						typeOfForm, withdrawalType, caseID, docEncoded, mimeType, fUtil);

				String resultVal = fUtil.sendToOnbase(json.toString());
				log.info("Result Value returned from OnBase in ReadSupportDoc3 : {}", resultVal);
			} else {
				log.error("Missing required data in ReadSupportDoc3 (docEncoded present={}, firstName={}, lastName={})",
						StringUtils.isNotBlank(docEncoded), firstName, lastName);
			}
		} catch (Exception e) {
			log.error("Exception from Class Name: ReadSupportDoc3", e);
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
			String docEncoded, String mimeType, FilenetUtil fUtil) {
		log.info("ReadSupportDoc3 prepareOnbaseJson method");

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
				"SupportingDocument",
				termDescription,
				major,
				withdrawalType,
				caseID,
				"NA"
		};

		JsonObject json = new JsonObject();
		json.add("keywordTypes", fUtil.getKeywords(keyArray, keyValueArray));
		json.addProperty("attachment", docEncoded);
		json.addProperty("attachmentMimeType", mimeType);
		json.addProperty("attachmentType", "SupportingDocument");

		if ("1".equals(typeOfForm)) {
			json.addProperty("Document_Type", "RR Course Withdrawal");
		} else {
			json.addProperty("Document_Type", "RR Course Withdrawal Medical");
		}

		return json;
	}
}
