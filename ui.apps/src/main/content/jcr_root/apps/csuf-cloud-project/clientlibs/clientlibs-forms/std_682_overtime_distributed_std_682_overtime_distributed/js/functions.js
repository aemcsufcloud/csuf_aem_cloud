/**
 * @function std_682_overtime_distributed_std_682_overtime_distributed.generated_guideRootPanel_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
std_682_overtime_distributed_std_682_overtime_distributed.generated_guideRootPanel_init0 = function (scope) {
    with(this) {
        with(scope) {
             var gifModal = document.getElementById('gifModal');
if(StageIndicator.value === null){
	TimeKeeperSignaturePanel.visible = false;
	ManagerSignaturePanel.visible = false;
  	ApprovingOfficialPanel.visible = false;
}
else if(StageIndicator.value == "ToTimeKeeper"){
  	gifModal.style.display = "none";
	StudentInformationPanel.enabled = false;
	WorkingHoursInformationPanel.enabled = false;
	StudentSignaturePanel.enabled = false;
	TimeKeeperSignaturePanel.visible = true;
  	ApprovingOfficialPanel.visible = false;
	ManagerSignaturePanel.visible = false;
}
/*else if(StageIndicator.value == "ToApprovingOfficial"){
  	gifModal.style.display = "none";
	StudentInformationPanel.enabled = false;
	WorkingHoursInformationPanel.enabled = false;
	StudentSignaturePanel.enabled = false;
	TimeKeeperSignaturePanel.visible = true;
  	TimeKeeperSignaturePanel.enabled = false;
  	ApprovingOfficialPanel.visible = true;
	ManagerSignaturePanel.visible = false;
}*/
else if(StageIndicator.value == "ToManager"){
  	gifModal.style.display = "none";
	StudentInformationPanel.enabled = false;
	WorkingHoursInformationPanel.enabled = false;
	StudentSignaturePanel.enabled = false;
	TimeKeeperSignaturePanel.enabled = false;
  	/*ApprovingOfficialPanel.visible = true;
  	ApprovingOfficialPanel.enabled = false;*/
	ManagerSignaturePanel.visible = true;
}
else if(StageIndicator.value == "ToRequestor"){
  	gifModal.style.display = "none";
  StudentInformationPanel.enabled = false;
	WorkingHoursInformationPanel.enabled = false;
  if(InternationalOfficeSignatureCHK.value==1){
    TimeKeeperSignaturePanel.visible=true;
    TimeKeeperSignaturePanel.enabled=false;   
  }else{
    TimeKeeperSignaturePanel.visible=false;
  }
  if(ManagerSignatureCHK.value==1){
    ManagerSignaturePanel.visible=true;
    ManagerSignaturePanel.enabled=false;
    }else{
      ManagerSignaturePanel.visible=false;
    }
}
        }
	}
}
/**
 * @function std_682_overtime_distributed_std_682_overtime_distributed.generated_guideRootPanel_init1
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
std_682_overtime_distributed_std_682_overtime_distributed.generated_guideRootPanel_init1 = function (scope) {
    with(this) {
        with(scope) {
            
if(StageIndicator.value === null && formSavedStatus.value != "1"){	
  
	$.ajax({
		type: 'GET',
		url: "/bin/getLoggedUserId",
		dataType: 'json',
		success: function(myresponse) {
			gifModal.style.display = "block";
			var userValue = myresponse.userId;
			var userID = userValue;
          	hidden_userID.value = userValue;
			workflow_initiator.value = userValue;
          	hidden_employeeEmail.value = userValue +"@FULLERTON.EDU";
			//console.log("workflow_initiator.value= " + workflow_initiator.value);
		 
			$.ajax({
				/*type: 'GET',
				url: "/bin/getSTD682OvertimeDistributedDetailsWithUserIDLookUp",
				data: {
					userID: userID
				},*/
				url: window.location.origin + "/bin/fullertonProxy",
				type: 'GET',
				data: {
					path: "getSTD682OvertimeDistributedDetailsWithUserIDLookUp",
					userID: userID
				},
				dataType: 'json',

				success: function(myresponse) {

					var modal = document.getElementById('myModal');
					var span = document.getElementsByClassName("close")[0];
					var gifModal = document.getElementById('gifModal');
					
					if (myresponse.length === 1) {

						  empl_Id.value = myresponse[0].EMPLID;
						  hidden_cwid.value =  myresponse[0].EMPLID;
						  employee_last_name.value = myresponse[0].Last_Name;
						  employee_first_name.value = myresponse[0].First_Name;
						  empl_rcd.value = myresponse[0].EMPL_RCD;                             
						  employee_middle_name.value = myresponse[0].Middle_Name;
						  position_number.value = myresponse[0].SCOPositionNum; 
						  cbid.value = myresponse[0].UNION_CD; 
						  organization_unit.value = myresponse[0].CSU_UNIT;                           
						  dept_ID.value = myresponse[0].DEPTID;
						  ful_division.value = myresponse[0].FUL_DIVISION;
						  csu_agency.value = myresponse[0].CSU_SCO_AGENCY;
						  field_value_1.value = "EMP_TK_PRI";
						  field_value_2.value = "EMP_AP_OFF";                                          	 
						  
						  getManager(empl_Id.value,dept_ID.value,cbid.value);
						  getTimekeeperData(dept_ID.value,ful_division.value,organization_unit.value,field_value_1.value);
						 /* getAuthApproverData(dept_ID.value,ful_division.value,organization_unit.value,field_value_2.value);*/
                      		gifModal.style.display = "none";

					} else if (myresponse.length > 1) {

						gifModal.style.display = "none";
						modal.style.display = "block";

						var col = [];

						col.push("First_Name");
						col.push("Last_Name");
						col.push("UNION_CD");
						col.push("CSU_UNIT");
						col.push("SCOPositionNum");

						var table = document.createElement("table");
						table.id = "tb";
						var tr = table.insertRow(-1);
						var headings = ["", "First_Name", "Last_Name", "CBID", "Unt", "SCO_Position_Number"];
						for (var j = 0; j < headings.length; j++) {
							var th = document.createElement("th");
							th.innerHTML = headings[j];
							tr.appendChild(th);
						}
						for (var k = 0; k < myresponse.length; k++) {
							tr = table.insertRow(-1);
							// tr.appendChild('<td><input type = "radio"  class = "rb" name="group" value = ""> </td>');
							var button = document.createElement("input");
							button.type = "radio";
							button.setAttribute("class", "rb");
							button.id = "rbtn";
							button.name = "group";
							button.value = "";


							var tabCell1 = tr.insertCell(-1);
							tabCell1.appendChild(button);
							for (var l = 0; l < col.length; l++) {
								var tabCell = tr.insertCell(-1);
								tabCell.innerHTML = myresponse[k][col[l]];
							}
						}

						var divContainer = document.getElementById("showData");
						divContainer.innerHTML = "";
						divContainer.appendChild(table);

						var footerModal = document.getElementById("modal_footer");
						var okButton = document.createElement("input");
						okButton.type = "button";
						okButton.setAttribute("class", "okBtn");
						//okButton.id = "okBtn";
						okButton.value = "Ok";
						okButton.onclick = function(event) {

							var n;
							var rButtonStatus;
							var rButtons = document.getElementsByClassName("rb");
							for (n = 0; n < rButtons.length; n++) {
								if (rButtons[n].checked === false) {
									rButtonStatus = false;
								} else {

										  empl_Id.value = myresponse[n].EMPLID;
										  hidden_cwid.value =  myresponse[n].EMPLID;
										  employee_last_name.value = myresponse[n].Last_Name;
										  employee_first_name.value = myresponse[n].First_Name;
										  empl_rcd.value = myresponse[n].EMPL_RCD;                             
										  employee_middle_name.value = myresponse[n].Middle_Name;
										  position_number.value = myresponse[n].SCOPositionNum; 
										  cbid.value = myresponse[n].UNION_CD; 
										  organization_unit.value = myresponse[n].CSU_UNIT;                           
										  dept_ID.value = myresponse[n].DEPTID;
										  ful_division.value = myresponse[n].FUL_DIVISION;
										  csu_agency.value = myresponse[n].CSU_SCO_AGENCY;
										  field_value_1.value = "EMP_TK_PRI";
										  field_value_2.value = "EMP_AP_OFF";                                  		  
										  
										  getManager(empl_Id.value,dept_ID.value,cbid.value);
										  getTimekeeperData(dept_ID.value,ful_division.value,organization_unit.value,field_value_1.value);
										  /*getAuthApproverData(dept_ID.value,ful_division.value,organization_unit.value,field_value_2.value);*/

									
										  rButtonStatus = true;
										  modal.style.display = "none";
								  
										  break;
								}
							}
							if (rButtonStatus === false) {
								showErrorModal("Alert!", "Please select the department");
								modal.style.display = "block";
							}
						};
						var footerModal = document.getElementById("modal_footer");

						footerModal.appendChild(okButton);

					} else {
						  modal.style.display = "none";
					      gifModal.style.display = "none";
						  showErrorModal("Alert!", "No matching records found");
						  empl_Id.value = "";
						  hidden_cwid.value =  "";
						  employee_last_name.value = "";
						  employee_first_name.value = "";
						  empl_rcd.value = "";                       
						  employee_middle_name.value = "";
						  position_number.value = "";
						  cbid.value = "";
						  organization_unit.value = "";                        
						  dept_ID.value = "";
						  ful_division.value = "";
						  csu_agency.value = "";
					}
					////////////////////////////////////////////
					span.onclick = function() {

						modal.style.display = "none";
					};

					}
				});
			}
		});
}
function getManager(empId,deptId,union_cd){

		manager_userID.value = "";
        manager_email.value = "";
        manager_name.value = "";
		
        $.ajax({
            type: 'GET',
            url: "/bin/getHourlyINTManager",
            data: {
                empId: empId,
              	union_cd : union_cd,
                deptId: deptId
            },
            dataType: 'json',
            success: function(myresponse) {
                
                if (myresponse.length === 1) {                                  
                   manager_userID.value = myresponse[0].MANAGER_USERID;
        		   manager_email.value = myresponse[0].MANAGER_EMAIL_ID;
        		   manager_name.value = myresponse[0].SupervisorName;				   
                } 
                
            }
        });
    
}

