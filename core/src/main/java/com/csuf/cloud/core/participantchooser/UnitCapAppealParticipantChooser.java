package com.csuf.cloud.core.participantchooser;

import org.osgi.service.component.annotations.Component;
import org.osgi.service.component.annotations.Reference;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import com.adobe.granite.workflow.WorkflowException;
import com.adobe.granite.workflow.WorkflowSession;
import com.adobe.granite.workflow.exec.ParticipantStepChooser;
import com.adobe.granite.workflow.exec.WorkItem;
import com.adobe.granite.workflow.metadata.MetaDataMap;
import com.csuf.cloud.core.services.FallbackUserConfigService;

@Component(service = ParticipantStepChooser.class, property = { "chooser.label=Unit Cap Appeal participant chooser" })
public class UnitCapAppealParticipantChooser implements ParticipantStepChooser{

	
private static final Logger logger = LoggerFactory.getLogger(UnitCapAppealParticipantChooser.class);
	
	@Reference
	private FallbackUserConfigService fallBackUserService;

	public String getParticipant(WorkItem workItem, WorkflowSession wfSession, MetaDataMap metaDataMap)
			throws WorkflowException {

		logger.debug("################ Inside the UnitCapAppealParticipantChooser GetParticipant ##########################");
		metaDataMap = workItem.getWorkflow().getWorkflowData().getMetaDataMap();
		logger.debug("metaDataMap values : {}", metaDataMap.toString());
		String participant = null;
		String stage = null;

		if (metaDataMap.containsKey("StageIndicator")) {
			stage = metaDataMap.get("StageIndicator").toString();
			logger.debug("Stage value == {}", stage);

			if (stage.equalsIgnoreCase("ToAcademicDepartment")) {
				if (metaDataMap.containsKey("AcademicDepartmentReviewerUserId")) {
					participant = metaDataMap.get("AcademicDepartmentReviewerUserId").toString().trim() + "@fullerton.edu";
					logger.debug("AcademicDepartmentReviewerUserId == {}", participant);
				} else {
					logger.error("AcademicDepartmentReviewerUserId value is not set in metadataMap");
					participant = fallBackUserService.fallbackUserId();
				}
			}	
			
			if (stage.equalsIgnoreCase("ToAcademicAdvisingOffice")) {
				if (metaDataMap.containsKey("AcademicAdvisingOfficeReviewerUserId")) {
					participant = metaDataMap.get("AcademicAdvisingOfficeReviewerUserId").toString().trim() + "@fullerton.edu";
					logger.debug("AcademicAdvisingOfficeReviewerUserId == {}", participant);
				} else {
					logger.error("AcademicAdvisingOfficeReviewerUserId value is not set in metadataMap");
					participant = fallBackUserService.fallbackUserId();
				}
			}	
					
			
		} else {
			logger.error("stage value is not set in metadataMap");
		}
		logger.info("####### Participant in UnitCapAppealParticipantChooser GetParticipant Step: {}", participant);
		return participant;
	}

}
