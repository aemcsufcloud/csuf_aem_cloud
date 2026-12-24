package com.csuf.cloud.core.onbase;

import java.io.IOException;
import java.io.InputStream;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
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
		"service.description=Read Staff Support Doc",
		"service.vendor=ThoughtFocus",
		"process.label=Read Staff Support Doc"
})
public class ReadStaffSupportDoc implements WorkflowProcess {

	private static final Logger log = LoggerFactory.getLogger(ReadStaffSupportDoc.class);

	private static final String DATA_XML_NAME = "Data.xml";
	private static final String[] ATTACHMENT_FOLDERS = { "InstructorTaskAttachments", "ChairTaskAttachments" };

	@Override
	public void execute(WorkItem workItem, WorkflowSession workflowSession, MetaDataMap processArguments)
			throws WorkflowException {
		log.info("Entered ReadStaffSupportDoc OnBase Class");

		ResourceResolver resolver = workflowSession.adaptTo(ResourceResolver.class);
		String payloadPath = workItem.getWorkflowData().getPayload().toString();
		log.info("ReadStaffSupportDoc OnBase payloadPath={}", payloadPath);

		if (resolver == null || StringUtils.isBlank(payloadPath)) {
			log.error("ResourceResolver or payloadPath is empty in ReadStaffSupportDoc");
			return;
		}

		String firstName = "";
		String lastName = "";
		String studentID = "";
		String caseID = "";
		String major = "";
		String termCode = "";
		String termDescription = "";
		String typeOfForm = "";
		String withdrawalType = "";

		try {
			try (InputStream is = CSUFUtils.getDataXMLStreamFromPayloadPath(resolver, payloadPath, DATA_XML_NAME)) {
				if (is == null) {
					log.error("Data.xml not found under payloadPath: {}", payloadPath);
					return;
				}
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

			if (StringUtils.isBlank(firstName) || StringUtils.isBlank(lastName)) {
				log.error("Missing required student name in ReadStaffSupportDoc (firstName={}, lastName={})",
						firstName, lastName);
				return;
			}

			FilenetUtil fUtil = new FilenetUtil();
			for (String folderName : ATTACHMENT_FOLDERS) {
				Resource attachmentsFolder = resolver.getResource(payloadPath + "/" + folderName);
				if (attachmentsFolder == null) {
					continue;
				}

				Iterator<Resource> attFiles = attachmentsFolder.listChildren();
				while (attFiles.hasNext()) {
					Resource supDoc = attFiles.next();
					String mimeType = resolveMimeType(supDoc);
					Resource contentRes = resolver.getResource(supDoc.getPath() + "/jcr:content");
					Node subNode = contentRes != null ? contentRes.adaptTo(Node.class) : null;
					if (subNode != null && subNode.hasProperty("jcr:data")) {
						try (InputStream sd = subNode.getProperty("jcr:data").getBinary().getStream()) {
							byte[] bytes = CSUFUtils.toByteArrayFromInputStream(sd);
							String docEncoded = Base64.getEncoder().encodeToString(bytes);
							if (StringUtils.isNotBlank(docEncoded)) {
								JsonObject json = prepareOnbaseJson(studentID, firstName, lastName, termCode,
										termDescription, major, typeOfForm, withdrawalType, caseID, docEncoded,
										mimeType, fUtil);
								String resultVal = fUtil.sendToOnbase(json.toString());
								log.info("Result Value returned from OnBase in ReadStaffSupportDoc ({}) : {}",
										supDoc.getName(), resultVal);
							}
						}
					} else {
						log.error("jcr:data missing for {}", supDoc.getPath());
					}
				}
			}
		} catch (Exception e) {
			log.error("Exception from Class Name: ReadStaffSupportDoc", e);
		}
	}

	private String resolveMimeType(Resource supDoc) {
		try {
			Path source = Paths.get(supDoc.getPath());
			String probed = Files.probeContentType(source);
			if (StringUtils.isNotBlank(probed)) {
				return probed;
			}
		} catch (IOException e) {
			log.warn("Could not probe content type for {}", supDoc.getPath(), e);
		}
		String fileName = supDoc.getName().toLowerCase();
		if (fileName.endsWith(".jpg") || fileName.endsWith(".jpeg")) {
			return "image/jpeg";
		} else if (fileName.endsWith(".png")) {
			return "image/png";
		} else if (fileName.endsWith(".tiff")) {
			return "image/tiff";
		}
		return "application/pdf";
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
		log.info("ReadStaffSupportDoc prepareOnbaseJson method");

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