function getTimekeeperData(deptId,division,agencyUnit,fieldVal){

		time_keeper_name.value = "";
        time_keeper_email.value = "";
        time_keeper_userID.value = "";
        $.ajax({
            type: 'GET',
            url: "/bin/getTimekeeperData",
            data: {
                deptId: deptId,
              	division : division,
                agencyUnit: agencyUnit,
				fieldVal:fieldVal
            },
            dataType: 'json',
            success: function(myresponse) {
                if (myresponse.length === 1) {                  
                    time_keeper_name.value = myresponse[0].NAME;
                    time_keeper_email.value = myresponse[0].EMAILID;
                    time_keeper_userID.value = myresponse[0].USERID;
                } 
                
            }
        });
   
}
if(StageIndicator.value === null){
$.ajax({
/*type: 'GET',
url:"/bin/getEvaluationFormData",
data: {action: "EMP_DETAILS"},*/
url: window.location.origin + "/bin/fullertonProxy",
type: 'GET',
data: {
    path: "getEvaluationFormData",
    action: "EMP_DETAILS"
},
dataType: 'json',
success: function(myresopnse) {
var userValue = myresopnse[0].EMP_NAME;
RequestorName.value = userValue;
RequestorUserId.value = myresopnse[0].EMPUSERID;
RequestorEmail.value = myresopnse[0].EMAILID;
//InitiatorUserName.value = userValue;
},
error: function(error) {
alert("error block=" + error);
}
});
}
/*
function getAuthApproverData(deptId,division,agencyUnit,fieldVal){

		approver_userID.value = "";
        approver_email.value = "";
        approver_name.value = "";
		
        $.ajax({
            type: 'GET',
            url: "/bin/getTimekeeperData",
            data: {
                deptId: deptId,
              	division : division,
                agencyUnit: agencyUnit,
				fieldVal:fieldVal
            },
            dataType: 'json',
            success: function(myresponse) {
                if (myresponse.length === 1) {                  
                    approver_name.value = myresponse[0].NAME;
                    approver_email.value = myresponse[0].EMAILID;
                    approver_userID.value = myresponse[0].USERID;
                } 
                
            }
        });    
}*/
        }
	}
}
/**
 * @function std_682_overtime_distributed_std_682_overtime_distributed.generated_guideRootPanel_init2
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
std_682_overtime_distributed_std_682_overtime_distributed.generated_guideRootPanel_init2 = function (scope) {
    with(this) {
        with(scope) {
            
if(StageIndicator.value === null && formSavedStatus.value != "1"){	
  
	$.ajax({
		type: 'GET',
		url: "/bin/getLoggedUserId",
		dataType: 'json',
		success: function(myresponse) {
			gifModal.style.display = "block";
			var userValue = myresponse.userId;
			var userID = userValue;
          	hidden_userID.value = userValue;
			workflow_initiator.value = userValue;
          	hidden_employeeEmail.value = userValue +"@FULLERTON.EDU";  
        
			//console.log("workflow_initiator.value= " + workflow_initiator.value);
		
			$.ajax({
				type: 'GET',
				url: "/bin/chrsIDUpdateServlet",
				data: {action: "STD_682_OVERTIME_USER_LOOKUP",
					userId: userID
				},
				dataType: 'json',

				success: function(myresponse) {

					var modal = document.getElementById('myModal');
					var span = document.getElementsByClassName("close")[0];
					var gifModal = document.getElementById('gifModal');
					
					if (myresponse.length === 1) {

						  empl_Id.value = myresponse[0].EMPLID;
						  hidden_cwid.value =  myresponse[0].EMPLID;
                          chrsId.value = myresponse[0].CHRS_ID;
                          hidden_chrsId.value = myresponse[0].CHRS_ID;
						  employee_last_name.value = myresponse[0].Last_Name;
						  employee_first_name.value = myresponse[0].First_Name;
						  empl_rcd.value = myresponse[0].EMPL_RCD;                             
						  employee_middle_name.value = myresponse[0].Middle_Name;
						  position_number.value = myresponse[0].SCOPositionNum; 
						  cbid.value = myresponse[0].UNION_CD; 
						  organization_unit.value = myresponse[0].CSU_UNIT;                           
						  dept_ID.value = myresponse[0].DEPTID;
						  ful_division.value = myresponse[0].FUL_DIVISION;
						  csu_agency.value = myresponse[0].CSU_SCO_AGENCY;
						  field_value_1.value = "EMP_TK_PRI";
						  field_value_2.value = "EMP_AP_OFF";                                          	 
						  
						  getManager(empl_Id.value,dept_ID.value,cbid.value);
						  getPayrollTimekeeperData(dept_ID.value,ful_division.value,field_value_1.value);
                          //getTimekeeperData(dept_ID.value,ful_division.value,organization_unit.value,field_value_1.value);
						 /* getAuthApproverData(dept_ID.value,ful_division.value,organization_unit.value,field_value_2.value);*/
                      		gifModal.style.display = "none";

					} else if (myresponse.length > 1) {

						gifModal.style.display = "none";
						modal.style.display = "block";

						var col = [];
                        col.push("CHRS_ID");
						col.push("First_Name");
						col.push("Last_Name");
						col.push("UNION_CD");
						col.push("CSU_UNIT");
						col.push("SCOPositionNum");

						var table = document.createElement("table");
						table.id = "tb";
						var tr = table.insertRow(-1);
						var headings = ["","EMPL ID", "First_Name", "Last_Name", "CBID", "Unt", "SCO_Position_Number"];
						for (var j = 0; j < headings.length; j++) {
							var th = document.createElement("th");
							th.innerHTML = headings[j];
							tr.appendChild(th);
						}
						for (var k = 0; k < myresponse.length; k++) {
							tr = table.insertRow(-1);
							// tr.appendChild('<td><input type = "radio"  class = "rb" name="group" value = ""> </td>');
							var button = document.createElement("input");
							button.type = "radio";
							button.setAttribute("class", "rb");
							button.id = "rbtn";
							button.name = "group";
							button.value = "";


							var tabCell1 = tr.insertCell(-1);
							tabCell1.appendChild(button);
							for (var l = 0; l < col.length; l++) {
								var tabCell = tr.insertCell(-1);
								tabCell.innerHTML = myresponse[k][col[l]];
							}
						}

						var divContainer = document.getElementById("showData");
						divContainer.innerHTML = "";
						divContainer.appendChild(table);

						var footerModal = document.getElementById("modal_footer");
						var okButton = document.createElement("input");
						okButton.type = "button";
						okButton.setAttribute("class", "okBtn");
						//okButton.id = "okBtn";
						okButton.value = "Ok";
						okButton.onclick = function(event) {

							var n;
							var rButtonStatus;
							var rButtons = document.getElementsByClassName("rb");
							for (n = 0; n < rButtons.length; n++) {
								if (rButtons[n].checked === false) {
									rButtonStatus = false;
								} else {

										  empl_Id.value = myresponse[n].EMPLID;
										  hidden_cwid.value =  myresponse[n].EMPLID;
                                          chrsId.value = myresponse[n].CHRS_ID;
                                  		  hidden_chrsId.value = myresponse[n].CHRS_ID;
										  employee_last_name.value = myresponse[n].Last_Name;
										  employee_first_name.value = myresponse[n].First_Name;
										  empl_rcd.value = myresponse[n].EMPL_RCD;                             
										  employee_middle_name.value = myresponse[n].Middle_Name;
										  position_number.value = myresponse[n].SCOPositionNum; 
										  cbid.value = myresponse[n].UNION_CD; 
										  organization_unit.value = myresponse[n].CSU_UNIT;                           
										  dept_ID.value = myresponse[n].DEPTID;
										  ful_division.value = myresponse[n].FUL_DIVISION;
										  csu_agency.value = myresponse[n].CSU_SCO_AGENCY;
										  field_value_1.value = "EMP_TK_PRI";
										  field_value_2.value = "EMP_AP_OFF";                                  		  
										  
										  getManager(empl_Id.value,dept_ID.value,cbid.value);
										  getPayrollTimekeeperData(dept_ID.value,ful_division.value,field_value_1.value);
                                          //getTimekeeperData(dept_ID.value,ful_division.value,organization_unit.value,field_value_1.value);
										  /*getAuthApproverData(dept_ID.value,ful_division.value,organization_unit.value,field_value_2.value);*/

									
										  rButtonStatus = true;
										  modal.style.display = "none";
								  
										  break;
								}
							}
							if (rButtonStatus === false) {
								showErrorModal("Alert!", "Please select the department");
								modal.style.display = "block";
							}
						};
						var footerModal = document.getElementById("modal_footer");

						footerModal.appendChild(okButton);

					} else {
						  modal.style.display = "none";
					      gifModal.style.display = "none";
						  showErrorModal("Alert!", "No matching records found");
						  empl_Id.value = "";
						  hidden_cwid.value =  "";
                          chrsId.value = "";
                          hidden_chrsId.value = "";
						  employee_last_name.value = "";
						  employee_first_name.value = "";
						  empl_rcd.value = "";                       
						  employee_middle_name.value = "";
						  position_number.value = "";
						  cbid.value = "";
						  organization_unit.value = "";                        
						  dept_ID.value = "";
						  ful_division.value = "";
						  csu_agency.value = "";
					}
					////////////////////////////////////////////
					span.onclick = function() {

						modal.style.display = "none";
					};

					}
				});
			}
		});
}
function getManager(empId,deptId,union_cd){

		manager_userID.value = "";
        manager_email.value = "";
        manager_name.value = "";
		
        $.ajax({
            /*type: 'GET',
            url: "/bin/getHourlyINTManagerUpdatedDetails",
            data: {
                empId: empId,
              	union_cd : union_cd,
                deptId: deptId,
                action: "MANAGER_DETAILS_EMPLID"
            },*/
            url: window.location.origin + "/bin/fullertonProxy",
            type: 'GET',
            data: {
                path: "getHourlyINTManagerUpdatedDetails",
                empId: empId,
              	union_cd : union_cd,
                deptId: deptId,
                action: "MANAGER_DETAILS_EMPLID"
            },
            dataType: 'json',
            success: function(myresponse) {
                
                if (myresponse.length === 1) {                                  
                   manager_userID.value = myresponse[0].MANAGER_USERID;
        		   manager_email.value = myresponse[0].MANAGER_EMAIL_ID;   
        		// manager_email.value = "yjayaram@fullerton.edu";
        		   manager_name.value = myresponse[0].SupervisorName;				   
                } else{
                   manager_userID.value = "admin";
        		   manager_email.value = "nvadlakunta@fullerton.edu";   
        		   manager_name.value = "Administrator";	
                }
                
            }
        });
    
}

function getPayrollTimekeeperData(deptId,division,fieldVal){

		time_keeper_name.value = "";
        time_keeper_email.value = "";
        time_keeper_userID.value = "";
        $.ajax({
            /*type: 'GET',
            url: "/bin/getPayrollTimekeeperDetails",
            data: {
                deptId: deptId,
              	division : division,
				fieldVal:fieldVal
            },*/
            url: window.location.origin + "/bin/fullertonProxy",
            type: 'GET',
            data: {
                path: "getPayrollTimekeeperDetails",
                deptId: deptId,
              	division : division,
				fieldVal:fieldVal
            },
            dataType: 'json',
            success: function(myresponse) {
                if (myresponse.length === 1) {                  
                    time_keeper_name.value = myresponse[0].NAME;
                    time_keeper_email.value = myresponse[0].EMAILID;
                    //time_keeper_email.value = "yjayaram@fullerton.edu";
                    time_keeper_userID.value = myresponse[0].USERID;
                } 
                
            }
        });
   
}

