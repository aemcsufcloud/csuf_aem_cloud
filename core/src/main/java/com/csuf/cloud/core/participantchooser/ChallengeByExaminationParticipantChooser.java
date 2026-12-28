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

@Component(service = ParticipantStepChooser.class, property = { "chooser.label=Challenge By Examination Participant Chooser" })
public class ChallengeByExaminationParticipantChooser implements ParticipantStepChooser{
	
private static final Logger logger = LoggerFactory.getLogger(ChallengeByExaminationParticipantChooser.class);
	
	@Reference
	private FallbackUserConfigService fallBackUserService;

	public String getParticipant(WorkItem workItem, WorkflowSession wfSession, MetaDataMap metaDataMap)
			throws WorkflowException {

		logger.debug("################ Inside the ChallengeByExamination GetParticipant ##########################");
		metaDataMap = workItem.getWorkflow().getWorkflowData().getMetaDataMap();
		logger.debug("metaDataMap values : {}", metaDataMap.toString());
		String participant = null;
		String stage = null;

		if (metaDataMap.containsKey("StageIndicator")) {
			stage = metaDataMap.get("StageIndicator").toString();
			logger.debug("Stage value == {}", stage);

			if (stage.equalsIgnoreCase("ToDeptChair")) {
				if (metaDataMap.containsKey("DeptChairUserId")) {
					participant = metaDataMap.get("DeptChairUserId").toString().trim() + "@fullerton.edu";
					logger.debug("DeptChairUserId == {}", participant);
				} else {
					logger.error("DeptChairUserId value is not set in metadataMap");
					participant = fallBackUserService.fallbackUserId();
				}
			}	
			if (stage.equalsIgnoreCase("ToInstructor")) {
				if (metaDataMap.containsKey("InstructorUserId")) {
					participant = metaDataMap.get("InstructorUserId").toString().trim() + "@fullerton.edu";
					logger.debug("InstructorUserId == {}", participant);
				} else {
					logger.error("InstructorUserId value is not set in metadataMap");
					participant = fallBackUserService.fallbackUserId();
				}
			}
					
			
		} else {
			logger.error("stage value is not set in metadataMap");
		}
		logger.info("####### Participant in ChallengeByExaminationParticipantChooser Step: {}", participant);
		return participant;
	}

}