function getTimekeeperData(deptId,division,agencyUnit,fieldVal){

		time_keeper_name.value = "";
        time_keeper_email.value = "";
        time_keeper_userID.value = "";
        $.ajax({
            type: 'GET',
            url: "/bin/getTimekeeperData",
            data: {
                deptId: deptId,
              	division : division,
                agencyUnit: agencyUnit,
				fieldVal:fieldVal
            },
            dataType: 'json',
            success: function(myresponse) {
                if (myresponse.length === 1) {                  
                    time_keeper_name.value = myresponse[0].NAME;
                    time_keeper_email.value = myresponse[0].EMAILID;
                    //time_keeper_email.value = "yjayaram@fullerton.edu";
                    time_keeper_userID.value = myresponse[0].USERID;
                } 
                
            }
        });
   
}
if(StageIndicator.value === null){
$.ajax({
/*type: 'GET',
url:"/bin/getEvaluationFormData",
data: {action: "EMP_DETAILS"},*/
url: window.location.origin + "/bin/fullertonProxy",
type: 'GET',
data: {
    path: "getEvaluationFormData",
    action: "EMP_DETAILS"
},
dataType: 'json',
success: function(myresopnse) {
var userValue = myresopnse[0].EMP_NAME;
RequestorName.value = userValue;
RequestorUserId.value = myresopnse[0].EMPUSERID;
RequestorEmail.value = myresopnse[0].EMAILID; 

//InitiatorUserName.value = userValue;
},
error: function(error) {
alert("error block=" + error);
}
});
}
/*
function getAuthApproverData(deptId,division,agencyUnit,fieldVal){

		approver_userID.value = "";
        approver_email.value = "";
        approver_name.value = "";
		
        $.ajax({
            type: 'GET',
            url: "/bin/getTimekeeperData",
            data: {
                deptId: deptId,
              	division : division,
                agencyUnit: agencyUnit,
				fieldVal:fieldVal
            },
            dataType: 'json',
            success: function(myresponse) {
                if (myresponse.length === 1) {                  
                    approver_name.value = myresponse[0].NAME;
                    approver_email.value = myresponse[0].EMAILID;
                    approver_userID.value = myresponse[0].USERID;
                } 
                
            }
        });    
}*/
        }
	}
}
/**
 * @function std_682_overtime_distributed_std_682_overtime_distributed.generated_StudentInformation_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
std_682_overtime_distributed_std_682_overtime_distributed.generated_StudentInformation_init0 = function (scope) {
    with(this) {
        with(scope) {
            if (StageIndicator.value === null) {

    (function() {
        "use strict";

        var AI_FORM_URL_SERVLET = "/bin/getAISmartFormsDetails";
        var AI_FORM_TOKEN_SERVLET = "/bin/forms/registerSession";
        var AI_FORM_ID = "FO000010";

        var aiFormBaseURL = "";
        var isBaseURLLoading = false;
        var baseURLCallbacks = [];
        var isOpeningAIForm = false;
        var isPopupClosing = false;

        if (!document.body || !document.head) {
            return;
        }

        if (document.getElementById("csufAiPopup1")) {
            return;
        }

        var originalBodyOverflow = document.body.style.overflow;
        var originalHtmlOverflow =
            document.documentElement.style.overflow;

        document.body.style.overflow = "hidden";
        document.documentElement.style.overflow = "hidden";

        var html = `
            <div id="csufAiPopup1" class="csuf-ai-overlay-1">

                <div class="csuf-ai-card-1"
                     role="dialog"
                     aria-modal="true"
                     aria-labelledby="csufAiTitle1">

                    <button
                        type="button"
                        id="csufAiClose1"
                        class="csuf-ai-close-1"
                        aria-label="Close">
                        ×
                    </button>

                    <div class="csuf-ai-orb-orange-1"></div>
                    <div class="csuf-ai-orb-blue-1"></div>

                    <div class="csuf-ai-content-1">

                        <div class="csuf-ai-top-icon-1"
                             aria-hidden="true">✦</div>

                        <div class="csuf-ai-eyebrow-1">
                            INTRODUCING TITAN SMART FORMS
                        </div>

                        <h2 id="csufAiTitle1">
                            Meet Titan Smart Forms!
                        </h2>
<h3 style="margin: 0 0 0;">A smarter, easier way to complete campus forms.</h3>

                        <p class="csuf-ai-description-1">
                           Our new AI-powered assistant provides helpful guidance as you complete your form, making the process simpler and more intuitive.
                        </p>

                        <p class="csuf-ai-description-1">
                           Choose how you'd like to get started.
                        </p>

                        <a
                            href="#"
                            id="csufAiOpenForm1"
                            class="csuf-ai-option-1">

                            <div class="csuf-ai-option-icon-1"
                                 aria-hidden="true">✦</div>

                            <div class="csuf-ai-option-text-1">
                                <div class="csuf-ai-option-title-1">
                                    Try Titan Smart Forms (Recommended)
                                </div>

                                <div class="csuf-ai-option-description-1">
                                    Let our AI assistant guide you through your form for a simpler, more intuitive experience.
                                </div>
                            </div>

                            <div class="csuf-ai-option-arrow-1"
                                 aria-hidden="true">→</div>
                        </a>

                        <button
                            type="button"
                            id="csufAiExisting1"
                            class="csuf-ai-option-1">

                            <div class="csuf-ai-option-icon-1"
                                 aria-hidden="true">📝</div>

                            <div class="csuf-ai-option-text-1">
                                <div class="csuf-ai-option-title-1">
                                    Continue with Existing Form
                                </div>

                                <div class="csuf-ai-option-description-1">
                                    Prefer the traditional experience? You can still complete your form without AI assistance.
                                </div>
                            </div>

                            <div class="csuf-ai-option-arrow-1"
                                 aria-hidden="true">→</div>
                        </button>

                        <p
                            id="csufAiStatus1"
                            class="csuf-ai-status-1"
                            role="status"
                            aria-live="polite"
                            hidden>
                        </p>

                        <p class="csuf-ai-footer-1">
                            Titan Smart Forms is being introduced gradually. Both options are available during this transition.
                        </p>

                    </div>
                </div>
            </div>
        `;

        var css = `
            <style id="csufAiStyles1">

            #csufAiPopup1,
            #csufAiPopup1 * {
                box-sizing: border-box;
            }

            #csufAiPopup1 {
                position: fixed;
                inset: 0;
                width: 100vw;
                height: 100vh;
                height: 100dvh;
                z-index: 9999999;

                display: flex;
                align-items: center;
                justify-content: center;

                padding: 16px;
                overflow-y: auto;
                overflow-x: hidden;

                background:
                    radial-gradient(
                        circle at 10% 10%,
                        rgba(245,130,32,.18),
                        transparent 32%
                    ),
                    radial-gradient(
                        circle at 90% 90%,
                        rgba(0,48,135,.18),
                        transparent 35%
                    ),
                    rgba(7,20,40,.62);

                backdrop-filter: blur(18px);
                -webkit-backdrop-filter: blur(18px);

                scrollbar-width: none;
                animation: csufOverlayIn1 .3s ease forwards;
            }

            #csufAiPopup1::-webkit-scrollbar,
            #csufAiPopup1 .csuf-ai-card-1::-webkit-scrollbar {
                display: none;
            }

            #csufAiPopup1 .csuf-ai-card-1 {
                position: relative;
                width: 100%;
                max-width: 560px;
                max-height: calc(100vh - 32px);
                max-height: calc(100dvh - 32px);

                overflow-y: auto;
                overflow-x: hidden;
                scrollbar-width: none;

                border-radius: 22px;
                border: 1px solid rgba(255,255,255,.75);

                background:
                    linear-gradient(
                        135deg,
                        rgba(255,255,255,.98),
                        rgba(247,250,253,.96)
                    );

                box-shadow:
                    0 25px 65px rgba(0,0,0,.30),
                    0 10px 25px rgba(0,48,135,.12),
                    inset 0 1px 0 rgba(255,255,255,.95);

                backdrop-filter: blur(30px);
                -webkit-backdrop-filter: blur(30px);

                animation:
                    csufCardIn1 .42s
                    cubic-bezier(.2,.8,.2,1) forwards;
            }

            #csufAiPopup1 .csuf-ai-card-1::before {
                content: "";
                position: absolute;
                top: 0;
                left: 0;
                right: 0;
                height: 4px;

                background:
                    linear-gradient(
                        90deg,
                        #f58220 0%,
                        #ff9b45 45%,
                        #003087 100%
                    );
            }

            #csufAiPopup1 .csuf-ai-content-1 {
                position: relative;
                z-index: 5;
                padding: 30px;
            }

            #csufAiPopup1 .csuf-ai-close-1 {
                position: absolute;
                top: 14px;
                right: 14px;
                z-index: 20;

                width: 36px;
                height: 36px;
                padding: 0;

                border: none;
                border-radius: 10px;
                background: #003b5c;
                color: #fff;

                font-family: Arial, sans-serif;
                font-size: 24px;
                line-height: 36px;
                text-align: center;
                cursor: pointer;

                transition:
                    background .2s ease,
                    transform .2s ease;
            }

            #csufAiPopup1 .csuf-ai-close-1:hover {
                background: #f58220;
                transform: rotate(90deg);
            }

            #csufAiPopup1 .csuf-ai-top-icon-1 {
                width: 54px;
                height: 54px;

                display: flex;
                align-items: center;
                justify-content: center;

                margin-bottom: 18px;
                border-radius: 15px;

                background:
                    linear-gradient(135deg, #ff951f, #f58220);

                color: #fff;
                font-size: 27px;

                box-shadow: 0 8px 20px rgba(245,130,32,.25);
            }

            #csufAiPopup1 .csuf-ai-eyebrow-1 {
                margin-bottom: 6px;
                color: #003b78;

                font-family: Arial, Helvetica, sans-serif;
                font-size: 11px;
                font-weight: 800;
                letter-spacing: 1.3px;
            }

            #csufAiPopup1 #csufAiTitle1 {
                margin: 0 45px 13px 0;
                color: #14243b;

                font-family: Arial, Helvetica, sans-serif;
                font-size: clamp(26px, 4vw, 34px);
                font-weight: 750;
                line-height: 1.08;
                letter-spacing: -.6px;
            }

            #csufAiPopup1 .csuf-ai-description-1 {
                margin: 0 0 17px;
                color: #596675;

                font-family: Arial, Helvetica, sans-serif;
                font-size: 14px;
                line-height: 1.48;
            }

            #csufAiPopup1 .csuf-ai-description-1 strong {
                color: #003b78;
                font-weight: 750;
            }

            #csufAiPopup1 .csuf-ai-option-1 {
                position: relative;

                display: flex;
                align-items: center;

                width: 100%;
                min-height: 82px;

                margin-bottom: 10px;
                padding: 12px 14px;
                gap: 12px;

                border: 1px solid rgba(0,48,135,.13);
                border-radius: 14px;

                background:
                    linear-gradient(
                        135deg,
                        rgba(244,247,250,.96),
                        rgba(235,241,246,.72)
                    );

                color: inherit;
                text-decoration: none;
                text-align: left;
                cursor: pointer;

                transition:
                    transform .2s ease,
                    box-shadow .2s ease,
                    border-color .2s ease,
                    background .2s ease;
            }

            #csufAiPopup1 button.csuf-ai-option-1 {
                appearance: none;
                -webkit-appearance: none;

                font-family: Arial, Helvetica, sans-serif;
                font-size: inherit;
                line-height: normal;
            }

            #csufAiPopup1 .csuf-ai-option-1:hover {
                transform: translateY(-2px);
                border-color: rgba(245,130,32,.45);

                background:
                    linear-gradient(
                        135deg,
                        rgba(255,255,255,.98),
                        rgba(255,248,241,.94)
                    );

                box-shadow:
                    0 8px 20px rgba(0,48,135,.10),
                    0 4px 12px rgba(245,130,32,.08);
            }

            #csufAiPopup1 .csuf-ai-option-1:focus-visible,
            #csufAiPopup1 .csuf-ai-close-1:focus-visible {
                outline: 3px solid #f58220;
                outline-offset: 3px;
            }

            #csufAiPopup1 .csuf-ai-option-1[aria-disabled="true"] {
                cursor: wait;
            }

            #csufAiPopup1 .csuf-ai-option-icon-1 {
                flex: 0 0 auto;

                width: 44px;
                height: 44px;

                display: flex;
                align-items: center;
                justify-content: center;

                border-radius: 11px;
                background: #fff;
                font-size: 20px;

                box-shadow: 0 3px 9px rgba(0,0,0,.07);
                transition: transform .2s ease;
            }

            #csufAiPopup1 .csuf-ai-option-1:hover
            .csuf-ai-option-icon-1 {
                transform: scale(1.06);
            }

            #csufAiPopup1 .csuf-ai-option-text-1 {
                flex: 1;
                min-width: 0;
            }

            #csufAiPopup1 .csuf-ai-option-title-1 {
                margin-bottom: 3px;
                color: #003b78;

                font-family: Arial, Helvetica, sans-serif;
                font-size: 14px;
                font-weight: 750;
                line-height: 1.2;
            }

            #csufAiPopup1 .csuf-ai-option-description-1 {
                color: #657384;

                font-family: Arial, Helvetica, sans-serif;
                font-size: 11.5px;
                line-height: 1.35;
            }

            #csufAiPopup1 .csuf-ai-option-arrow-1 {
                flex: 0 0 auto;

                width: 36px;
                height: 36px;

                display: flex;
                align-items: center;
                justify-content: center;

                border-radius: 50%;
                background: #003b5c;
                color: #fff;

                font-size: 19px;
                line-height: 1;

                transition:
                    background .2s ease,
                    transform .2s ease;
            }

            #csufAiPopup1 .csuf-ai-option-1:hover
            .csuf-ai-option-arrow-1 {
                background: #f58220;
                transform: translateX(3px);
            }

            #csufAiPopup1 .csuf-ai-status-1 {
                margin: 12px 0 0;
                padding: 10px 12px;

                border-radius: 10px;

                font-family: Arial, Helvetica, sans-serif;
                font-size: 12px;
                line-height: 1.45;
                overflow-wrap: anywhere;
            }

            #csufAiPopup1 .csuf-ai-status-1[hidden] {
                display: none !important;
            }

            #csufAiPopup1 .csuf-ai-status-1[data-state="loading"] {
                color: #003b78;
                background: #eef5fc;
                border: 1px solid #d7e6f5;
            }

            #csufAiPopup1 .csuf-ai-status-1[data-state="error"] {
                color: #8f2018;
                background: #fff3f1;
                border: 1px solid #f2d1cc;
            }

            #csufAiPopup1 .csuf-ai-status-1[data-state="success"] {
                color: #166534;
                background: #effaf2;
                border: 1px solid #ccebd4;
            }

            #csufAiPopup1 .csuf-ai-footer-1 {
                margin: 12px 5px 0;
                color: #8b96a5;

                font-family: Arial, Helvetica, sans-serif;
                font-size: 10px;
                line-height: 1.4;
                text-align: center;
            }

            #csufAiPopup1 .csuf-ai-orb-orange-1,
            #csufAiPopup1 .csuf-ai-orb-blue-1 {
                position: absolute;
                width: 160px;
                height: 160px;

                border-radius: 50%;
                filter: blur(40px);
                opacity: .15;
                pointer-events: none;
            }

            #csufAiPopup1 .csuf-ai-orb-orange-1 {
                top: -100px;
                right: -60px;
                background: #f58220;
            }

            #csufAiPopup1 .csuf-ai-orb-blue-1 {
                bottom: -100px;
                left: -65px;
                background: #003087;
            }

            @keyframes csufOverlayIn1 {
                from { opacity: 0; }
                to { opacity: 1; }
            }

            @keyframes csufCardIn1 {
                from {
                    opacity: 0;
                    transform: translateY(20px) scale(.97);
                }
                to {
                    opacity: 1;
                    transform: translateY(0) scale(1);
                }
            }

            @media (max-width: 600px) {

                #csufAiPopup1 {
                    padding: 10px;
                }

                #csufAiPopup1 .csuf-ai-card-1 {
                    max-width: 100%;
                    max-height: calc(100vh - 20px);
                    max-height: calc(100dvh - 20px);
                    border-radius: 19px;
                }

                #csufAiPopup1 .csuf-ai-content-1 {
                    padding: 25px 20px 18px;
                }

                #csufAiPopup1 .csuf-ai-top-icon-1 {
                    width: 48px;
                    height: 48px;
                    margin-bottom: 15px;
                    border-radius: 13px;
                    font-size: 23px;
                }

                #csufAiPopup1 #csufAiTitle1 {
                    margin-right: 38px;
                    margin-bottom: 11px;
                    font-size: 26px;
                }

                #csufAiPopup1 .csuf-ai-description-1 {
                    font-size: 13px;
                    line-height: 1.45;
                    margin-bottom: 15px;
                }

                #csufAiPopup1 .csuf-ai-option-1 {
                    min-height: 72px;
                    padding: 10px 11px;
                    gap: 9px;
                    margin-bottom: 8px;
                    border-radius: 13px;
                }

                #csufAiPopup1 .csuf-ai-option-icon-1 {
                    width: 38px;
                    height: 38px;
                    border-radius: 10px;
                    font-size: 18px;
                }

                #csufAiPopup1 .csuf-ai-option-title-1 {
                    font-size: 13px;
                }

                #csufAiPopup1 .csuf-ai-option-description-1 {
                    font-size: 10.5px;
                    line-height: 1.3;
                }

                #csufAiPopup1 .csuf-ai-option-arrow-1 {
                    width: 31px;
                    height: 31px;
                    font-size: 16px;
                }

                #csufAiPopup1 .csuf-ai-close-1 {
                    top: 12px;
                    right: 12px;
                    width: 34px;
                    height: 34px;
                    line-height: 34px;
                    font-size: 20px;
                }
            }

            @media (prefers-reduced-motion: reduce) {
                #csufAiPopup1,
                #csufAiPopup1 .csuf-ai-card-1 {
                    animation: none;
                }
            }

            </style>
        `;

        document.head.insertAdjacentHTML("beforeend", css);
        document.body.insertAdjacentHTML("beforeend", html);

        var popup = document.getElementById("csufAiPopup1");
        var card = popup ?
            popup.querySelector(".csuf-ai-card-1") :
            null;

        var closeButton =
            document.getElementById("csufAiClose1");

        var existingButton =
            document.getElementById("csufAiExisting1");

        var aiFormButton =
            document.getElementById("csufAiOpenForm1");

        var statusElement =
            document.getElementById("csufAiStatus1");

        var previousFocus = document.activeElement;

        if (!popup || !card || !closeButton ||
            !existingButton || !aiFormButton || !statusElement) {

            console.error(
                "[CSUF AI Form] Popup initialization failed."
            );

            if (popup && popup.parentNode) {
                popup.parentNode.removeChild(popup);
            }

            var failedStyle =
                document.getElementById("csufAiStyles1");

            if (failedStyle && failedStyle.parentNode) {
                failedStyle.parentNode.removeChild(failedStyle);
            }

            document.body.style.overflow = originalBodyOverflow;
            document.documentElement.style.overflow =
                originalHtmlOverflow;

            return;
        }

        function setStatus(message, type) {

            if (!statusElement) {
                return;
            }

            statusElement.textContent = message || "";
            statusElement.dataset.state = type || "loading";
            statusElement.hidden = !message;
        }


        function clearStatus() {

            if (!statusElement) {
                return;
            }

            statusElement.textContent = "";
            statusElement.hidden = true;
            statusElement.removeAttribute("data-state");
        }

        function setButtonBusy(button, busy, busyText) {

            if (!button) {
                return;
            }

            var title = button.querySelector(
                ".csuf-ai-option-title-1"
            );

            if (busy) {

                if (title && !button.dataset.originalText) {
                    button.dataset.originalText =
                        title.textContent;
                }

                if (title) {
                    title.textContent = busyText || "Please wait...";
                }

                button.setAttribute("aria-disabled", "true");
                button.setAttribute("aria-busy", "true");
                button.style.pointerEvents = "none";
                button.style.opacity = "0.65";

            } else {

                if (title && button.dataset.originalText) {
                    title.textContent = button.dataset.originalText;
                }

                delete button.dataset.originalText;

                button.removeAttribute("aria-disabled");
                button.removeAttribute("aria-busy");

                button.style.pointerEvents = "";
                button.style.opacity = "";
            }
        }


        function showAIFormError(message) {

            isOpeningAIForm = false;

            setButtonBusy(aiFormButton, false);

            setStatus(
                message ||
                "We couldn't open the AI Form. Please try again.",
                "error"
            );
        }

        function extractAIFormBaseURL(response) {

            var parsed = response;

            if (typeof parsed === "string") {
                try {
                    parsed = JSON.parse(parsed);
                } catch (e) {
                    throw new Error("Invalid URL response.");
                }
            }

            if (Array.isArray(parsed)) {

                if (parsed.length === 0) {
                    throw new Error("Empty URL response.");
                }

                parsed = parsed[0];
            }

            var url = "";

            if (typeof parsed === "string") {

                url = parsed;

            } else if (parsed && typeof parsed === "object") {

                url =
                    parsed.URL ||
                    parsed.url ||
                    parsed.baseURL ||
                    parsed.baseUrl ||
                    parsed.formURL ||
                    parsed.formUrl ||
                    "";
            }

            url = String(url || "").trim();

            if (!url) {
                throw new Error("Missing URL property.");
            }

            var parsedURL;

            try {
                parsedURL = new URL(url);
            } catch (e) {
                throw new Error("Malformed URL.");
            }

            if (parsedURL.protocol !== "https:") {
                throw new Error("The URL must use HTTPS.");
            }

            return parsedURL.href.replace(/\/+$/, "");
        }

        function finishBaseURLRequest(error, baseURL) {

            isBaseURLLoading = false;

            var callbacks = baseURLCallbacks.slice();
            baseURLCallbacks = [];

            callbacks.forEach(function(callback) {
                try {
                    callback(error || null, baseURL || "");
                } catch (e) {
                    console.error(
                        "[CSUF AI Form] URL callback failed."
                    );
                }
            });
        }


        function getAIFormBaseURL(callback) {

            if (aiFormBaseURL) {
                callback(null, aiFormBaseURL);
                return;
            }

            baseURLCallbacks.push(callback);

            if (isBaseURLLoading) {
                return;
            }

            if (!window.jQuery) {

                finishBaseURLRequest(
                    "The form service is temporarily unavailable."
                );

                return;
            }

            isBaseURLLoading = true;

            window.jQuery.ajax({

                type: "GET",
                url: AI_FORM_URL_SERVLET,
                cache: false,

                data: {
                    action: "AI_SMART_FORMS_INDIVIDUAL_FORMS_URL"
                },

                dataType: "text",
                timeout: 15000,

                success: function(response) {

                    try {

                        var baseURL =
                            extractAIFormBaseURL(response);

                        aiFormBaseURL = baseURL;

                        finishBaseURLRequest(null, baseURL);

                    } catch (e) {

                        console.error(
                            "[CSUF AI Form] URL response validation failed."
                        );

                        finishBaseURLRequest(
                            "The AI Form is temporarily unavailable."
                        );
                    }
                },

                error: function(xhr, status) {

                    console.error(
                        "[CSUF AI Form] URL service request failed:",
                        status
                    );

                    finishBaseURLRequest(
                        "We couldn't connect to the AI Form service. Please try again."
                    );
                }
            });
        }

        function extractAIFormToken(response) {

            var parsed = response;

            if (typeof parsed === "string") {

                try {
                    parsed = JSON.parse(parsed);
                } catch (e) {
                    parsed = response;
                }
            }

            if (Array.isArray(parsed)) {
                parsed = parsed.length ? parsed[0] : null;
            }

            var token = "";

            if (typeof parsed === "string") {

                token = parsed;

            } else if (parsed && typeof parsed === "object") {

                token =
                    parsed.token ||
                    parsed.Token ||
                    parsed.sid ||
                    parsed.SID ||
                    "";

                if (!token && parsed.data) {

                    if (typeof parsed.data === "string") {

                        token = parsed.data;

                    } else if (typeof parsed.data === "object") {

                        token =
                            parsed.data.token ||
                            parsed.data.Token ||
                            parsed.data.sid ||
                            parsed.data.SID ||
                            "";
                    }
                }
            }

            token = String(token || "").trim();

            if (!token || token === "[object Object]") {
                throw new Error("Invalid token response.");
            }

            return token;
        }

        function getAIFormToken(callback) {

            if (!window.jQuery) {

                callback(
                    "The form service is temporarily unavailable."
                );

                return;
            }

            window.jQuery.ajax({

                type: "GET",
                url: AI_FORM_TOKEN_SERVLET,
                cache: false,
                dataType: "text",
                timeout: 15000,

                xhrFields: {
                    withCredentials: true
                },

                success: function(response) {

                    try {

                        var token =
                            extractAIFormToken(response);

                        callback(null, token);

                    } catch (e) {

                        console.error(
                            "[CSUF AI Form] Token response validation failed."
                        );

                        callback(
                            "We couldn't establish your AI Form session. Please try again."
                        );
                    }
                },

                error: function(xhr, status) {

                    console.error(
                        "[CSUF AI Form] Token request failed:",
                        status
                    );

                    callback(
                        "We couldn't establish your AI Form session. Please try again."
                    );
                }
            });
        }

        function buildAIFormURL(baseURL, token) {

            var destination;

            try {
                destination = new URL(baseURL);
            } catch (e) {
                throw new Error("Invalid destination.");
            }

            if (
                destination.protocol !== "https:"
            ) {
                throw new Error("Destination validation failed.");
            }

            if (!token || typeof token !== "string") {
                throw new Error("Invalid session token.");
            }

            destination.pathname =
                destination.pathname.replace(/\/+$/, "") +
                "/" +
                encodeURIComponent(AI_FORM_ID);

            destination.searchParams.set("sid", token);

            return destination.href;
        }

        function handleAIFormClick(event) {
            event.preventDefault();
            if (isOpeningAIForm || isPopupClosing) {
                return;
            }
            isOpeningAIForm = true;
            clearStatus();
            /*setButtonBusy(
                aiFormButton,
                true,
                "Connecting..."
            );*/

            /*   setStatus(
                   "Preparing your secure AI Form session...",
                   "loading"
               );*/

            getAIFormBaseURL(function(urlError, baseURL) {
                if (urlError || !baseURL) {
                    showAIFormError(
                        "We couldn't retrieve the AI Form address. Please try again."
                    );
                    return;
                }

                if (isPopupClosing) {
                    isOpeningAIForm = false;
                    return;
                }

                /*  setStatus(
                      "Establishing your secure session...",
                      "loading"
                  );*/

                getAIFormToken(function(tokenError, token) {

                    if (tokenError || !token) {

                        showAIFormError(
                            tokenError ||
                            "We couldn't establish your AI Form session. Please try again."
                        );

                        return;
                    }

                    if (isPopupClosing) {
                        isOpeningAIForm = false;
                        return;
                    }
                    var destinationURL;
                    try {
                        destinationURL = buildAIFormURL(
                            baseURL,
                            token
                        );
                    } catch (e) {
                        console.error(
                            "[CSUF AI Form] Destination validation failed."
                        );
                        showAIFormError(
                            "The AI Form destination could not be validated. Please try again."
                        );
                        return;
                    }

                    isPopupClosing = true;

                    if (popup && popup.parentNode) {
                        popup.parentNode.removeChild(popup);
                    }

                    var popupStyles = document.getElementById("csufAiStyles1");

                    if (popupStyles && popupStyles.parentNode) {
                        popupStyles.parentNode.removeChild(popupStyles);
                    }

                    document.body.style.overflow = originalBodyOverflow;

                    document.documentElement.style.overflow =
                        originalHtmlOverflow;

                    console.log(
                        "[CSUF AI Form] Opening AI Form in the current tab."
                    );

                    window.location.assign(destinationURL);
                });
            });
        }

        function closePopup() {
            if (isPopupClosing || !popup || !popup.parentNode) {
                return;
            }
            isPopupClosing = true;
            popup.style.animation =
                "csufOverlayIn1 .22s ease reverse forwards";
            card.style.animation =
                "csufCardIn1 .22s ease reverse forwards";
            setTimeout(function() {
                if (popup && popup.parentNode) {
                    popup.parentNode.removeChild(popup);
                }
                var style =
                    document.getElementById("csufAiStyles1");
                if (style && style.parentNode) {
                    style.parentNode.removeChild(style);
                }
                document.body.style.overflow =
                    originalBodyOverflow;
                document.documentElement.style.overflow =
                    originalHtmlOverflow;
                document.removeEventListener(
                    "keydown",
                    escapeHandler
                );

                if (
                    previousFocus &&
                    typeof previousFocus.focus === "function"
                ) {
                    try {
                        previousFocus.focus();
                    } catch (e) {}
                }
            }, 220);
        }

        closeButton.addEventListener("click", function() {
            closePopup();
        });

        existingButton.addEventListener("click", function() {
            closePopup();
        });

        aiFormButton.addEventListener(
            "click",
            handleAIFormClick
        );

        popup.addEventListener("click", function(event) {
            if (event.target === popup) {
                closePopup();
            }
        });

        function escapeHandler(event) {
            if (event.key === "Escape") {
                closePopup();
            }
        }

        document.addEventListener(
            "keydown",
            escapeHandler
        );

        getAIFormBaseURL(function(urlError, baseURL) {
            if (urlError || !baseURL) {
                return;
            }
        });

    })();
}
        }
	}
}
/**
 * @function std_682_overtime_distributed_std_682_overtime_distributed.generated_StudentInformationPanel_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
std_682_overtime_distributed_std_682_overtime_distributed.generated_StudentInformationPanel_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.enabled = false
        }
	}
}
/**
 * @function std_682_overtime_distributed_std_682_overtime_distributed.generated_chrsId_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
std_682_overtime_distributed_std_682_overtime_distributed.generated_chrsId_init0 = function (scope) {
    with(this) {
        with(scope) {
            if (StageIndicator.value === null && this.value === null) {

  this.mandatory=true;

}
        }
	}
}
/**
 * @function std_682_overtime_distributed_std_682_overtime_distributed.generated_chrsId_init1
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
std_682_overtime_distributed_std_682_overtime_distributed.generated_chrsId_init1 = function (scope) {
    with(this) {
        with(scope) {
            if (StageIndicator.value !== null) {
  this.enabled = false;
}
        }
	}
}
/**
 * @function std_682_overtime_distributed_std_682_overtime_distributed.generated_chrsId_valueCommit0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
std_682_overtime_distributed_std_682_overtime_distributed.generated_chrsId_valueCommit0 = function (scope) {
    with(this) {
        with(scope) {
            

if(StageIndicator.value === null){		 
	var gifModal = document.getElementById('gifModal');
    gifModal.style.display = "block";

	var userValue = this.value; 
  	var userId = hidden_userID.value; 
  	//console.log("userId= " + hidden_userID.value); 
  	workflow_initiator.value = userId;
  	hidden_employeeEmail.value = userId +"@FULLERTON.EDU"; 
  	//hidden_employeeEmail.value = "yjayaram@fullerton.edu";
 
  	if(hidden_chrsId.value !==  this.value){

        $.ajax({

            type: 'GET', 
            url: '/bin/chrsIDUpdateServlet',   
            data: { action: "STD_682_OVERTIME_EMPL_LOOKUP",
                    chrsId: userValue,
                    userId: userId
            },
			dataType: 'json',

			success: function(myresponse) {

				var modal = document.getElementById('myModal');
				var span = document.getElementsByClassName("close")[0];
				var gifModal = document.getElementById('gifModal');
				
				if (myresponse.length === 1) {

				  empl_Id.value = myresponse[0].EMPLID;
				  hidden_cwid.value =  empl_Id.value;
                  hidden_chrsId.value = this.value;
				  employee_last_name.value = myresponse[0].Last_Name;
				  employee_first_name.value = myresponse[0].First_Name;
				  empl_rcd.value = myresponse[0].EMPL_RCD;                             
				  employee_middle_name.value = myresponse[0].Middle_Name;
				  position_number.value = myresponse[0].SCOPositionNum; 
				  cbid.value = myresponse[0].UNION_CD; 
				  organization_unit.value = myresponse[0].CSU_UNIT;                           
				  dept_ID.value = myresponse[0].DEPTID;
				  ful_division.value = myresponse[0].FUL_DIVISION;
				  csu_agency.value = myresponse[0].CSU_SCO_AGENCY;
				  field_value_1.value = "EMP_TK_PRI";
				  field_value_2.value = "EMP_AP_OFF";
                                   			  
				  getManager(empl_Id.value,dept_ID.value,cbid.value);
				  getPayrollTimekeeperData(dept_ID.value,ful_division.value,field_value_1.value);
                  //getTimekeeperData(dept_ID.value,ful_division.value,organization_unit.value,field_value_1.value);
				 /* getAuthApproverData(dept_ID.value,ful_division.value,organization_unit.value,field_value_2.value);*/
                  
                  gifModal.style.display = "none";

				} else if (myresponse.length > 1) {

					gifModal.style.display = "none";
					modal.style.display = "block";

					var col = [];

					col.push("First_Name");
					col.push("Last_Name");
					col.push("UNION_CD");
					col.push("CSU_UNIT");
					col.push("SCOPositionNum");                 

					var table = document.createElement("table");
					table.id = "tb";
					var tr = table.insertRow(-1);
					var headings = ["", "First_Name", "Last_Name", "CBID", "Unt", "SCO_Position_Number"];
                    
					for (var j = 0; j < headings.length; j++) {
						var th = document.createElement("th");
						th.innerHTML = headings[j];
						tr.appendChild(th);
					}
					for (var k = 0; k < myresponse.length; k++) {
						tr = table.insertRow(-1);
						// tr.appendChild('<td><input type = "radio"  class = "rb" name="group" value = ""> </td>');
						var button = document.createElement("input");
						button.type = "radio";
						button.setAttribute("class", "rb");
						button.id = "rbtn";
						button.name = "group";
						button.value = "";


						var tabCell1 = tr.insertCell(-1);
						tabCell1.appendChild(button);
						for (var l = 0; l < col.length; l++) {
							var tabCell = tr.insertCell(-1);
							tabCell.innerHTML = myresponse[k][col[l]];
						}
					}

					var divContainer = document.getElementById("showData");
					divContainer.innerHTML = "";
					divContainer.appendChild(table);

					var footerModal = document.getElementById("modal_footer");
					var okButton = document.createElement("input");
					okButton.type = "button";
					okButton.setAttribute("class", "okBtn");
					//okButton.id = "okBtn";
					okButton.value = "Ok";
					okButton.onclick = function(event) {

					var n;
					var rButtonStatus;
					var rButtons = document.getElementsByClassName("rb");
					for (n = 0; n < rButtons.length; n++) {
						if (rButtons[n].checked === false) {
							rButtonStatus = false;
						} else {
                       
                                  empl_Id.value =  myresponse[n].EMPLID;
								  hidden_cwid.value =  empl_Id.value;
                                  hidden_chrsId.value = this.value;
                          		  //empl_Id.value = hidden_cwid.value;                         		  
								 
                          		  employee_last_name.value = myresponse[n].Last_Name;
								  employee_first_name.value = myresponse[n].First_Name;
								  empl_rcd.value = myresponse[n].EMPL_RCD;                             
								  employee_middle_name.value = myresponse[n].Middle_Name;
								  position_number.value = myresponse[n].SCOPositionNum; 
								  cbid.value = myresponse[n].UNION_CD; 
								  organization_unit.value = myresponse[n].CSU_UNIT;                           
								  dept_ID.value = myresponse[n].DEPTID;
								  ful_division.value = myresponse[n].FUL_DIVISION;
								  csu_agency.value = myresponse[n].CSU_SCO_AGENCY;
								  field_value_1.value = "EMP_TK_PRI";
								  field_value_2.value = "EMP_AP_OFF";
								  
								  getManager(empl_Id.value,dept_ID.value,cbid.value);
								  getPayrollTimekeeperData(dept_ID.value,ful_division.value,field_value_1.value);
                                  //getTimekeeperData(dept_ID.value,ful_division.value,organization_unit.value,field_value_1.value);
								  /*getAuthApproverData(dept_ID.value,ful_division.value,organization_unit.value,field_value_2.value);*/
							
								  rButtonStatus = true;
								  modal.style.display = "none";
						  
								  break;
						}
					}
					if (rButtonStatus === false) {
						showErrorModal("Alert!", "Please select the department");
						modal.style.display = "block";
					}
				};
					var footerModal = document.getElementById("modal_footer");

					footerModal.appendChild(okButton);

				} else {
				  modal.style.display = "none";
				  gifModal.style.display = "none";
				  showErrorModal("Alert!", "No matching records found");
				  //empl_Id.value = "";
				  //hidden_cwid.value =  "";
				  employee_last_name.value = "";
				  employee_first_name.value = "";
				  empl_rcd.value = "";                       
				  employee_middle_name.value = "";
				  position_number.value = "";
				  cbid.value = "";
				  organization_unit.value = "";                        
				  dept_ID.value = "";
				  ful_division.value = "";
				  csu_agency.value = "";
			}
			////////////////////////////////////////////
			span.onclick = function() {

				modal.style.display = "none";
			};

			}
		});
	}else{
      	gifModal.style.display = "none";
    }
		
}
function getManager(empId,deptId,union_cd){

		manager_userID.value = "";
        manager_email.value = "";
        manager_name.value = "";
		
        $.ajax({
            /*type: 'GET',
            url: "/bin/getHourlyINTManagerUpdatedDetails",
            data: {
                empId: empId,
              	union_cd : union_cd,
                deptId: deptId,
                action: "MANAGER_DETAILS_EMPLID"
            },*/
            url: window.location.origin + "/bin/fullertonProxy",
            type: 'GET',
            data: {
                path: "getHourlyINTManagerUpdatedDetails",
                empId: empId,
              	union_cd : union_cd,
                deptId: deptId,
                action: "MANAGER_DETAILS_EMPLID"
            },
            dataType: 'json',
            success: function(myresponse) {
                
                if (myresponse.length === 1) {                                  
                   manager_userID.value = myresponse[0].MANAGER_USERID;
        		   manager_email.value = myresponse[0].MANAGER_EMAIL_ID;   
        		   //manager_email.value = "yjayaram@fullerton.edu";
        		   manager_name.value = myresponse[0].SupervisorName;				   
                } else{
                  manager_userID.value = "admin";
        		   manager_email.value = "nvadlakunta@fullerton.edu";   
        		   manager_name.value = "Administrator";
                }
                
            }
        });
    
}

function getPayrollTimekeeperData(deptId,division,fieldVal){

		time_keeper_name.value = "";
        time_keeper_email.value = "";
        time_keeper_userID.value = "";
        $.ajax({
            /*type: 'GET',
            url: "/bin/getPayrollTimekeeperDetails",
            data: {
                deptId: deptId,
              	division : division,
				fieldVal:fieldVal
            },*/
            url: window.location.origin + "/bin/fullertonProxy",
            type: 'GET',
            data: {
                path: "getPayrollTimekeeperDetails",
                deptId: deptId,
              	division : division,
				fieldVal:fieldVal
            },
            dataType: 'json',
            success: function(myresponse) {
                if (myresponse.length === 1) {                  
                    time_keeper_name.value = myresponse[0].NAME;
                   time_keeper_email.value = myresponse[0].EMAILID;  
                  // time_keeper_email.value = "yjayaram@fullerton.edu";
                    time_keeper_userID.value = myresponse[0].USERID;
                } 
                
            }
        });
   
}

function getTimekeeperData(deptId,division,agencyUnit,fieldVal){

		time_keeper_name.value = "";
        time_keeper_email.value = "";
        time_keeper_userID.value = "";
        $.ajax({
            type: 'GET',
            url: "/bin/getTimekeeperData",
            data: {
                deptId: deptId,
              	division : division,
                agencyUnit: agencyUnit,
				fieldVal:fieldVal
            },
            dataType: 'json',
            success: function(myresponse) {
                if (myresponse.length === 1) {                  
                    time_keeper_name.value = myresponse[0].NAME;
                   time_keeper_email.value = myresponse[0].EMAILID;  
                  // time_keeper_email.value = "yjayaram@fullerton.edu";
                    time_keeper_userID.value = myresponse[0].USERID;
                } 
                
            }
        });
   
}
/*
function getAuthApproverData(deptId,division,agencyUnit,fieldVal){

		approver_userID.value = "";
        approver_email.value = "";
        approver_name.value = "";
		
        $.ajax({
            type: 'GET',
            url: "/bin/getTimekeeperData",
            data: {
                deptId: deptId,
              	division : division,
                agencyUnit: agencyUnit,
				fieldVal:fieldVal
            },
            dataType: 'json',
            success: function(myresponse) {
                if (myresponse.length === 1) {                  
                    approver_name.value = myresponse[0].NAME;
                    approver_email.value = myresponse[0].EMAILID;
                    approver_userID.value = myresponse[0].USERID;
                } 
                
            }
        });    
}*/
        }
	}
}
/**
 * @function std_682_overtime_distributed_std_682_overtime_distributed.generated_empl_Id_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
std_682_overtime_distributed_std_682_overtime_distributed.generated_empl_Id_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.enabled = false;
        }
	}
}
/**
 * @function std_682_overtime_distributed_std_682_overtime_distributed.generated_empl_Id_valueCommit0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
std_682_overtime_distributed_std_682_overtime_distributed.generated_empl_Id_valueCommit0 = function (scope) {
    with(this) {
        with(scope) {
            
if(StageIndicator.value === null){		 
	var gifModal = document.getElementById('gifModal');
    gifModal.style.display = "block";

	var userValue = empl_Id.value;
  	var userId = hidden_userID.value; 
  	//console.log("userId= " + hidden_userID.value); 
  	workflow_initiator.value = userId;
  	hidden_employeeEmail.value = userId +"@FULLERTON.EDU"; 
  debugger;
  	if(hidden_cwid.value !==  empl_Id.value){

        $.ajax({

            /*type: 'GET', 
            url: '/bin/getSTD682OvertimeDistributedDetailsWithEmployeeLookUp', 
            data: {
                    Cwid: userValue,
                    userId: userId
            },*/
            url: window.location.origin + "/bin/fullertonProxy",
            type: 'GET',
            data: {
                    path: "getSTD682OvertimeDistributedDetailsWithEmployeeLookUp",
                    Cwid: userValue,
                    userId: userId
            },
			dataType: 'json',

			success: function(myresponse) {

				var modal = document.getElementById('myModal');
				var span = document.getElementsByClassName("close")[0];
				var gifModal = document.getElementById('gifModal');
				
				if (myresponse.length === 1) {

				 // empl_Id.value = myresponse[0].EMPLID;
				  hidden_cwid.value =  empl_Id.value;
				  employee_last_name.value = myresponse[0].Last_Name;
				  employee_first_name.value = myresponse[0].First_Name;
				  empl_rcd.value = myresponse[0].EMPL_RCD;                             
				  employee_middle_name.value = myresponse[0].Middle_Name;
				  position_number.value = myresponse[0].SCOPositionNum; 
				  cbid.value = myresponse[0].UNION_CD; 
				  organization_unit.value = myresponse[0].CSU_UNIT;                           
				  dept_ID.value = myresponse[0].DEPTID;
				  ful_division.value = myresponse[0].FUL_DIVISION;
				  csu_agency.value = myresponse[0].CSU_SCO_AGENCY;
				  field_value_1.value = "EMP_TK_PRI";
				  field_value_2.value = "EMP_AP_OFF";
                                   			  
				  getManager(empl_Id.value,dept_ID.value,cbid.value);
				  getTimekeeperData(dept_ID.value,ful_division.value,organization_unit.value,field_value_1.value);
				 /* getAuthApproverData(dept_ID.value,ful_division.value,organization_unit.value,field_value_2.value);*/
                  
                  gifModal.style.display = "none";

				} else if (myresponse.length > 1) {

					gifModal.style.display = "none";
					modal.style.display = "block";

					var col = [];

					col.push("First_Name");
					col.push("Last_Name");
					col.push("UNION_CD");
					col.push("CSU_UNIT");
					col.push("SCOPositionNum");                 

					var table = document.createElement("table");
					table.id = "tb";
					var tr = table.insertRow(-1);
					var headings = ["", "First_Name", "Last_Name", "CBID", "Unt", "SCO_Position_Number"];
                    
					for (var j = 0; j < headings.length; j++) {
						var th = document.createElement("th");
						th.innerHTML = headings[j];
						tr.appendChild(th);
					}
					for (var k = 0; k < myresponse.length; k++) {
						tr = table.insertRow(-1);
						// tr.appendChild('<td><input type = "radio"  class = "rb" name="group" value = ""> </td>');
						var button = document.createElement("input");
						button.type = "radio";
						button.setAttribute("class", "rb");
						button.id = "rbtn";
						button.name = "group";
						button.value = "";


						var tabCell1 = tr.insertCell(-1);
						tabCell1.appendChild(button);
						for (var l = 0; l < col.length; l++) {
							var tabCell = tr.insertCell(-1);
							tabCell.innerHTML = myresponse[k][col[l]];
						}
					}

					var divContainer = document.getElementById("showData");
					divContainer.innerHTML = "";
					divContainer.appendChild(table);

					var footerModal = document.getElementById("modal_footer");
					var okButton = document.createElement("input");
					okButton.type = "button";
					okButton.setAttribute("class", "okBtn");
					//okButton.id = "okBtn";
					okButton.value = "Ok";
					okButton.onclick = function(event) {

					var n;
					var rButtonStatus;
					var rButtons = document.getElementsByClassName("rb");
					for (n = 0; n < rButtons.length; n++) {
						if (rButtons[n].checked === false) {
							rButtonStatus = false;
						} else {
                        debugger;
								  hidden_cwid.value =  empl_Id.value;
                          		  //empl_Id.value = hidden_cwid.value;                         		  
								 // empl_Id.value =  myresponse[0].EMPLID;
                          		  employee_last_name.value = myresponse[n].Last_Name;
								  employee_first_name.value = myresponse[n].First_Name;
								  empl_rcd.value = myresponse[n].EMPL_RCD;                             
								  employee_middle_name.value = myresponse[n].Middle_Name;
								  position_number.value = myresponse[n].SCOPositionNum; 
								  cbid.value = myresponse[n].UNION_CD; 
								  organization_unit.value = myresponse[n].CSU_UNIT;                           
								  dept_ID.value = myresponse[n].DEPTID;
								  ful_division.value = myresponse[n].FUL_DIVISION;
								  csu_agency.value = myresponse[n].CSU_SCO_AGENCY;
								  field_value_1.value = "EMP_TK_PRI";
								  field_value_2.value = "EMP_AP_OFF";
								  
								  getManager(empl_Id.value,dept_ID.value,cbid.value);
								  getTimekeeperData(dept_ID.value,ful_division.value,organization_unit.value,field_value_1.value);
								  /*getAuthApproverData(dept_ID.value,ful_division.value,organization_unit.value,field_value_2.value);*/
							
								  rButtonStatus = true;
								  modal.style.display = "none";
						  
								  break;
						}
					}
					if (rButtonStatus === false) {
						showErrorModal("Alert!", "Please select the department");
						modal.style.display = "block";
					}
				};
					var footerModal = document.getElementById("modal_footer");

					footerModal.appendChild(okButton);

				} else {
				  modal.style.display = "none";
				  gifModal.style.display = "none";
				  showErrorModal("Alert!", "No matching records found");
				  //empl_Id.value = "";
				  //hidden_cwid.value =  "";
				  employee_last_name.value = "";
				  employee_first_name.value = "";
				  empl_rcd.value = "";                       
				  employee_middle_name.value = "";
				  position_number.value = "";
				  cbid.value = "";
				  organization_unit.value = "";                        
				  dept_ID.value = "";
				  ful_division.value = "";
				  csu_agency.value = "";
			}
			////////////////////////////////////////////
			span.onclick = function() {

				modal.style.display = "none";
			};

			}
		});
	}else{
      	gifModal.style.display = "none";
    }
		
}
function getManager(empId,deptId,union_cd){

		manager_userID.value = "";
        manager_email.value = "";
        manager_name.value = "";
		
        $.ajax({
            type: 'GET',
            url: "/bin/getHourlyINTManager",
            data: {
                empId: empId,
              	union_cd : union_cd,
                deptId: deptId
            },
            dataType: 'json',
            success: function(myresponse) {
                
                if (myresponse.length === 1) {                                  
                   manager_userID.value = myresponse[0].MANAGER_USERID;
        		   manager_email.value = myresponse[0].MANAGER_EMAIL_ID;
        		   manager_name.value = myresponse[0].SupervisorName;				   
                } 
                
            }
        });
    
}

function getTimekeeperData(deptId,division,agencyUnit,fieldVal){

		time_keeper_name.value = "";
        time_keeper_email.value = "";
        time_keeper_userID.value = "";
        $.ajax({
            type: 'GET',
            url: "/bin/getTimekeeperData",
            data: {
                deptId: deptId,
              	division : division,
                agencyUnit: agencyUnit,
				fieldVal:fieldVal
            },
            dataType: 'json',
            success: function(myresponse) {
                if (myresponse.length === 1) {                  
                    time_keeper_name.value = myresponse[0].NAME;
                    time_keeper_email.value = myresponse[0].EMAILID;
                    time_keeper_userID.value = myresponse[0].USERID;
                } 
                
            }
        });
   
}
/*
function getAuthApproverData(deptId,division,agencyUnit,fieldVal){

		approver_userID.value = "";
        approver_email.value = "";
        approver_name.value = "";
		
        $.ajax({
            type: 'GET',
            url: "/bin/getTimekeeperData",
            data: {
                deptId: deptId,
              	division : division,
                agencyUnit: agencyUnit,
				fieldVal:fieldVal
            },
            dataType: 'json',
            success: function(myresponse) {
                if (myresponse.length === 1) {                  
                    approver_name.value = myresponse[0].NAME;
                    approver_email.value = myresponse[0].EMAILID;
                    approver_userID.value = myresponse[0].USERID;
                } 
                
            }
        });    
}*/
        }
	}
}
/**
 * @function std_682_overtime_distributed_std_682_overtime_distributed.generated_employee_last_name_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
std_682_overtime_distributed_std_682_overtime_distributed.generated_employee_last_name_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.enabled = false;
        }
	}
}
/**
 * @function std_682_overtime_distributed_std_682_overtime_distributed.generated_employee_first_name_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
std_682_overtime_distributed_std_682_overtime_distributed.generated_employee_first_name_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.enabled = false;
        }
	}
}
/**
 * @function std_682_overtime_distributed_std_682_overtime_distributed.generated_ApprovingOfficialSignatureCHK_valueCommit0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
std_682_overtime_distributed_std_682_overtime_distributed.generated_ApprovingOfficialSignatureCHK_valueCommit0 = function (scope) {
    with(this) {
        with(scope) {
            if(this.value == 1){
//RecordsSignature.value = LogUser.value;
approving_official_signature.enabled = false;

        if (approving_official_date.value === null) {
          /*  var dateString = new Date().toLocaleString("en-US", {
                timeZone: (Intl.DateTimeFormat().resolvedOptions().timeZone)
            }).replace(/[^ -~]/g, ' ');
            var dateObject = new Date(dateString);
            var curyear = dateObject.getFullYear();
            var curyearMonth = dateObject.getMonth() + 1;
            var curyearDay = dateObject.getDate();
            var d = (curyear + "-" + curyearMonth + "-" + curyearDay);*/
            approving_official_date.value = getDateforAdaptiveForm();
            approving_official_signature.enabled = false;
        } else {
            approving_official_date.enabled = false;
            approving_official_signature.enabled = false;
        }
}else {
  	approving_official_signature.value = null;
  	approving_official_date.value = null;
}
        }
	}
}
/**
 * @function std_682_overtime_distributed_std_682_overtime_distributed.generated_ApprovingOfficialSignatureCHK_valueCommit1
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
std_682_overtime_distributed_std_682_overtime_distributed.generated_ApprovingOfficialSignatureCHK_valueCommit1 = function (scope) {
    with(this) {
        with(scope) {
            if(StageIndicator.value == "ToApprovingOfficial"){
  	if(this.value == "1"){
  
        var fullNameForSignature;

         $.ajax({

              type: 'GET', 

              url:"/bin/getLoggedUserDetails",

              dataType: 'json',

              success: function(myresponse){

                  approving_official_signature.value = myresponse.userName;
              }
          });    
	}
}
        }
	}
}
/**
 * @function std_682_overtime_distributed_std_682_overtime_distributed.generated_approving_official_signature_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
std_682_overtime_distributed_std_682_overtime_distributed.generated_approving_official_signature_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.enabled=false;
        }
	}
}
/**
 * @function std_682_overtime_distributed_std_682_overtime_distributed.generated_ManagerSignatureCHK_valueCommit0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
std_682_overtime_distributed_std_682_overtime_distributed.generated_ManagerSignatureCHK_valueCommit0 = function (scope) {
    with(this) {
        with(scope) {
            if(this.value == 1){
//RecordsSignature.value = LogUser.value;
manager_signature.enabled = false;

        if (manager_date.value === null) {
          /*  var dateString = new Date().toLocaleString("en-US", {
                timeZone: (Intl.DateTimeFormat().resolvedOptions().timeZone)
            }).replace(/[^ -~]/g, ' ');
            var dateObject = new Date(dateString);
            var curyear = dateObject.getFullYear();
            var curyearMonth = dateObject.getMonth() + 1;
            var curyearDay = dateObject.getDate();
            var d = (curyear + "-" + curyearMonth + "-" + curyearDay);*/
            manager_date.value = getDateforAdaptiveForm();
            manager_signature.enabled = false;
        } else {
            manager_date.enabled = false;
            manager_signature.enabled = false;
        }
}else {
  	manager_signature.value = null;
  	manager_date.value = null;
}
        }
	}
}
/**
 * @function std_682_overtime_distributed_std_682_overtime_distributed.generated_ManagerSignatureCHK_valueCommit1
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
std_682_overtime_distributed_std_682_overtime_distributed.generated_ManagerSignatureCHK_valueCommit1 = function (scope) {
    with(this) {
        with(scope) {
            if(StageIndicator.value == "ToManager"){
  	if(this.value == "1"){
  
        var fullNameForSignature;

         $.ajax({

              type: 'GET', 

              url:"/bin/getLoggedUserDetails",

              dataType: 'json',

              success: function(myresponse){

                  manager_signature.value = myresponse.userName;
              }
          });    
	}
}
        }
	}
}
/**
 * @function std_682_overtime_distributed_std_682_overtime_distributed.generated_manager_approval_valueCommit0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
std_682_overtime_distributed_std_682_overtime_distributed.generated_manager_approval_valueCommit0 = function (scope) {
    with(this) {
        with(scope) {
            if(this.value == "1"){
  	HiddenApprovalStatus.value = "Yes"; 
}
else{
  	HiddenApprovalStatus.value = "No";
}
        }
	}
}
/**
 * @function std_682_overtime_distributed_std_682_overtime_distributed.generated_manager_signature_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
std_682_overtime_distributed_std_682_overtime_distributed.generated_manager_signature_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.enabled=false;
        }
	}
}
/**
 * @function std_682_overtime_distributed_std_682_overtime_distributed.generated_manager_date_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
std_682_overtime_distributed_std_682_overtime_distributed.generated_manager_date_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.enabled = false;
        }
	}
}
/**
 * @function std_682_overtime_distributed_std_682_overtime_distributed.generated_InternationalOfficeSignatureCHK_valueCommit0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
std_682_overtime_distributed_std_682_overtime_distributed.generated_InternationalOfficeSignatureCHK_valueCommit0 = function (scope) {
    with(this) {
        with(scope) {
            if(this.value == 1){
//RecordsSignature.value = LogUser.value;
time_keeper_signature.enabled = false;

        if (time_keeper_date.value === null) {
          /*  var dateString = new Date().toLocaleString("en-US", {
                timeZone: (Intl.DateTimeFormat().resolvedOptions().timeZone)
            }).replace(/[^ -~]/g, ' ');
            var dateObject = new Date(dateString);
            var curyear = dateObject.getFullYear();
            var curyearMonth = dateObject.getMonth() + 1;
            var curyearDay = dateObject.getDate();
            var d = (curyear + "-" + curyearMonth + "-" + curyearDay);*/
            time_keeper_date.value = getDateforAdaptiveForm();
            time_keeper_signature.enabled = false;
        } else {
            time_keeper_date.enabled = false;
            time_keeper_signature.enabled = false;
        }
}else {
  	time_keeper_signature.value = null;
  	time_keeper_date.value = null;
}
        }
	}
}
/**
 * @function std_682_overtime_distributed_std_682_overtime_distributed.generated_InternationalOfficeSignatureCHK_valueCommit1
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
std_682_overtime_distributed_std_682_overtime_distributed.generated_InternationalOfficeSignatureCHK_valueCommit1 = function (scope) {
    with(this) {
        with(scope) {
            if(StageIndicator.value == "ToTimeKeeper"){
  	if(this.value == "1"){
  
        var fullNameForSignature;

         $.ajax({

              type: 'GET', 

              url:"/bin/getLoggedUserDetails",

              dataType: 'json',

              success: function(myresponse){

                  time_keeper_signature.value = myresponse.userName;
              }
          });    
	}
}
        }
	}
}
/**
 * @function std_682_overtime_distributed_std_682_overtime_distributed.generated_time_keeper_signature_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
std_682_overtime_distributed_std_682_overtime_distributed.generated_time_keeper_signature_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.enabled=false;
        }
	}
}
/**
 * @function std_682_overtime_distributed_std_682_overtime_distributed.generated_time_keeper_date_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
std_682_overtime_distributed_std_682_overtime_distributed.generated_time_keeper_date_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.enabled = false;
        }
	}
}
/**
 * @function std_682_overtime_distributed_std_682_overtime_distributed.generated_StudentSignatureCHK_valueCommit0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
std_682_overtime_distributed_std_682_overtime_distributed.generated_StudentSignatureCHK_valueCommit0 = function (scope) {
    with(this) {
        with(scope) {
            if(this.value == 1){
student_signature.value = employee_first_name.value + " "+employee_last_name.value;
student_signature.enabled = false;
        if (student_date.value === null) {
          /*  var dateString = new Date().toLocaleString("en-US", {
                timeZone: (Intl.DateTimeFormat().resolvedOptions().timeZone)
            }).replace(/[^ -~]/g, ' ');
            var dateObject = new Date(dateString);
            var curyear = dateObject.getFullYear();
            var curyearMonth = dateObject.getMonth() + 1;
            var curyearDay = dateObject.getDate();
            var d = (curyear + "-" + curyearMonth + "-" + curyearDay);*/
            student_date.value = getDateforAdaptiveForm();
            student_signature.enabled = false;
        } else {
            student_date.enabled = false;
            student_signature.enabled = false;
        }
}else{
          	student_date.value = null;
            student_signature.value = null;
        }
        }
	}
}
/**
 * @function std_682_overtime_distributed_std_682_overtime_distributed.generated_StudentSignatureCHK_valueCommit1
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
std_682_overtime_distributed_std_682_overtime_distributed.generated_StudentSignatureCHK_valueCommit1 = function (scope) {
    with(this) {
        with(scope) {
            	
if(StageIndicator.value === null){
  	if(this.value == "1"){
  
        var fullNameForSignature;

         $.ajax({

              type: 'GET', 

              url:"/bin/getLoggedUserDetails",

              dataType: 'json',

              success: function(myresponse){

                  student_signature.value = myresponse.userName;
              }
          });    
	}
}

        }
	}
}
/**
 * @function std_682_overtime_distributed_std_682_overtime_distributed.generated_student_signature_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
std_682_overtime_distributed_std_682_overtime_distributed.generated_student_signature_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.enabled=false;
        }
	}
}
/**
 * @function std_682_overtime_distributed_std_682_overtime_distributed.generated_student_date_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
std_682_overtime_distributed_std_682_overtime_distributed.generated_student_date_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.enabled = false;
        }
	}
}
/**
 * @function std_682_overtime_distributed_std_682_overtime_distributed.generated_HiddenFieldPanel_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
std_682_overtime_distributed_std_682_overtime_distributed.generated_HiddenFieldPanel_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.visible= false;
        }
	}
}
/**
 * @function std_682_overtime_distributed_std_682_overtime_distributed.generated_GeneratePDF_click0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
std_682_overtime_distributed_std_682_overtime_distributed.generated_GeneratePDF_click0 = function (scope) {
    with(this) {
        with(scope) {
             
if(employee_first_name.value === null || employee_last_name.value === null || empl_Id.value === null ){   
  	showErrorModal("Alert !", "Please fill all the required fields before generating a pdf"); 
}else if(pay_period_month.value === null || pay_period_year.value === null){
  	showErrorModal("Alert !", "Please month and year to generating a pdf"); 
  	guideBridge.setFocus("guide[0].guide1[0].guideRootPanel[0].STDOvertimeDistributedPanel[0].WorkingHoursInformationPanel[0].pay_period_month[0]");
}
else{
  	getPdf();
}



function getPdf() {
    console.log("in view pdf");
    window.guideBridge.getDataXML({
        success: function(result) {
            var jsonData = new FormData();
            jsonData.append('data', result.data.replace(/&amp;/g, 'and'));
            jsonData.append('formPath', '/content/forms/af/std-682-overtime-distributed/std-682-overtime-distributed');
            jsonData.append('fileName', employee_first_name.value + "_" + employee_last_name.value + "(" + empl_Id.value + ")" + "_" + Date.now());          
            console.log("jsonData: " + jsonData);
            var xhr = new XMLHttpRequest();
            xhr.open('POST', '/bin/getDoR', true);
            xhr.responseType = 'blob';	
            xhr.send(jsonData);	
            xhr.onload  = function () {
                if (this.status === 200) {
                    var filename = "";
                    var disposition = xhr.getResponseHeader('Content-Disposition');
                    if (disposition && disposition.indexOf('attachment') !== -1) {
                        var filenameRegex = /filename[^;=\n]*=((['"]).*?\2|[^;\n]*)/;
                        var matches = filenameRegex.exec(disposition);
                        if (matches !== null && matches[1]) filename = matches[1].replace(/['"]/g, '');
                    }
                    var type = xhr.getResponseHeader('Content-Type');

                    var blob;
                    if (typeof File === 'function') {
                        try {
                            blob = new File([this.response], filename, { type: type });
                        } catch (e) { /* Edge */ }
                    }
                    if (typeof blob === 'undefined') {
                        blob = new Blob([this.response], { type: type });
                    }

                    if (typeof window.navigator.msSaveBlob !== 'undefined') {
                        // IE workaround for "HTML7007: One or more blob URLs were revoked by closing the blob for which they were created. These URLs will no longer resolve as the data backing the URL has been freed."
                        window.navigator.msSaveBlob(blob, filename);
                    } else {
                        var URL = window.URL || window.webkitURL;
                        var downloadUrl = URL.createObjectURL(blob);

                        if (filename) {
                            // use HTML5 a[download] attribute to specify filename
                            var a = document.createElement("a");
                            // safari doesn't support this yet
                            if (typeof a.download === 'undefined') {
                                window.location = downloadUrl;
                            } else {
                                a.href = downloadUrl;
                                a.download = filename;
                                document.body.appendChild(a);								
                                a.click();
                            }
                        } else {
                            window.location = downloadUrl;
                        }
                        setTimeout(function () { URL.revokeObjectURL(downloadUrl); }, 100); // cleanup
                    }
                }
            };	      
        },
        error: function(guideResultObject) {
            console.log("got error");
        },
        guideState: null,
        boundData: true
    });
}

        }
	}
}
/**
 * @function std_682_overtime_distributed_std_682_overtime_distributed.generated_saveguidedraft1603342460406_click0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
std_682_overtime_distributed_std_682_overtime_distributed.generated_saveguidedraft1603342460406_click0 = function (scope) {
    with(this) {
        with(scope) {
            aftiaDescCWID.value = employee_first_name.value +", " + employee_last_name.value + " " + empl_Id.value;
	
formSavedStatus.value = "1";

handleDraftSave(this);


        }
	}
}
/**
 * @function std_682_overtime_distributed_std_682_overtime_distributed.generated_submit1589890835750_click0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
std_682_overtime_distributed_std_682_overtime_distributed.generated_submit1589890835750_click0 = function (scope) {
    with(this) {
        with(scope) {
            
aftiaDescCWID.value = employee_first_name.value +", " + employee_last_name.value + " " + chrsId.value;

EmailSubject.value = "Request for STD 682 Overtime Distributed - " + employee_first_name.value + " " + employee_last_name.value + " ("+chrsId.value + ")";



/*var testEmail = "nvadlakunta@fullerton.edu";
approver_email.value = testEmail;
time_keeper_email.value = testEmail;
manager_email.value = testEmail;
hidden_employeeEmail.value = testEmail;
RequestorEmail.value = testEmail;*/


if(pay_period_month.value === null || pay_period_year.value === null){
  	showErrorModal("Alert !", "Please enter month and year"); 
  	guideBridge.setFocus("guide[0].guide1[0].guideRootPanel[0].STDOvertimeDistributedPanel[0].WorkingHoursInformationPanel[0].pay_period_month[0]");
}
else if((date1.value === null) || (from1.value === null) || (to1.value === null) || (total_hours_authorized1.value === null) || (compensation_timeOff1.value === null) || (extra_hours_worked1.value === null)){
	guideBridge.setFocus("guide[0].guide1[0].guideRootPanel[0].STDOvertimeDistributedPanel[0].WorkingHoursInformationPanel[0].table1602245143688[0].Row1[0].date1[0]");
	showErrorModal("Alert !", "Please enter atleast one entry in the table");
}else{
	guideBridge.submit();
}
        }
	}
}
