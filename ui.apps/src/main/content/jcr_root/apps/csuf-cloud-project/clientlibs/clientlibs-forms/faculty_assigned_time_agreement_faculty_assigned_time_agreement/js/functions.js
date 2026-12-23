/**
 * @function faculty_assigned_time_agreement_faculty_assigned_time_agreement.generated_guideRootPanel_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
faculty_assigned_time_agreement_faculty_assigned_time_agreement.generated_guideRootPanel_init0 = function (scope) {
    with(this) {
        with(scope) {
            EvalFlag.value = "False";
if (StageIndicator.value === null) {
    AfterTheFactEvaluationPanel.visible = false;
    AftertheFactSignaturePanel.visible = false;
    InitiatorPanel.visible = false;
    FacultySignPanel.visible = true;
    ChairSignPanel.visible = false;
    AdditionalReviewerSignaturePanel.visible = false;
    DeanSignPanel.visible = false;
}

if (StageIndicator.value == "ToEvalInitiator") {
    EvalFlag.value = "True";
    BasicDetails.visible = true;
    BasicDetails.enabled = false;
    // MonitoringPanel.visible = false;
    TermsOfAgreementPanel.visible = true;
    TermsOfAgreementPanel.enabled = false;
    AfterTheFactEvaluationPanel.visible = true;
    InitiatorPanel.visible = true;
    InitiatorPanel.enabled = false;
    AftertheFactSignaturePanel.visible = true;
    if (AdditionalReviewerDropDown.value === null || AdditionalReviewerDropDown.value === "") {
        MonitoringPanel.visible = false;
    } else {
        MonitoringPanel.visible = true;
        MonitoringPanel.enabled = false;
    }
    InitiatorPanel_2.visible = true;
    FacultySignPanel.visible = true;
    FacultySignPanel.enabled = false;
    ChairSignPanel.visible = true;
    ChairSignPanel.enabled = false;
    DeanSignPanel.visible = true;
    DeanSignPanel.enabled = false;
    ChairSignPanel_2.visible = false;
    FacultySignPanel_2.visible = false;
    AdditionalReviewerSignaturePanel_2.visible = false;
    if (AdditionalReviewerCB.value == "1") {
        AdditionalReviewerSignaturePanel.visible = true;
        AdditionalReviewerSignaturePanel.enabled = false;
    } else {
        AdditionalReviewerSignaturePanel.visible = false;
    }
}

if (StageIndicator.value == "ToFaculty") {
    BasicDetails.enabled = true;
    CWID.enabled = false;
    College.enabled = false;
    AftertheFactSignaturePanel.visible = false;
    TermsOfAgreementPanel.enabled = true;
    AfterTheFactEvaluationPanel.visible = false;
    if (InitiatorCB1.value == "1") {
        InitiatorPanel.visible = true;
        InitiatorPanel.enabled = false;
    } else {
        InitiatorPanel.visible = false;
    }
    FacultySignPanel.visible = true;
    FacultySignPanel.enabled = true;
    // MonitoringPanel.visible = false;
    if(ChairCB.value == "1"){ 
      ChairSignPanel.visible = true; 
      ChairSignPanel.enabled = false; 
    }else{ 
      ChairSignPanel.visible = false; 
    } 
    if(AdditionalReviewerCB.value == "1"){ 
      AdditionalReviewerSignaturePanel.visible = true; 
      AdditionalReviewerSignaturePanel.enabled = false; 
    }else{ 
      AdditionalReviewerSignaturePanel.visible = false; 
    } 
    if(DeptCooCB.value == "1"){ 
      DeanSignPanel.visible = true; 
      DeanSignPanel.enabled = false; 
    }else{ 
      DeanSignPanel.visible = false; 
    } 
    if (AdditionalReviewerDropDown.value === null || AdditionalReviewerDropDown.value === "") {
        MonitoringPanel.visible = false;
    } else {
        MonitoringPanel.visible = true;
        MonitoringPanel.enabled = false;
    }
    if (BatchLaunchFlag.value == "Y") {
        MonitoringPanel.visible = false;
    }

}

if (StageIndicator.value == "ToEvalFaculty") {
    EvalFlag.value = "True";
    BasicDetails.visible = true;
    BasicDetails.enabled = false;
    //  MonitoringPanel.visible = false;
    if (AdditionalReviewerDropDown.value === null || AdditionalReviewerDropDown.value === "") {
        MonitoringPanel.visible = false;
    } else {
        MonitoringPanel.visible = true;
        MonitoringPanel.enabled = false;
    }
    TermsOfAgreementPanel.visible = true;
    TermsOfAgreementPanel.enabled = false;
    AfterTheFactEvaluationPanel.visible = true;
    AfterTheFactEvaluationPanel.enabled = true;
    AftertheFactSignaturePanel.visible = true;
    if (InitiatorCB2.value == "1") {
        InitiatorPanel_2.visible = true;
        InitiatorPanel_2.enabled = false;

    } else {
        InitiatorPanel_2.visible = false;
    }
    if (InitiatorCB1.value == "1") {
        InitiatorPanel.visible = true;
        InitiatorPanel.enabled = false;

    } else {
        InitiatorPanel.visible = false;
    }
    FacultySignPanel.visible = true;
    FacultySignPanel.enabled = false;
    ChairSignPanel.visible = true;
    ChairSignPanel.enabled = false;
    DeanSignPanel.visible = true;
    DeanSignPanel.enabled = false;
    FacultySignPanel_2.visible = true;
    FacultySignPanel_2.enabled = true;
    if (ChairCB2.value == "1"){
     ChairSignPanel_2.visible = true;
     ChairSignPanel_2.enabled = false;
   }else{
      ChairSignPanel_2.visible = false;
   }
    if (BatchLaunchFlag.value == "Y") {
        MonitoringPanel.visible = false;
    }
     if(AdditionalReviewerCB2.value == "1"){
    AdditionalReviewerSignaturePanel_2.visible = true;
    AdditionalReviewerSignaturePanel_2.enabled = false;
  }else{
    AdditionalReviewerSignaturePanel_2.visible = false;
  }
    if (AdditionalReviewerCB.value == "1") {
        AdditionalReviewerSignaturePanel.visible = true;
        AdditionalReviewerSignaturePanel.enabled = false;
    } else {
        AdditionalReviewerSignaturePanel.visible = false;
    }
}


if (StageIndicator.value == "ToChair") {
    BasicDetails.enabled = true;
    CWID.enabled = false;
    AfterTheFactEvaluationPanel.visible = false;
    AftertheFactSignaturePanel.visible = false;
    TermsOfAgreementPanel.visible = true;
    TermsOfAgreementPanel.enabled = true;
    if (InitiatorCB1.value == "1") {
        InitiatorPanel.visible = true;
        InitiatorPanel.enabled = false;
    } else {
        InitiatorPanel.visible = false;
    }
    //if(Faculty1PrintName.value !== null){
    if (FacultyCB.value == "1") {
        FacultySignPanel.visible = true;
    } else {
        FacultySignPanel.visible = false;
    }
    FacultySignPanel.enabled = false;
    if(AdditionalReviewerCB.value == "1"){ 
      AdditionalReviewerSignaturePanel.visible = true; 
      AdditionalReviewerSignaturePanel.enabled = false; 
    }else{ 
      AdditionalReviewerSignaturePanel.visible = false; 
    } 
    // MonitoringPanel.visible = false;
    if (AdditionalReviewerDropDown.value === null || AdditionalReviewerDropDown.value === "") {
        MonitoringPanel.visible = false;
    } else {
        MonitoringPanel.visible = true;
        MonitoringPanel.enabled = false;
    }
    ChairSignPanel.visible = true;
    ChairSignPanel.enabled = true;
    if(DeptCooCB.value == "1"){ 
      DeanSignPanel.visible = true; 
      DeanSignPanel.enabled = false; 
    }else{ 
      DeanSignPanel.visible = false; 
    } 
    if (BatchLaunchFlag.value == "Y") {
        MonitoringPanel.visible = false;
    }
}

if (StageIndicator.value == "ToEvalChair") {
    EvalFlag.value = "True";
    BasicDetails.visible = true;
    BasicDetails.enabled = false;
    // MonitoringPanel.visible = false;
    if (AdditionalReviewerDropDown.value === null || AdditionalReviewerDropDown.value === "") {
        MonitoringPanel.visible = false;
    } else {
        MonitoringPanel.visible = true;
        MonitoringPanel.enabled = false;
    }
    AfterTheFactEvaluationPanel.visible = true;
    AfterTheFactEvaluationPanel.enabled = false;
    TermsOfAgreementPanel.visible = true;
    TermsOfAgreementPanel.enabled = false;
    AftertheFactSignaturePanel.visible = true;
    if (BatchLaunchFlag.value == "Y") {
        MonitoringPanel.visible = false;
    }
    if (InitiatorCB2.value == "1") {
        InitiatorPanel_2.visible = true;
        InitiatorPanel_2.enabled = false;

    } else {
        InitiatorPanel_2.visible = false;
    }

    if (Faculty2CB.value == "1") {
        FacultySignPanel_2.visible = true;
    } else {
        FacultySignPanel_2.visible = false;
    }
    FacultySignPanel_2.enabled = false;

    if (InitiatorCB1.value == "1") {
        InitiatorPanel.visible = true;
        InitiatorPanel.enabled = false;

    } else {
        InitiatorPanel.visible = false;
    }

    if (FacultyCB.value == "1") {
        FacultySignPanel.visible = true;
    } else {
        FacultySignPanel.visible = false;
    }
    FacultySignPanel.enabled = false;
    ChairSignPanel.visible = true;
    ChairSignPanel.enabled = false;
    DeanSignPanel.visible = true;
    DeanSignPanel.enabled = false;
    ChairSignPanel_2.visible = true;
    ChairSignPanel_2.enabled = true;
     if(AdditionalReviewerCB2.value == "1"){
    AdditionalReviewerSignaturePanel_2.visible = true;
    AdditionalReviewerSignaturePanel_2.enabled = false;
   }else{
    AdditionalReviewerSignaturePanel_2.visible = false;
   }
    if (AdditionalReviewerCB.value == "1") {
        AdditionalReviewerSignaturePanel.visible = true;
        AdditionalReviewerSignaturePanel.enabled = false;
    } else {
        AdditionalReviewerSignaturePanel.visible = false;
    }
}

if (StageIndicator.value == "ToAdditionalReviewer") {
    BasicDetails.enabled = true;
    CWID.enabled = false;
    AfterTheFactEvaluationPanel.visible = false;
    AftertheFactSignaturePanel.visible = false;
    TermsOfAgreementPanel.visible = true;
    TermsOfAgreementPanel.enabled = true;
    if (InitiatorCB1.value == "1") {
        InitiatorPanel.visible = true;
        InitiatorPanel.enabled = false;
    } else {
        InitiatorPanel.visible = false;
    }

    if (FacultyCB.value == "1") {
        FacultySignPanel.visible = true;
    } else {
        FacultySignPanel.visible = false;
    }
    // FacultySignPanel.visible = true;
    FacultySignPanel.enabled = false;
    ChairSignPanel.visible = true;
    ChairSignPanel.enabled = false;
    // MonitoringPanel.visible = false;
    if (AdditionalReviewerDropDown.value === null || AdditionalReviewerDropDown.value === "") {
        MonitoringPanel.visible = false;
    } else {
        MonitoringPanel.visible = true;
        MonitoringPanel.enabled = false;
    }
    AdditionalReviewerSignaturePanel.visible = true;
    AdditionalReviewerSignaturePanel.enabled = true;
    if(DeptCooCB.value == "1"){ 
      DeanSignPanel.visible = true; 
      DeanSignPanel.enabled = false; 
    }else{ 
      DeanSignPanel.visible = false; 
    } 
    if (BatchLaunchFlag.value == "Y") {
        MonitoringPanel.visible = false;
    }
}

if (StageIndicator.value == "ToEvalAdditionalReviewer") {
    EvalFlag.value = "True";
    BasicDetails.visible = true;
    BasicDetails.enabled = false;
    // MonitoringPanel.visible = false;
    if (AdditionalReviewerDropDown.value === null || AdditionalReviewerDropDown.value === "") {
        MonitoringPanel.visible = false;
    } else {
        MonitoringPanel.visible = true;
        MonitoringPanel.enabled = false;
    }
    AfterTheFactEvaluationPanel.visible = true;
    AfterTheFactEvaluationPanel.enabled = false;
    TermsOfAgreementPanel.visible = true;
    TermsOfAgreementPanel.enabled = false;
    AftertheFactSignaturePanel.visible = true;
    if (InitiatorCB2.value == "1") {
        InitiatorPanel_2.visible = true;
        InitiatorPanel_2.enabled = false;
    } else {
        InitiatorPanel_2.visible = false;
    }
    if (Faculty2CB.value == "1") {
        FacultySignPanel_2.visible = true;
    } else {
        FacultySignPanel_2.visible = false;
    }
    FacultySignPanel_2.enabled = false;
    if (InitiatorCB1.value == "1") {
        InitiatorPanel.visible = true;
        InitiatorPanel.enabled = false;

    } else {
        InitiatorPanel.visible = false;
    }

    if (FacultyCB.value == "1") {
        FacultySignPanel.visible = true;
    } else {
        FacultySignPanel.visible = false;
    }
    FacultySignPanel.enabled = false;

    if (AdditionalReviewerCB.value == "1") {
        AdditionalReviewerSignaturePanel.visible = true;
        AdditionalReviewerSignaturePanel.enabled = false;
    } else {
        AdditionalReviewerSignaturePanel.visible = false;
    }
    ChairSignPanel.visible = true;
    ChairSignPanel.enabled = false;
    DeanSignPanel.visible = true;
    DeanSignPanel.enabled = false;
    ChairSignPanel_2.visible = true;
    ChairSignPanel_2.enabled = false;
    AdditionalReviewerSignaturePanel_2.visible = true;
    AdditionalReviewerSignaturePanel_2.enabled = true;
    if (BatchLaunchFlag.value == "Y") {
        MonitoringPanel.visible = false;
    }
}

if (StageIndicator.value == "ToDean") {
    BasicDetails.enabled = true;
    CWID.enabled = false;
    AfterTheFactEvaluationPanel.visible = false;
    AftertheFactSignaturePanel.visible = false;
    TermsOfAgreementPanel.visible = true;
    TermsOfAgreementPanel.enabled = true;
    if (InitiatorCB1.value == "1") {
        InitiatorPanel.visible = true;
        InitiatorPanel.enabled = false;
    } else {
        InitiatorPanel.visible = false;
    }
    if (FacultyCB.value == "1") {
        FacultySignPanel.visible = true;
    } else {
        FacultySignPanel.visible = false;
    }
    // FacultySignPanel.visible = true;
    FacultySignPanel.enabled = false;
    ChairSignPanel.visible = true;
    ChairSignPanel.enabled = false;
    // MonitoringPanel.visible = false;
    if (AdditionalReviewerDropDown.value === null || AdditionalReviewerDropDown.value === "") {
        MonitoringPanel.visible = false;
    } else {
        MonitoringPanel.visible = true;
        MonitoringPanel.enabled = false;
    }
    if (AdditionalReviewerCB.value == "1") {
        AdditionalReviewerSignaturePanel.visible = true;
        AdditionalReviewerSignaturePanel.enabled = false;
    } else {
        AdditionalReviewerSignaturePanel.visible = false;
    }
    DeanSignPanel.visible = true;
    DeanSignPanel.enabled = true;
    if (BatchLaunchFlag.value == "Y") {
        InitiatorFlag.value = "false";
        MonitoringPanel.visible = false;

    }
    /*if (EmplId.value===null && FacultyCB.value == "1" && InitiatorCB1.value != "1"){
      InitiatorFlag.value="false";
    }*/
}
        }
	}
}
/**
 * @function faculty_assigned_time_agreement_faculty_assigned_time_agreement.generated_guideRootPanel_init1
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
faculty_assigned_time_agreement_faculty_assigned_time_agreement.generated_guideRootPanel_init1 = function (scope) {
    with(this) {
        with(scope) {
            if (StageIndicator.value === null) {
    var gifModal = document.getElementById('gifModal');
    gifModal.style.display = "block";
    $.ajax({
        type: 'GET',
        url: "/bin/getLoggedUserId",
        dataType: 'json',
        success: function(myresponse) {
            if (myresponse.Status == "Success") {
                var userValue = myresponse.userId;
                workflow_initiator.value = userValue;
                //var cwid = CWID.value;
                $.ajax({
                    /*type: 'GET',
                    url: "/bin/getEvaluationFormData",
                    data: {
                        action: "EMP_DETAILS"
                    },*/
                    url: window.location.origin + "/bin/fullertonProxy",
                    type: 'GET',
                    data: {
                        path: "getEvaluationFormData",
                        action: "EMP_DETAILS"
                    },
                    dataType: 'json',
                    success: function(myresopnse) {
                        var modal = document.getElementById('myModal');
                        var span = document.getElementsByClassName("close")[0];

                        if (myresopnse.length === 1 && myresopnse[0].EMPLID !== undefined) {
                            InitiatorPanel.visible = false;
                            FacultySignPanel.visible = true;
                            CWID.value = myresopnse[0].EMPLID;
                            FirstName.value = myresopnse[0].FIRST_NAME;
                            LastName.value = myresopnse[0].LAST_NAME;
                            FacultyEmail.value = myresopnse[0].EMAILID;
                            FacultyUserID.value = myresopnse[0].EMP_USERID;
                            FacultyName.value = FirstName.value + " " + LastName.value;
                            DeptId.value = myresopnse[0].DEPTID;
                            College.value = myresopnse[0].FUL_COLLEGE_NAME;
                            InitiatorFlag.value = false;
                            InitiatorUserId.value = myresopnse[0].EMP_USERID;
                            InitiatorName.value = FirstName.value + " " + LastName.value;
                            InitiatorEmail.value = myresopnse[0].EMAILID;
                            FulCollege.value = myresopnse[0].FUL_COLLEGE;
                            EmplId.value = myresopnse[0].EMPLID;
                            //  getManager(EmplId.value,DeptId.value,EmpUnionCD.value);
                            gifModal.style.display = "none";
                            modal.style.display = "none";

                        } else if (myresopnse.length > 1) {
                            gifModal.style.display = "none";
                            modal.style.display = "block";
                            var col = [];
                            col.push("EMPLID");
                            col.push("LAST_NAME");
                            col.push("FIRST_NAME");
                            col.push("DEPTID");
                            col.push("UNION_CD");
                            var table = document.createElement("table");
                            table.id = "tb";
                            var tr = table.insertRow(-1);
                            var headings = ["", "Emp ID", "Last Name", "First Name", "Dept Id", "Union Cd"];
                            for (var j = 0; j < headings.length; j++) {
                                var th = document.createElement("th");
                                th.innerHTML = headings[j];
                                tr.appendChild(th);
                            }
                            for (var k = 0; k < myresopnse.length; k++) {
                                tr = table.insertRow(-1);
                                // tr.appendChild('<td><input type = "radio"  class = "rb" name="group" value = ""> </td>');
                                var button = document.createElement("input");
                                button.type = "radio";
                                button.setAttribute("class", "rb");
                                button.id = "rbtn";
                                button.name = "group";
                                button.value = "";
                                button.onclick = function(event) {};
                                var tabCell1 = tr.insertCell(-1);
                                tabCell1.appendChild(button);
                                for (var l = 0; l < col.length; l++) {
                                    var tabCell = tr.insertCell(-1);
                                    tabCell.innerHTML = myresopnse[k][col[l]];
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
                            okButton.value = "OK";
                            okButton.onclick = function(event) {
                                var n;
                                var rButtonStatus;
                                //var rButtonStatusFalse;
                                var rButtons = document.getElementsByClassName("rb");
                                for (n = 0; n < rButtons.length; n++) {
                                    if (rButtons[n].checked === false) {
                                        rButtonStatus = false;
                                    } else {
                                        CWID.value = myresopnse[n].EMPLID;
                                        FirstName.value = myresopnse[n].FIRST_NAME;
                                        LastName.value = myresopnse[n].LAST_NAME;
                                        FacultyEmail.value = myresopnse[n].EMAILID;
                                        FacultyUserID.value = myresopnse[n].EMP_USERID;
                                        FacultyName.value = FirstName.value + " " + LastName.value;
                                        DeptId.value = myresopnse[n].DEPTID;
                                        College.value = myresopnse[n].FUL_COLLEGE_NAME;
                                        InitiatorUserId.value = myresopnse[n].EMP_USERID;
                                        InitiatorName.value = FirstName.value + " " + LastName.value;
                                        InitiatorEmail.value = myresopnse[n].EMAILID;
                                        FulCollege.value = myresopnse[n].FUL_COLLEGE;
                                        EmplId.value = myresopnse[n].EMPLID;
                                        InitiatorFlag.value = false;
                                        rButtonStatus = true;
                                        break;
                                    }
                                }
                                if (rButtonStatus === false) {
                                    //alert("Please select the department");
                                    showErrorModal("Alert !", "please select an entry");
                                    modal.style.display = "block";
                                } else {
                                    modal.style.display = "none";
                                }
                            };
                            // footerModal = document.getElementById("modal_footer");
                            footerModal.appendChild(okButton);
                            // document.getElementById('cBtn').parentNode.removeChild(document.getElementById('cBtn'));

                        } else {
                            //alert("No matching records found");
                            var modalError = document.getElementById("errorPopup");
                            var para = document.getElementById("para");
                            para.innerHTML = "";
                            para.innerHTML = "No matching records found";
                            var errorBody = document.getElementById('errorData');
                            errorBody.innerHTML = "";
                            errorBody.appendChild(para);
                            var footerModalError = document.getElementById("errorPopup-footer");
                            var okButtonError = document.createElement("input");
                            okButtonError.type = "button";
                            okButtonError.setAttribute("class", "okBtn");
                            //okButtonError.id = "okBtn";
                            okButtonError.value = "Ok";
                            okButtonError.onclick = function(event) {
                                modalError.style.display = "none";
                            };
                            footerModalError.appendChild(okButtonError);
                            modalError.style.display = "block";
                            gifModal.style.display = "none";
                        }
                        span.onclick = function() {
                            var n;
                            var rButtonStatus;
                            //var rButtonStatusFalse;
                            var rButtons = document.getElementsByClassName("rb");
                            for (n = 0; n < rButtons.length; n++) {
                                if (rButtons[n].checked === false) {
                                    rButtonStatus = false;
                                } else {
                                    rButtonStatus = true;
                                    break;
                                }
                            }
                            if (rButtonStatus === false) {
                                showErrorModal("Alert !", "please select an entry");
                                // alert("Please select the department");
                                modal.style.display = "block";
                            } else {
                                showErrorModal("Alert !", "please select an entry");
                                // alert("Please select the department");
                                modal.style.display = "block";
                            }
                        };
                        // When the user clicks anywhere outside of the modal, close it
                        window.onclick = function(event) {
                            if (event.target == modal) {
                                modal.style.display = "none";
                            }
                        };
                    }

                });
            }
        },
        error: function(error) {
            alert("error block=" + error);
            loadingText.visible = false;
        }
    });
}

/*function getManager(empId,deptId,union_cd){
		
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

                var modal = document.getElementById('myModal');
                var span = document.getElementsByClassName("close")[0];

                if (myresponse.length === 1) {                                   
                   DeptCooUserId.value = myresponse[0].MANAGER_USERID;
        		   DeptCooEmail.value = myresponse[0].MANAGER_EMAIL_ID;
        		   DeptCooName.value = myresponse[0].SupervisorName;
                } 
                
            }
        });
    
}*/
        }
	}
}
/**
 * @function faculty_assigned_time_agreement_faculty_assigned_time_agreement.generated_guideRootPanel_init2
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
faculty_assigned_time_agreement_faculty_assigned_time_agreement.generated_guideRootPanel_init2 = function (scope) {
    with(this) {
        with(scope) {
            //if((StageIndicator.value == "ToDean") || (StageIndicator.value == "ToEvalInitiator") || (StageIndicator.value == "ToEvalFaculty")){
if (StageIndicator.value == "ToDean") {
 /*   var cwid = CWID.value;
    var startTerm = StartTerm.value;
    var endTerm = EndTerm.value;

    $.ajax({
        type: 'GET',
        url: "/bin/facultyAgreementServlet",
        data: {
            CWID: cwid,
            START_TERM: startTerm,
            END_TERM: endTerm,
            action: "FACULTY_AGREEMENT_DATA"
        },
        dataType: 'json',
        success: function(response) {
            if (response.length !== 0) {
                FactAgreementWorkflowInstanceID.value = response[0].WORKFLOW_INSTANCE_ID;
            }
        },
        error: function(error) {
            alert("error block=" + error);
        }
    });*/
  var wId = localStorage.getItem("workItemId");
  	if(wId !== null){
     FactAgreementWorkflowInstanceID.value = wId.substring(0, wId.indexOf("workItems")-1);
    }
}
        }
	}
}
/**
 * @function faculty_assigned_time_agreement_faculty_assigned_time_agreement.generated_guideRootPanel_init3
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
faculty_assigned_time_agreement_faculty_assigned_time_agreement.generated_guideRootPanel_init3 = function (scope) {
    with(this) {
        with(scope) {
            if (StageIndicator.value === null) {
    showErrorModal("Alert!", "This assigned time reporting form/process has been disabled. A new, improved process is coming soon. Please contact your associate dean with questions.");
BasicDetails.visible = false;
TermsOfAgreementPanel.visible = false;
AfterTheFactEvaluationPanel.visible = false;
AssignedTimeReasonsPanel.visible = false;
SignatureACK.visible = false;
AftertheFactSignaturePanel.visible = false;
HiddenPanel.visible = false;
generateDOR.visible = false;
submit1600234699256.visible = false;
}

        }
	}
}
/**
 * @function faculty_assigned_time_agreement_faculty_assigned_time_agreement.generated_CWID_valueCommit0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
faculty_assigned_time_agreement_faculty_assigned_time_agreement.generated_CWID_valueCommit0 = function (scope) {
    with(this) {
        with(scope) {
            if (this.value !== null && (EmplId.value !== this.value) && StageIndicator.value === null) {
    var gifModal = document.getElementById('gifModal');
    gifModal.style.display = "block";
    FacultyName.value = "";
    $.ajax({
        type: 'GET',
        url: "/bin/getLoggedUserId",
        dataType: 'json',
        success: function(myresponse) {
            if (myresponse.Status == "Success") {
                var userValue = myresponse.userId;
                workflow_initiator.value = userValue;
                var cwid = CWID.value;
                //InitiatorPanel.visible = true;
                $.ajax({
                    /*type: 'GET',
                    url: "/bin/getSubstituteFacultyData",
                    data: {
                        action: "SUB_FACULTY_CWID_LOOKUP",
                        cwid: cwid
                    },*/
                    url: window.location.origin + "/bin/fullertonProxy",
                    type: 'GET',
                    data: {
                        path: "getSubstituteFacultyData",
                        action: "SUB_FACULTY_CWID_LOOKUP",
                        cwid: cwid
                    },
                    dataType: 'json',
                    success: function(myresopnse) {
                        var modal = document.getElementById('myModal');
                        var span = document.getElementsByClassName("close")[0];
                        if (myresopnse.length === 1 && myresopnse[0].EMPLID !== undefined) {
                            CWID.value = myresopnse[0].EMPLID;
                            FirstName.value = myresopnse[0].FIRST_NAME;
                            LastName.value = myresopnse[0].LAST_NAME;
                            FacultyEmail.value = myresopnse[0].EMAILID;
                            FacultyUserID.value = myresopnse[0].EMP_USERID;
                            FacultyName.value = FirstName.value + " " + LastName.value;
                            DeptId.value = myresopnse[0].DEPTID;
                            FulCollege.value = myresopnse[0].FUL_COLLEGE;
                            College.value = myresopnse[0].FUL_COLLEGE_NAME;
                            InitiatorFlag.value = true;
                            InitiatorPanel.visible = true;
                            FacultySignPanel.visible = false;
                            //  getManager(EmplId.value,DeptId.value,EmpUnionCD.value);
                            gifModal.style.display = "none";
                            modal.style.display = "none";

                        } else if (myresopnse.length > 1) {
                            gifModal.style.display = "none";
                            modal.style.display = "block";
                            var col = [];
                            col.push("EMPLID");
                            col.push("LAST_NAME");
                            col.push("FIRST_NAME");
                            col.push("DEPTID");
                            col.push("UNION_CD");
                            var table = document.createElement("table");
                            table.id = "tb";
                            var tr = table.insertRow(-1);
                            var headings = ["", "Emp ID", "Last Name", "First Name", "Dept Id", "Union CD"];
                            for (var j = 0; j < headings.length; j++) {
                                var th = document.createElement("th");
                                th.innerHTML = headings[j];
                                tr.appendChild(th);
                            }
                            for (var k = 0; k < myresopnse.length; k++) {
                                tr = table.insertRow(-1);
                                // tr.appendChild('<td><input type = "radio"  class = "rb" name="group" value = ""> </td>');
                                var button = document.createElement("input");
                                button.type = "radio";
                                button.setAttribute("class", "rb");
                                button.id = "rbtn";
                                button.name = "group";
                                button.value = "";
                                button.onclick = function(event) {};
                                var tabCell1 = tr.insertCell(-1);
                                tabCell1.appendChild(button);
                                for (var l = 0; l < col.length; l++) {
                                    var tabCell = tr.insertCell(-1);
                                    tabCell.innerHTML = myresopnse[k][col[l]];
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
                            okButton.value = "OK";
                            okButton.onclick = function(event) {
                                var n;
                                var rButtonStatus;
                                //var rButtonStatusFalse;
                                var rButtons = document.getElementsByClassName("rb");
                                for (n = 0; n < rButtons.length; n++) {
                                    if (rButtons[n].checked === false) {
                                        rButtonStatus = false;
                                    } else {
                                        CWID.value = myresopnse[n].EMPLID;
                                        FirstName.value = myresopnse[n].FIRST_NAME;
                                        LastName.value = myresopnse[n].LAST_NAME;
                                        FacultyEmail.value = myresopnse[n].EMAILID;
                                        FacultyUserID.value = myresopnse[n].EMP_USERID;
                                        FacultyName.value = FirstName.value + " " + LastName.value;
                                        DeptId.value = myresopnse[n].DEPTID;
                                        FulCollege.value = myresopnse[n].FUL_COLLEGE;
                                        College.value = myresopnse[n].FUL_COLLEGE_NAME;
                                        //    FulCollege.value = myresopnse[n].FUL_COLLEGE;
                                        // InitiatorFlag.value = myresopnse[n].EMPLID;
                                        //  InitiatorFlag.value = true;
                                        InitiatorFlag.value = true;
                                        InitiatorPanel.visible = true;
                                        FacultySignPanel.visible = false;
                                        rButtonStatus = true;
                                        break;
                                    }
                                }
                                if (rButtonStatus === false) {
                                    // alert("Please select the department");
                                    showErrorModal("Alert !", "please select an entry");
                                    modal.style.display = "block";
                                } else {

                                    modal.style.display = "none";
                                }
                            };
                            // footerModal = document.getElementById("modal_footer");
                            footerModal.appendChild(okButton);
                            // document.getElementById('cBtn').parentNode.removeChild(document.getElementById('cBtn'));
                        } else {
                            //alert("No matching records found");
                            var modalError = document.getElementById("errorPopup");
                            var para = document.getElementById("para");
                            para.innerHTML = "";
                            para.innerHTML = "No matching records found";
                            var errorBody = document.getElementById('errorData');
                            errorBody.innerHTML = "";
                            errorBody.appendChild(para);
                            var footerModalError = document.getElementById("errorPopup-footer");
                            var okButtonError = document.createElement("input");
                            okButtonError.type = "button";
                            okButtonError.setAttribute("class", "okBtn");
                            //okButtonError.id = "okBtn";
                            okButtonError.value = "Ok";
                            okButtonError.onclick = function(event) {
                                modalError.style.display = "none";
                            };
                            footerModalError.appendChild(okButtonError);
                            modalError.style.display = "block";
                            gifModal.style.display = "none";
                        }
                        span.onclick = function() {
                            var n;
                            var rButtonStatus;
                            //var rButtonStatusFalse;
                            var rButtons = document.getElementsByClassName("rb");
                            for (n = 0; n < rButtons.length; n++) {
                                if (rButtons[n].checked === false) {
                                    rButtonStatus = false;
                                } else {
                                    rButtonStatus = true;
                                    break;
                                }
                            }
                            if (rButtonStatus === false) {
                                //alert("Please select the department");
                                showErrorModal("Alert !", "please select an entry");
                                modal.style.display = "block";
                            } else {

                                //alert("Please select the department");
                                showErrorModal("Alert !", "please select an entry");
                                modal.style.display = "block";
                            }
                        };
                        // When the user clicks anywhere outside of the modal, close it
                        window.onclick = function(event) {
                            if (event.target == modal) {
                                modal.style.display = "none";
                            }
                        };
                    }
                });
            }
        },
        error: function(error) {
            alert("error block=" + error);
            loadingText.visible = false;
        }
    });
}

function ChairDeanInfo(deptId) {
    var dept_id = this.value;
    $.ajax({
        /*type: 'GET',
        url: "/bin/getChairDeanInfo",
        data: {
            dept_id: dept_id
        },*/
        url: window.location.origin + "/bin/fullertonProxy",
        type: 'GET',
        data: {
            path: "getChairDeanInfo",
            dept_id: dept_id
        },
        dataType: 'json',

        success: function(chairInfoResult) {
            if (chairInfoResult.length !== 0) {
                ChairUserID.value = chairInfoResult[0].CHAIR_USERID;
                ChairEmail.value = chairInfoResult[0].CHAIR_EMAIL;
                HiddenChairName.value = chairInfoResult[0].CHAIR_NAME;
            }
        }
    });
}
/*function getDeanData(college){
$.ajax({
                        type: 'GET',
                        url: "/bin/getPreRetirementData",
                        data: {
                            fulCollege: this.value,
                            action: "PR_DEAN_DATA"
                        },
                        dataType: 'json',
                        success: function(myresponse) {
                          DeanUserID.value = myresponse[0].EMP_USERID;
                          DeanName.value = myresponse[0].EMPNAME;
                          DeanEmail.value = myresponse[0].EMP_EMAIL;
                          DeanEmail.value = "mamata.hampannavar@thoughtfocus.com";
                        }
   });
}*/
        }
	}
}
/**
 * @function faculty_assigned_time_agreement_faculty_assigned_time_agreement.generated_CWID_valueCommit1
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
faculty_assigned_time_agreement_faculty_assigned_time_agreement.generated_CWID_valueCommit1 = function (scope) {
    with(this) {
        with(scope) {
            if(StageIndicator.value === null){
function ChairDeanInfo(deptId){
		
       var dept_id = this.value;
  $.ajax({
                                /*type: 'GET',
                                url: "/bin/getChairDeanInfo",
								data:{dept_id:dept_id},*/
                                url: window.location.origin + "/bin/fullertonProxy",
                                type: 'GET',
                                data: {
                                    path: "getChairDeanInfo",
                                    dept_id:dept_id
                                },
                                dataType: 'json',

                                success: function(myresponse) {
                                    
                                    if (myresponse.length !== 0) {                                       
                                        
                                        DeanUserID.value  = myresponse[0].DEAN_USERID;
										DeanEmail.value  = myresponse[0].DEAN_EMAIL;
                                        DeanName.value =  myresponse[0].DEAN_NAME;
                                      	DeanEmail.value = "mamata.hampannavar@thoughtfocus.com";
                                       
                                        
                                    }

                                }
                            });
    
}
}
        }
	}
}
/**
 * @function faculty_assigned_time_agreement_faculty_assigned_time_agreement.generated_CWID_valueCommit2
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
faculty_assigned_time_agreement_faculty_assigned_time_agreement.generated_CWID_valueCommit2 = function (scope) {
    with(this) {
        with(scope) {
            function ChairDeanInfo(deptId){
		
       var dept_id = this.value;
  $.ajax({
                                /*type: 'GET',
                                url: "/bin/getChairDeanInfo",
								data:{dept_id:dept_id},*/
                                url: window.location.origin + "/bin/fullertonProxy",
                                type: 'GET',
                                data: {
                                    path: "getChairDeanInfo",
                                    dept_id:dept_id
                                },
                                dataType: 'json',

                                success: function(chairInfoResult) {
                                    
                                    if (chairInfoResult.length !== 0) {                                       
                                        
                                        ChairUserId.value  = chairInfoResult[0].CHAIR_USERID;
										ChairEmail.value  = chairInfoResult[0].CHAIR_EMAIL;
                                        ChairName.value =  chairInfoResult[0].CHAIR_NAME;
                                      	ChairEmail.value = "mamata.hampannavar@thoughtfocus.com";
                                        DeanUserID.value  = chairInfoResult[0].DEAN_USERID;
										DeanEmail.value  = chairInfoResult[0].DEAN_EMAIL;
                                        DeanName.value =  chairInfoResult[0].DEAN_NAME;
                                      	DeanEmail.value = "mamata.hampannavar@thoughtfocus.com";
                                        
                                    }

                                }
                            });
    
}
        }
	}
}
/**
 * @function faculty_assigned_time_agreement_faculty_assigned_time_agreement.generated_FacultyName_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
faculty_assigned_time_agreement_faculty_assigned_time_agreement.generated_FacultyName_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.visible = false;
        }
	}
}
/**
 * @function faculty_assigned_time_agreement_faculty_assigned_time_agreement.generated_FacultyName_init1
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
faculty_assigned_time_agreement_faculty_assigned_time_agreement.generated_FacultyName_init1 = function (scope) {
    with(this) {
        with(scope) {
            this.enabled=false;
        }
	}
}
/**
 * @function faculty_assigned_time_agreement_faculty_assigned_time_agreement.generated_College_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
faculty_assigned_time_agreement_faculty_assigned_time_agreement.generated_College_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.enabled=false;
        }
	}
}
/**
 * @function faculty_assigned_time_agreement_faculty_assigned_time_agreement.generated_StartTerm_valueCommit0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
faculty_assigned_time_agreement_faculty_assigned_time_agreement.generated_StartTerm_valueCommit0 = function (scope) {
    with(this) {
        with(scope) {
            if (StageIndicator.value === null ) {
    var gifModal = document.getElementById('gifModal');
    gifModal.style.display = "block";
debugger;

    $.ajax({
        type: 'GET',
        url: "/bin/getLoggedUserId",
        dataType: 'json',
        success: function(myresponse) {
            if (myresponse.Status == "Success") {
                var userValue = myresponse.userId;
               // workflow_initiator.value = userValue;
var cwid = EmplId.value;

                $.ajax({
                    /*type: 'GET',
                    url: "/bin/getSubstituteFacultyData",
                    data: {
                        action: "SUB_FACULTY_CWID_LOOKUP",
                        cwid: cwid
                    },*/
                    url: window.location.origin + "/bin/fullertonProxy",
                    type: 'GET',
                    data: {
                        path: "getSubstituteFacultyData",
                        action: "SUB_FACULTY_CWID_LOOKUP",
                        cwid: cwid
                    },
                    dataType: 'json',
                    success: function(myresopnse) {

                        var modal = document.getElementById('myModal');
                        var span = document.getElementsByClassName("close")[0];

                        if (myresopnse.length === 1 && myresopnse[0].EMPLID !== undefined) {
                            //EmplId.value = myresopnse[0].EMPLID;
                            ReportingUnit.value = myresopnse[0].CSU_UNIT;
                            CMSPosNo.value = myresopnse[0].POSITION_NBR;
                            FirstName.value = myresopnse[0].FIRST_NAME;
                            LastName.value = myresopnse[0].LAST_NAME;
                            DeptId.value = myresopnse[0].DEPTID;
                            FacultyEmail.value = myresopnse[0].EMAILID;
                            FacultyUserId.value = myresopnse[0].EMP_USERID;
                            FacultyName.value = FirstName.value + " " + LastName.value;
                            EmpUnionCD.value = myresopnse[0].UNION_CD;
                            getManager(EmplId.value,DeptId.value,EmpUnionCD.value);
                            gifModal.style.display = "none";
                            modal.style.display = "none";

                        } else if (myresopnse.length > 1) {
                            gifModal.style.display = "none";
                            modal.style.display = "block";


                            var col = [];
                            col.push("EMPLID");
                            col.push("LAST_NAME");
                            col.push("FIRST_NAME");
                            col.push("DEPTID");
                            col.push("DEPTNAME");

                            var table = document.createElement("table");
                            table.id = "tb";
                            var tr = table.insertRow(-1);
                            var headings = ["", "Emp ID", "Last Name", "First Name", "Department Id", "Department Name"];
                            for (var j = 0; j < headings.length; j++) {
                                var th = document.createElement("th");
                                th.innerHTML = headings[j];
                                tr.appendChild(th);
                            }
                            for (var k = 0; k < myresopnse.length; k++) {
                                tr = table.insertRow(-1);
                                // tr.appendChild('<td><input type = "radio"  class = "rb" name="group" value = ""> </td>');
                                var button = document.createElement("input");
                                button.type = "radio";
                                button.setAttribute("class", "rb");
                                button.id = "rbtn";
                                button.name = "group";
                                button.value = "";
                                button.onclick = function(event) {

                                };
                                var tabCell1 = tr.insertCell(-1);
                                tabCell1.appendChild(button);
                                for (var l = 0; l < col.length; l++) {
                                    var tabCell = tr.insertCell(-1);
                                    tabCell.innerHTML = myresopnse[k][col[l]];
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
                            okButton.value = "OK";
                            okButton.onclick = function(event) {

                                var n;
                                var rButtonStatus;
                                //var rButtonStatusFalse;
                                var rButtons = document.getElementsByClassName("rb");
                                for (n = 0; n < rButtons.length; n++) {
                                    if (rButtons[n].checked === false) {
                                        rButtonStatus = false;
                                    } else {
                                        //EmplId.value = myresopnse[n].EMPLID;
                                        ReportingUnit.value = myresopnse[n].CSU_UNIT;
                                        CMSPosNo.value = myresopnse[n].POSITION_NBR;
                                        FirstName.value = myresopnse[n].FIRST_NAME;
                                        LastName.value = myresopnse[n].LAST_NAME;
                                        DeptId.value = myresopnse[n].DEPTID;
                                        FacultyEmail.value = myresopnse[n].EMAILID;
                                        FacultyUserId.value = myresopnse[n].EMP_USERID;
                                        FacultyName.value = FirstName.value + " " + LastName.value;
                                        EmpUnionCD.value = myresopnse[n].UNION_CD;
										getManager(EmplId.value,DeptId.value,EmpUnionCD.value);

                                        rButtonStatus = true;
                                        break;
                                    }
                                }
                                if (rButtonStatus === false) {
                                    alert("Please select the department");
                                    modal.style.display = "block";
                                } else {

                                    modal.style.display = "none";
                                }
                            };
                            // footerModal = document.getElementById("modal_footer");
                            footerModal.appendChild(okButton);
                            // document.getElementById('cBtn').parentNode.removeChild(document.getElementById('cBtn'));

                        } else {
                            //alert("No matching records found");
                            var modalError = document.getElementById("errorPopup");
                            var para = document.getElementById("para");
                            para.innerHTML = "";
                            para.innerHTML = "No matching records found";
                            var errorBody = document.getElementById('errorData');
                            errorBody.innerHTML = "";
                            errorBody.appendChild(para);
                            var footerModalError = document.getElementById("errorPopup-footer");
                            var okButtonError = document.createElement("input");
                            okButtonError.type = "button";
                            okButtonError.setAttribute("class", "okBtn");
                            //okButtonError.id = "okBtn";
                            okButtonError.value = "Ok";
                            okButtonError.onclick = function(event) {
                                modalError.style.display = "none";
                            };
                            footerModalError.appendChild(okButtonError);
                            modalError.style.display = "block";


                            gifModal.style.display = "none";
                        }
                        span.onclick = function() {

                            var n;
                            var rButtonStatus;
                            //var rButtonStatusFalse;
                            var rButtons = document.getElementsByClassName("rb");
                            for (n = 0; n < rButtons.length; n++) {
                                if (rButtons[n].checked === false) {
                                    rButtonStatus = false;
                                } else {
                                    rButtonStatus = true;
                                    break;
                                }
                            }
                            if (rButtonStatus === false) {
                                alert("Please select the department");
                                modal.style.display = "block";
                            } else {

                                alert("Please select the department");
                                modal.style.display = "block";
                            }

                        };
                        // When the user clicks anywhere outside of the modal, close it
                        window.onclick = function(event) {
                            if (event.target == modal) {
                                modal.style.display = "none";
                            }
                        };
                    }

                });
            }
        },
        error: function(error) {
            alert("error block=" + error);
            loadingText.visible = false;
        }
    });
}
function getManager(empId,deptId,union_cd){
		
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

                var modal = document.getElementById('myModal');
                var span = document.getElementsByClassName("close")[0];

                if (myresponse.length === 1) {                                   
                   DeptCooUserId.value = myresponse[0].MANAGER_USERID;
        		   DeptCooEmail.value = myresponse[0].MANAGER_EMAIL_ID;
        		   DeptCooName.value = myresponse[0].SupervisorName;
                } 
                
            }
        });
    
}
        }
	}
}
/**
 * @function faculty_assigned_time_agreement_faculty_assigned_time_agreement.generated_StartTerm_valueCommit1
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
faculty_assigned_time_agreement_faculty_assigned_time_agreement.generated_StartTerm_valueCommit1 = function (scope) {
    with(this) {
        with(scope) {
            //if((StageIndicator.value == "ToDean") || (StageIndicator.value == "ToEvalInitiator") || (StageIndicator.value == "ToEvalFaculty")){
if (StageIndicator.value === null || StageIndicator.value == "ToFaculty" || StageIndicator.value == "ToChair" || StageIndicator.value == "ToAdditionalReviewer" || StageIndicator.value == "ToDean") {
    var startTerm = "";

    if (this.value == "SP21") {
        StartTerm.value = "Spring 2021";
        startTerm = StartTerm.value;
    } else if (this.value == "SP22") {
        StartTerm.value = "Spring 2022";
        startTerm = StartTerm.value;
    } else if (this.value == "SP23") {
        StartTerm.value = "Spring 2023";
        startTerm = StartTerm.value;
    } else if (this.value == "SP24") {
        StartTerm.value = "Spring 2024";
        startTerm = StartTerm.value;
    } else if (this.value == "Fall21") {
        StartTerm.value = "Fall 2021";
        startTerm = StartTerm.value;
    } else if (this.value == "Fall22") {
        StartTerm.value = "Fall 2022";
        startTerm = StartTerm.value;
    } else if (this.value == "Fall23") {
        StartTerm.value = "Fall 2023";
        startTerm = StartTerm.value;
    } else if (this.value == "Fall24") {
        StartTerm.value = "Fall 2024";
        startTerm = StartTerm.value;
    } else {
        startTerm = StartTerm.value;
    }

    $.ajax({
        /*type: 'GET',
        url: "/bin/facultyAgreementServlet",
        data: {
            TERM_DESCR: startTerm,
            action: "TERM_DETAILS"
        },*/
        url: window.location.origin + "/bin/fullertonProxy",
        type: 'GET',
        data: {
            path: "facultyAgreementServlet",
            TERM_DESCR: startTerm,
            action: "TERM_DETAILS"
        },
        dataType: 'json',
        success: function(response) {
            if (response.length !== 0) {
                StartTermDate.value = response[0].TERM_BEGIN_DT;
            }
        },
        error: function(error) {
            alert("error block=" + error);
        }
    });
}
        }
	}
}
/**
 * @function faculty_assigned_time_agreement_faculty_assigned_time_agreement.generated_EndTerm_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
faculty_assigned_time_agreement_faculty_assigned_time_agreement.generated_EndTerm_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.visible = false;
        }
	}
}
/**
 * @function faculty_assigned_time_agreement_faculty_assigned_time_agreement.generated_EndTerm_valueCommit0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
faculty_assigned_time_agreement_faculty_assigned_time_agreement.generated_EndTerm_valueCommit0 = function (scope) {
    with(this) {
        with(scope) {
            if (StageIndicator.value === null || StageIndicator.value == "ToFaculty" || StageIndicator.value == "ToChair" || StageIndicator.value == "ToAdditionalReviewer" || StageIndicator.value == "ToDean") {
    var endTerm = "";
    if (this.value == "SP21") {
        this.value = "Spring 2021";
        endTerm = this.value;
        getTermStartDateofNextTerm(endTerm);
    } else if (this.value == "SP22") {
        this.value = "Spring 2022";
        endTerm = this.value;
        getTermStartDateofNextTerm(endTerm);
    } else if (this.value == "SP23") {
        this.value = "Spring 2023";
        endTerm = this.value;
        getTermStartDateofNextTerm(endTerm);
    } else if (this.value == "SP24") {
        this.value = "Spring 2024";
        endTerm = this.value;
        getTermStartDateofNextTerm(endTerm);
    } else if (this.value == "Fall21") {
        this.value = "Fall 2021";
        endTerm = this.value;
        getTermStartDateofNextTerm(endTerm);
    } else if (this.value == "Fall22") {
        this.value = "Fall 2022";
        endTerm = this.value;
        getTermStartDateofNextTerm(endTerm);
    } else if (this.value == "Fall23") {
        this.value = "Fall 2023";
        endTerm = this.value;
        getTermStartDateofNextTerm(endTerm);
    } else if (this.value == "Fall24") {
        this.value = "Fall 2024";
        endTerm = this.value;
        getTermStartDateofNextTerm(endTerm);
    } else {
        endTerm = this.value;
        getTermStartDateofNextTerm(endTerm);
    }

    $.ajax({
        /*type: 'GET',
        url: "/bin/facultyAgreementServlet",
        data: {
            TERM_DESCR: endTerm,
            action: "TERM_DETAILS"
        },*/
        url: window.location.origin + "/bin/fullertonProxy",
        type: 'GET',
        data: {
            path: "facultyAgreementServlet",
            TERM_DESCR: endTerm,
            action: "TERM_DETAILS"
        },
        dataType: 'json',
        success: function(response) {
            if (response.length !== 0) {
                EndTermDate.value = response[0].TERM_END_DT;
            }
        },
        error: function(error) {
            alert("error block=" + error);
        }
    });
}


function getTermStartDateofNextTerm(termVal) {
    var term = "";
    if (termVal.includes("Spring")) {
        term = termVal.replace("Spring", "Fall");
    } else if (termVal.includes("Fall")) {
        var year = termVal.split(" ").pop();
        var upYear = parseInt(year) + 1;
        term = termVal.replace(year, upYear);
        term = term.replace("Fall", "Spring");
    }
    $.ajax({
        /*type: 'GET',
        url: "/bin/facultyAgreementServlet",
        data: {
            TERM_DESCR: term,
            action: "TERM_DETAILS"
        },*/
        url: window.location.origin + "/bin/fullertonProxy",
        type: 'GET',
        data: {
            path: "facultyAgreementServlet",
            TERM_DESCR: term,
            action: "TERM_DETAILS"
        },
        dataType: 'json',
        success: function(response) {
            if (response.length !== 0) {
                AfterTheFactLaunchDate.value = response[0].TERM_BEGIN_DT;
            }
        },
        error: function(error) {
            alert("error block=" + error);
        }
    });
}
        }
	}
}
/**
 * @function faculty_assigned_time_agreement_faculty_assigned_time_agreement.generated_WTUPerTerm_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
faculty_assigned_time_agreement_faculty_assigned_time_agreement.generated_WTUPerTerm_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.visible = false;
        }
	}
}
/**
 * @function faculty_assigned_time_agreement_faculty_assigned_time_agreement.generated_textbox1661161400266_valueCommit0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
faculty_assigned_time_agreement_faculty_assigned_time_agreement.generated_textbox1661161400266_valueCommit0 = function (scope) {
    with(this) {
        with(scope) {
            if (StageIndicator.value === null) {
    var appResult = [];
    if (this.value !== null) {
        $.ajax({
            /*type: 'GET',
            url: "/bin/getFAERData",
            data: {
                action: "FAER_SEARCH_APPROVER",
                lastName: this.value
            },*/
            url: window.location.origin + "/bin/fullertonProxy",
            type: 'GET',
            data: {
                path: "getFAERData",
                action: "FAER_SEARCH_APPROVER",
                lastName: this.value
            },
            dataType: 'json',
            success: function(fundApproverResult) {
                if (fundApproverResult.length !== 0) {
                    //appResult.push("Select Optional Reviewer");
                    for (var i = 0; i < fundApproverResult.length; i++) {
                        var item = fundApproverResult[i].FIRSTNAME + " " + fundApproverResult[i].LASTNAME;
                        //var uid = fundApproverResult[i].USERID;
                        var uid = fundApproverResult[i].EMAILID;
                        var idItem = i + 1;
                        //var jbcode = item.text;
                        appResult.push(item + " - " + uid);
                    }
                    AdditionalReviewerDropDown.value = "";
                    AdditionalReviewerDropDown.items = appResult;
                } else {
                    showErrorModal("Alert!", "No matching records found");
                    AdditionalReviewerDropDown.items = [];
                    AdditionalReviewerDropDown.value = "";
                    AdditionalReviewerName.value = "";
                    AdditionalReviewerUserId.value = "";
                    AdditionalReviewerEmailId.value = "";
                }
            }
        });
    }
}
        }
	}
}
/**
 * @function faculty_assigned_time_agreement_faculty_assigned_time_agreement.generated_AdditionalReviewerDropDown_valueCommit0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
faculty_assigned_time_agreement_faculty_assigned_time_agreement.generated_AdditionalReviewerDropDown_valueCommit0 = function (scope) {
    with(this) {
        with(scope) {
            if (StageIndicator.value === null) {
    var approverName = this.value;
    var approverEmplId;

    if (approverName != "Select Optional Reviewer" && approverName !== "") {
        approverName = approverName.substr(0, approverName.indexOf(' - '));
        AdditionalReviewerName.value = approverName;
        //BudgetAnalystName_1.value = approverName;
        $.ajax({
            /*type: 'GET',
            url: "/bin/getFAERData",
            data: {
                action: "FAER_APPROVER_EMPID",
                approverName: approverName
            },*/
            url: window.location.origin + "/bin/fullertonProxy",
            type: 'GET',
            data: {
                path: "getFAERData",
                action: "FAER_APPROVER_EMPID",
                approverName: approverName
            },
            dataType: 'json',
            success: function(myresopnse) {
                if (myresopnse[0].EMPLID !== null) {
                    approverEmplId = myresopnse[0].EMPLID;
                    getEmployeeDetails(approverEmplId);
                } else {
                    BudgetAnalystEmplID.value = "";
                }
            }
        });
    } else {
        AdditionalReviewerName.value = "";
        AdditionalReviewerUserId.value = "";
        AdditionalReviewerEmailId.value = "";
    }
}

function getEmployeeDetails(approverEmplId) {
    if (StageIndicator.value === null) {
        if (approverEmplId !== null) {
            $.ajax({
                /*type: 'GET',
                url: "/bin/getFAERData",
                data: {
                    action: "FAER_APPROVER_DETAILS",
                    approverEmplID: approverEmplId
                },*/
                url: window.location.origin + "/bin/fullertonProxy",
                type: 'GET',
                data: {
                    path: "getFAERData",
                    action: "FAER_APPROVER_DETAILS",
                    approverEmplID: approverEmplId
                },
                dataType: 'json',
                success: function(myresopnse) {
                    if (myresopnse.length !== 0) {
                        AdditionalReviewerUserId.value = myresopnse[0].EMP_USERID;
                        AdditionalReviewerEmailId.value = myresopnse[0].EMAILID;
                       
                    } else {
                        AdditionalReviewerName.value = "";
                        AdditionalReviewerUserId.value = "";
                        AdditionalReviewerEmailId.value = "";
                    }
                }
            });
        }
    }
}
        }
	}
}
/**
 * @function faculty_assigned_time_agreement_faculty_assigned_time_agreement.generated_ProjectDescription_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
faculty_assigned_time_agreement_faculty_assigned_time_agreement.generated_ProjectDescription_init0 = function (scope) {
    with(this) {
        with(scope) {
            if((StageIndicator.value == "ToFaculty") && (this.value !== null) && (BatchLaunchFlag.value == "Y")){
  BriefDescription.value = this.value;
  this.value = "";
}

        }
	}
}
/**
 * @function faculty_assigned_time_agreement_faculty_assigned_time_agreement.generated_ProjectDescription_init1
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
faculty_assigned_time_agreement_faculty_assigned_time_agreement.generated_ProjectDescription_init1 = function (scope) {
    with(this) {
        with(scope) {
            if(StageIndicator.value === null || StageIndicator.value == "ToFaculty"){
  this.mandatory=true;
}else{
  this.mandatory=false;
}
        }
	}
}
/**
 * @function faculty_assigned_time_agreement_faculty_assigned_time_agreement.generated_FactEvaluationSummary_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
faculty_assigned_time_agreement_faculty_assigned_time_agreement.generated_FactEvaluationSummary_init0 = function (scope) {
    with(this) {
        with(scope) {
            if (StageIndicator.value === null) {
    $.ajax({
        type: 'GET',
        url: "/bin/getLoggedUserId",
        dataType: 'json',
        success: function(myresopnse) {
            //  gifModal.style.display = "block";     
            workflow_initiator.value = myresopnse.userId;
        }
    });
}
        }
	}
}
/**
 * @function faculty_assigned_time_agreement_faculty_assigned_time_agreement.generated_FactEvaluationSummary_init1
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
faculty_assigned_time_agreement_faculty_assigned_time_agreement.generated_FactEvaluationSummary_init1 = function (scope) {
    with(this) {
        with(scope) {
            if (StageIndicator.value == "ToEvalFaculty") {
  this.mandatory = true;
}else{
  this.mandatory = false;
}
        }
	}
}
/**
 * @function faculty_assigned_time_agreement_faculty_assigned_time_agreement.generated_DeptCooCB_valueCommit0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
faculty_assigned_time_agreement_faculty_assigned_time_agreement.generated_DeptCooCB_valueCommit0 = function (scope) {
    with(this) {
        with(scope) {
            if (StageIndicator.value == "ToDean") {
    if (this.value == 1) {
       /* var dateString = new Date().toLocaleString("en-US", {
            timeZone: (Intl.DateTimeFormat().resolvedOptions().timeZone)
        }).replace(/[^ -~]/g, ' ');
        var dateObject = new Date(dateString);
        var curyear = dateObject.getFullYear();
        var curyearMonth = dateObject.getMonth() + 1;
        var curyearDay = dateObject.getDate();
        var d = (curyear + "-" + curyearMonth + "-" + curyearDay);*/
        DeanDate.value = getDateforAdaptiveForm();
        DeanDate.enabled = false;
        $.ajax({
            type: 'GET',
            url: "/bin/getLoggedUserDetails",
            dataType: 'json',
            success: function(myresopnse) {
                var userValue = myresopnse.userName;
                DeanSignature.value = userValue;
             // DeanDate.value = myresopnse[0].SERVER_DATE;
                DeanPrintName.value = userValue;
            },
            error: function(error) {
                alert("error block=" + error);
            }
        });
        DeanSignature.enabled = false;
        DeanPrintName.enabled = false;
    } else {
        DeanSignature.value = "";
        DeanDate.value = "";
        DeanPrintName.value = "";
    }
}
        }
	}
}
/**
 * @function faculty_assigned_time_agreement_faculty_assigned_time_agreement.generated_DeanPrintName_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
faculty_assigned_time_agreement_faculty_assigned_time_agreement.generated_DeanPrintName_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.enabled=false;
        }
	}
}
/**
 * @function faculty_assigned_time_agreement_faculty_assigned_time_agreement.generated_DeanSignature_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
faculty_assigned_time_agreement_faculty_assigned_time_agreement.generated_DeanSignature_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.enabled=false;
        }
	}
}
/**
 * @function faculty_assigned_time_agreement_faculty_assigned_time_agreement.generated_DeanDate_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
faculty_assigned_time_agreement_faculty_assigned_time_agreement.generated_DeanDate_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.enabled = false;
        }
	}
}
/**
 * @function faculty_assigned_time_agreement_faculty_assigned_time_agreement.generated_ChairCB_valueCommit0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
faculty_assigned_time_agreement_faculty_assigned_time_agreement.generated_ChairCB_valueCommit0 = function (scope) {
    with(this) {
        with(scope) {
            if (StageIndicator.value == "ToChair") {
    if (this.value == 1) {
     /*   var dateString = new Date().toLocaleString("en-US", {
            timeZone: (Intl.DateTimeFormat().resolvedOptions().timeZone)
        }).replace(/[^ -~]/g, ' ');
        var dateObject = new Date(dateString);
        var curyear = dateObject.getFullYear();
        var curyearMonth = dateObject.getMonth() + 1;
        var curyearDay = dateObject.getDate();
        var d = (curyear + "-" + curyearMonth + "-" + curyearDay);*/
        Chair1Date.value = getDateforAdaptiveForm();
        Chair1Date.enabled = false;
        $.ajax({
            type: 'GET',
            url: "/bin/getLoggedUserDetails",
            dataType: 'json',
            success: function(myresopnse) {
                var userValue = myresopnse.userName;
                Chair1Signature.value = userValue;
             // Chair1Date.value = myresopnse[0].SERVER_DATE;
                Chair1PrintName.value = userValue;
            },
            error: function(error) {
                alert("error block=" + error);
            }
        });
        Chair1Signature.enabled = false;
        Chair1PrintName.enabled = false;
    } else {
        Chair1Signature.value = "";
        Chair1Date.value = "";
        Chair1PrintName.value = "";
    }
}
        }
	}
}
/**
 * @function faculty_assigned_time_agreement_faculty_assigned_time_agreement.generated_Chair1PrintName_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
faculty_assigned_time_agreement_faculty_assigned_time_agreement.generated_Chair1PrintName_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.enabled=false;
        }
	}
}
/**
 * @function faculty_assigned_time_agreement_faculty_assigned_time_agreement.generated_Chair1Signature_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
faculty_assigned_time_agreement_faculty_assigned_time_agreement.generated_Chair1Signature_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.enabled=false;
        }
	}
}
/**
 * @function faculty_assigned_time_agreement_faculty_assigned_time_agreement.generated_Chair1Date_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
faculty_assigned_time_agreement_faculty_assigned_time_agreement.generated_Chair1Date_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.enabled = false;
        }
	}
}
/**
 * @function faculty_assigned_time_agreement_faculty_assigned_time_agreement.generated_FacultyCB_valueCommit0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
faculty_assigned_time_agreement_faculty_assigned_time_agreement.generated_FacultyCB_valueCommit0 = function (scope) {
    with(this) {
        with(scope) {
            if (StageIndicator.value === null || StageIndicator.value == "ToFaculty") {
    if (this.value == 1) {
     /*   var dateString = new Date().toLocaleString("en-US", {
            timeZone: (Intl.DateTimeFormat().resolvedOptions().timeZone)
        }).replace(/[^ -~]/g, ' ');
        var dateObject = new Date(dateString);
        var curyear = dateObject.getFullYear();
        var curyearMonth = dateObject.getMonth() + 1;
        var curyearDay = dateObject.getDate();
        var d = (curyear + "-" + curyearMonth + "-" + curyearDay);*/
        Faculty1Date.value = getDateforAdaptiveForm();

        Faculty1Date.enabled = false;
        $.ajax({
            type: 'GET',
            url: "/bin/getLoggedUserDetails",
            dataType: 'json',
            success: function(myresopnse) {
                var userValue = myresopnse.userName;
                Faculty1Signature.value = FirstName.value + " " + LastName.value;
                Faculty1PrintName.value = FirstName.value + " " + LastName.value;
            },
            error: function(error) {
                alert("error block=" + error);
            }
        });
        Faculty1Signature.enabled = false;
        Faculty1PrintName.enabled = false;
    } else {
        Faculty1Signature.value = "";
        Faculty1Date.value = "";
        Faculty1PrintName.value = "";
    }
}
        }
	}
}
/**
 * @function faculty_assigned_time_agreement_faculty_assigned_time_agreement.generated_Faculty1PrintName_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
faculty_assigned_time_agreement_faculty_assigned_time_agreement.generated_Faculty1PrintName_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.enabled=false;
        }
	}
}
/**
 * @function faculty_assigned_time_agreement_faculty_assigned_time_agreement.generated_Faculty1Signature_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
faculty_assigned_time_agreement_faculty_assigned_time_agreement.generated_Faculty1Signature_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.enabled=false;
        }
	}
}
/**
 * @function faculty_assigned_time_agreement_faculty_assigned_time_agreement.generated_Faculty1Date_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
faculty_assigned_time_agreement_faculty_assigned_time_agreement.generated_Faculty1Date_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.enabled = false;
        }
	}
}
/**
 * @function faculty_assigned_time_agreement_faculty_assigned_time_agreement.generated_InitiatorCB1_valueCommit0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
faculty_assigned_time_agreement_faculty_assigned_time_agreement.generated_InitiatorCB1_valueCommit0 = function (scope) {
    with(this) {
        with(scope) {
            if (StageIndicator.value === null) {
    if (this.value == 1) {
        if (Initiator1Date.value === null) {
            Initiator1Date.enabled = false;
            $.ajax({
                /*type: 'GET',
                url: "/bin/getEvaluationFormData",
                data: {
                    action: "EMP_DETAILS"
                },*/
                url: window.location.origin + "/bin/fullertonProxy",
                type: 'GET',
                data: {
                    path: "getEvaluationFormData",
                    action: "EMP_DETAILS"
                },
                dataType: 'json',
                success: function(myresopnse) {
                    var userValue = myresopnse[0].EMP_NAME;
                    Initiator1Signature.value = userValue;
                    Initiator1Date.value = myresopnse[0].SERVER_DATE;
                    Initiator1PrintName.value = userValue;
                },
                error: function(error) {
                    alert("error block=" + error);
                }
            });
        }
    } else {
        Initiator1Date.value = "";
        Initiator1Signature.value = "";
        Initiator1PrintName.value = "";
    }
}
        }
	}
}
/**
 * @function faculty_assigned_time_agreement_faculty_assigned_time_agreement.generated_Initiator1PrintName_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
faculty_assigned_time_agreement_faculty_assigned_time_agreement.generated_Initiator1PrintName_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.enabled=false;
        }
	}
}
/**
 * @function faculty_assigned_time_agreement_faculty_assigned_time_agreement.generated_Initiator1Signature_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
faculty_assigned_time_agreement_faculty_assigned_time_agreement.generated_Initiator1Signature_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.enabled=false;
        }
	}
}
/**
 * @function faculty_assigned_time_agreement_faculty_assigned_time_agreement.generated_Initiator1Date_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
faculty_assigned_time_agreement_faculty_assigned_time_agreement.generated_Initiator1Date_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.enabled = false;
        }
	}
}
/**
 * @function faculty_assigned_time_agreement_faculty_assigned_time_agreement.generated_AdditionalReviewerCB_valueCommit0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
faculty_assigned_time_agreement_faculty_assigned_time_agreement.generated_AdditionalReviewerCB_valueCommit0 = function (scope) {
    with(this) {
        with(scope) {
            if (StageIndicator.value === null || StageIndicator.value == "ToAdditionalReviewer") {
    if (this.value == 1) {
     /*   var dateString = new Date().toLocaleString("en-US", {
            timeZone: (Intl.DateTimeFormat().resolvedOptions().timeZone)
        }).replace(/[^ -~]/g, ' ');
        var dateObject = new Date(dateString);
        var curyear = dateObject.getFullYear();
        var curyearMonth = dateObject.getMonth() + 1;
        var curyearDay = dateObject.getDate();
        var d = (curyear + "-" + curyearMonth + "-" + curyearDay);*/
        AdditionalReviewerSignatureDate.value = getDateforAdaptiveForm();
        AdditionalReviewerSignatureDate.enabled = false;
        $.ajax({
            type: 'GET',
            url: "/bin/getLoggedUserDetails",
            dataType: 'json',
            success: function(myresopnse) {
                var userValue = myresopnse.userName;
                AdditionalReviewerSignatureName.value = userValue;
                AdditionalReviewerSignature.value = userValue;
            },
            error: function(error) {
                alert("error block=" + error);
            }
        });
        AdditionalReviewerSignatureName.enabled = false;
        AdditionalReviewerSignature.enabled = false;
    } else {
        AdditionalReviewerSignatureName.value = "";
        AdditionalReviewerSignatureDate.value = "";
        AdditionalReviewerSignature.value = "";
    }
}
        }
	}
}
/**
 * @function faculty_assigned_time_agreement_faculty_assigned_time_agreement.generated_AdditionalReviewerSignatureName_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
faculty_assigned_time_agreement_faculty_assigned_time_agreement.generated_AdditionalReviewerSignatureName_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.enabled = false;
        }
	}
}
/**
 * @function faculty_assigned_time_agreement_faculty_assigned_time_agreement.generated_AdditionalReviewerSignature_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
faculty_assigned_time_agreement_faculty_assigned_time_agreement.generated_AdditionalReviewerSignature_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.enabled = false;
        }
	}
}
/**
 * @function faculty_assigned_time_agreement_faculty_assigned_time_agreement.generated_AdditionalReviewerSignatureDate_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
faculty_assigned_time_agreement_faculty_assigned_time_agreement.generated_AdditionalReviewerSignatureDate_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.enabled = false;
        }
	}
}
/**
 * @function faculty_assigned_time_agreement_faculty_assigned_time_agreement.generated_Faculty2CB_valueCommit0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
faculty_assigned_time_agreement_faculty_assigned_time_agreement.generated_Faculty2CB_valueCommit0 = function (scope) {
    with(this) {
        with(scope) {
            if (StageIndicator.value == "ToEvalFaculty") {
    if (this.value == 1) {
     /*   var dateString = new Date().toLocaleString("en-US", {
            timeZone: (Intl.DateTimeFormat().resolvedOptions().timeZone)
        }).replace(/[^ -~]/g, ' ');
        var dateObject = new Date(dateString);
        var curyear = dateObject.getFullYear();
        var curyearMonth = dateObject.getMonth() + 1;
        var curyearDay = dateObject.getDate();
        var d = (curyear + "-" + curyearMonth + "-" + curyearDay);*/
        Faculty2Date.value = getDateforAdaptiveForm();
        Faculty2Date.enabled = false;
        $.ajax({
            type: 'GET',
            url: "/bin/getLoggedUserDetails",
            dataType: 'json',
            success: function(myresopnse) {
                var userValue = myresopnse.userName;
                Faculty2Signature.value = userValue;
                // Faculty2Date.value = myresopnse[0].SERVER_DATE;
                Faculty2PrintName.value = userValue;
            },
            error: function(error) {
                alert("error block=" + error);
            }
        });
        Faculty2Signature.enabled = false;
        Faculty2PrintName.enabled = false;
    } else {
        Faculty2Signature.value = "";
        Faculty2Date.value = "";
        Faculty2PrintName.value = "";
    }
}
        }
	}
}
/**
 * @function faculty_assigned_time_agreement_faculty_assigned_time_agreement.generated_Faculty2PrintName_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
faculty_assigned_time_agreement_faculty_assigned_time_agreement.generated_Faculty2PrintName_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.enabled=false;
        }
	}
}
/**
 * @function faculty_assigned_time_agreement_faculty_assigned_time_agreement.generated_Faculty2Signature_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
faculty_assigned_time_agreement_faculty_assigned_time_agreement.generated_Faculty2Signature_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.enabled=false;
        }
	}
}
/**
 * @function faculty_assigned_time_agreement_faculty_assigned_time_agreement.generated_Faculty2Date_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
faculty_assigned_time_agreement_faculty_assigned_time_agreement.generated_Faculty2Date_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.enabled = false;
        }
	}
}
/**
 * @function faculty_assigned_time_agreement_faculty_assigned_time_agreement.generated_ChairCB2_valueCommit0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
faculty_assigned_time_agreement_faculty_assigned_time_agreement.generated_ChairCB2_valueCommit0 = function (scope) {
    with(this) {
        with(scope) {
            if (StageIndicator.value == "ToEvalChair") {
    if (this.value == 1) {
       /* var dateString = new Date().toLocaleString("en-US", {
            timeZone: (Intl.DateTimeFormat().resolvedOptions().timeZone)
        }).replace(/[^ -~]/g, ' ');
        var dateObject = new Date(dateString);
        var curyear = dateObject.getFullYear();
        var curyearMonth = dateObject.getMonth() + 1;
        var curyearDay = dateObject.getDate();
        var d = (curyear + "-" + curyearMonth + "-" + curyearDay); */
        Chair2Date.value = getDateforAdaptiveForm();
        Chair2Date.enabled = false;
        $.ajax({
            type: 'GET',
            url: "/bin/getLoggedUserDetails",
            dataType: 'json',
            success: function(myresopnse) {
                var userValue = myresopnse.userName;
                Chair2Signature.value = userValue;
             // Chair2Date.value = myresopnse[0].SERVER_DATE;
                Chair2PrintName.value = userValue;
            },
            error: function(error) {
                alert("error block=" + error);
            }
        });
        Chair2Signature.enabled = false;
        Chair2PrintName.enabled = false;
    } else {
        Chair2Signature.value = "";
        Chair2Date.value = "";
        Chair2PrintName.value = "";
    }
}
        }
	}
}
/**
 * @function faculty_assigned_time_agreement_faculty_assigned_time_agreement.generated_Chair2PrintName_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
faculty_assigned_time_agreement_faculty_assigned_time_agreement.generated_Chair2PrintName_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.enabled=false;
        }
	}
}
/**
 * @function faculty_assigned_time_agreement_faculty_assigned_time_agreement.generated_Chair2Signature_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
faculty_assigned_time_agreement_faculty_assigned_time_agreement.generated_Chair2Signature_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.enabled=false;
        }
	}
}
/**
 * @function faculty_assigned_time_agreement_faculty_assigned_time_agreement.generated_Chair2Date_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
faculty_assigned_time_agreement_faculty_assigned_time_agreement.generated_Chair2Date_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.enabled = false;
        }
	}
}
/**
 * @function faculty_assigned_time_agreement_faculty_assigned_time_agreement.generated_InitiatorCB2_valueCommit0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
faculty_assigned_time_agreement_faculty_assigned_time_agreement.generated_InitiatorCB2_valueCommit0 = function (scope) {
    with(this) {
        with(scope) {
            if (StageIndicator.value == "ToEvalInitiator") {
    if (this.value == 1) {
      /*  var dateString = new Date().toLocaleString("en-US", {
            timeZone: (Intl.DateTimeFormat().resolvedOptions().timeZone)
        }).replace(/[^ -~]/g, ' ');
        var dateObject = new Date(dateString);
        var curyear = dateObject.getFullYear();
        var curyearMonth = dateObject.getMonth() + 1;
        var curyearDay = dateObject.getDate();
        var d = (curyear + "-" + curyearMonth + "-" + curyearDay);*/
        Initiator2Date.value = getDateforAdaptiveForm();
        Initiator2Date.enabled = false;
        $.ajax({
            type: 'GET',
            url: "/bin/getLoggedUserDetails",
            dataType: 'json',
            success: function(myresopnse) {
                var userValue = myresopnse.userName;
                Initiator2Signature.value = userValue;
                //     Initiator2Date.value = myresopnse[0].SERVER_DATE;
                Initiator2PrintName.value = userValue;
            },
            error: function(error) {
                alert("error block=" + error);
            }
        });
        Initiator2Signature.enabled = false;
        Initiator2PrintName.enabled = false;
    } else {
        Initiator2Signature.value = "";
        Initiator2Date.value = "";
        Initiator2PrintName.value = "";
    }
}
        }
	}
}
/**
 * @function faculty_assigned_time_agreement_faculty_assigned_time_agreement.generated_Initiator2PrintName_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
faculty_assigned_time_agreement_faculty_assigned_time_agreement.generated_Initiator2PrintName_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.enabled=false;
        }
	}
}
/**
 * @function faculty_assigned_time_agreement_faculty_assigned_time_agreement.generated_Initiator2Signature_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
faculty_assigned_time_agreement_faculty_assigned_time_agreement.generated_Initiator2Signature_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.enabled=false;
        }
	}
}
/**
 * @function faculty_assigned_time_agreement_faculty_assigned_time_agreement.generated_Initiator2Date_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
faculty_assigned_time_agreement_faculty_assigned_time_agreement.generated_Initiator2Date_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.enabled = false;
        }
	}
}
/**
 * @function faculty_assigned_time_agreement_faculty_assigned_time_agreement.generated_AdditionalReviewerCB2_valueCommit0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
faculty_assigned_time_agreement_faculty_assigned_time_agreement.generated_AdditionalReviewerCB2_valueCommit0 = function (scope) {
    with(this) {
        with(scope) {
            if (StageIndicator.value === null || StageIndicator.value == "ToEvalAdditionalReviewer") {
    if (this.value == 1) {
     /*   var dateString = new Date().toLocaleString("en-US", {
            timeZone: (Intl.DateTimeFormat().resolvedOptions().timeZone)
        }).replace(/[^ -~]/g, ' ');
        var dateObject = new Date(dateString);
        var curyear = dateObject.getFullYear();
        var curyearMonth = dateObject.getMonth() + 1;
        var curyearDay = dateObject.getDate();
        var d = (curyear + "-" + curyearMonth + "-" + curyearDay); */
        AdditionalReviewer2SignatureDate.value = getDateforAdaptiveForm();
        AdditionalReviewer2SignatureDate.enabled = false;
        $.ajax({
            type: 'GET',
            url: "/bin/getLoggedUserDetails",
            dataType: 'json',
            success: function(myresopnse) {
                var userValue = myresopnse.userName;
                AdditionalReviewer2Signature.value = userValue;
                AdditionalReviewer2SignatureName.value = userValue;
            },
            error: function(error) {
                alert("error block=" + error);
            }
        });
        AdditionalReviewer2SignatureName.enabled = false;
        AdditionalReviewer2Signature.enabled = false;
    } else {
        AdditionalReviewer2Signature.value = "";
        AdditionalReviewer2SignatureDate.value = "";
        AdditionalReviewer2SignatureName.value = "";
    }
}
        }
	}
}
/**
 * @function faculty_assigned_time_agreement_faculty_assigned_time_agreement.generated_AdditionalReviewer2SignatureName_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
faculty_assigned_time_agreement_faculty_assigned_time_agreement.generated_AdditionalReviewer2SignatureName_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.enabled = false;
        }
	}
}
/**
 * @function faculty_assigned_time_agreement_faculty_assigned_time_agreement.generated_AdditionalReviewer2Signature_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
faculty_assigned_time_agreement_faculty_assigned_time_agreement.generated_AdditionalReviewer2Signature_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.enabled = false;
        }
	}
}
/**
 * @function faculty_assigned_time_agreement_faculty_assigned_time_agreement.generated_AdditionalReviewer2SignatureDate_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
faculty_assigned_time_agreement_faculty_assigned_time_agreement.generated_AdditionalReviewer2SignatureDate_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.enabled = false;
        }
	}
}
/**
 * @function faculty_assigned_time_agreement_faculty_assigned_time_agreement.generated_FirstName_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
faculty_assigned_time_agreement_faculty_assigned_time_agreement.generated_FirstName_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.enabled=false;
        }
	}
}
/**
 * @function faculty_assigned_time_agreement_faculty_assigned_time_agreement.generated_LastName_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
faculty_assigned_time_agreement_faculty_assigned_time_agreement.generated_LastName_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.enabled=false;
        }
	}
}
/**
 * @function faculty_assigned_time_agreement_faculty_assigned_time_agreement.generated_InitiatorFlag_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
faculty_assigned_time_agreement_faculty_assigned_time_agreement.generated_InitiatorFlag_init0 = function (scope) {
    with(this) {
        with(scope) {
            	
this.enabled=false;
        }
	}
}
/**
 * @function faculty_assigned_time_agreement_faculty_assigned_time_agreement.generated_DeptId_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
faculty_assigned_time_agreement_faculty_assigned_time_agreement.generated_DeptId_init0 = function (scope) {
    with(this) {
        with(scope) {
            	this.enabled=false;
        }
	}
}
/**
 * @function faculty_assigned_time_agreement_faculty_assigned_time_agreement.generated_DeptId_valueCommit0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
faculty_assigned_time_agreement_faculty_assigned_time_agreement.generated_DeptId_valueCommit0 = function (scope) {
    with(this) {
        with(scope) {
            if (StageIndicator.value === null) {
    var dept_id = this.value;
    $.ajax({
        /*type: 'GET',
        url: "/bin/getChairDeanInfo",
        data: {
            dept_id: dept_id
        },*/
        url: window.location.origin + "/bin/fullertonProxy",
        type: 'GET',
        data: {
            path: "getChairDeanInfo",
            dept_id: dept_id
        },
        dataType: 'json',
        success: function(chairInfoResult) {
            if (chairInfoResult.length !== 0) {
                ChairUserID.value = chairInfoResult[0].CHAIR_USERID;
                ChairEmail.value = chairInfoResult[0].CHAIR_EMAIL;
                HiddenChairName.value = chairInfoResult[0].CHAIR_NAME;
            }
        }
    });
}
        }
	}
}
/**
 * @function faculty_assigned_time_agreement_faculty_assigned_time_agreement.generated_FulCollege_valueCommit0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
faculty_assigned_time_agreement_faculty_assigned_time_agreement.generated_FulCollege_valueCommit0 = function (scope) {
    with(this) {
        with(scope) {
            if (StageIndicator.value === null) {
    $.ajax({
        /*type: 'GET',
        url: "/bin/getPreRetirementData",
        data: {
            fulCollege: this.value,
            action: "PR_DEAN_DATA"
        },*/
        url: window.location.origin + "/bin/fullertonProxy",
        type: 'GET',
        data: {
            path: "getPreRetirementData",
            fulCollege: this.value,
            action: "PR_DEAN_DATA"
        },
        dataType: 'json',
        success: function(myresponse) {
            DeanUserID.value = myresponse[0].EMP_USERID;
            HiddenDeanName.value = myresponse[0].EMPNAME;
            DeanEmail.value = myresponse[0].EMP_EMAIL;
        }
    });
}
        }
	}
}
/**
 * @function faculty_assigned_time_agreement_faculty_assigned_time_agreement.generated_workflow_initiator_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
faculty_assigned_time_agreement_faculty_assigned_time_agreement.generated_workflow_initiator_init0 = function (scope) {
    with(this) {
        with(scope) {
            if (StageIndicator.value === null) {
    $.ajax({
        type: 'GET',
        url: "/bin/getLoggedUserId",
        dataType: 'json',
        success: function(myresopnse) {
            //  gifModal.style.display = "block";    
            workflow_initiator.value = myresopnse.userId;
        }
    });
}
        }
	}
}
/**
 * @function faculty_assigned_time_agreement_faculty_assigned_time_agreement.generated_EmailSubject_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
faculty_assigned_time_agreement_faculty_assigned_time_agreement.generated_EmailSubject_init0 = function (scope) {
    with(this) {
        with(scope) {
            if(BatchLaunchFlag.value == "Y"){
  this.value = "Faculty Assigned Time Agreement - " + FirstName.value + " " + LastName.value + " - " + CWID.value;
}
        }
	}
}
/**
 * @function faculty_assigned_time_agreement_faculty_assigned_time_agreement.generated_StartTermDate_valueCommit0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
faculty_assigned_time_agreement_faculty_assigned_time_agreement.generated_StartTermDate_valueCommit0 = function (scope) {
    with(this) {
        with(scope) {
            if (StageIndicator.value === null) {
    if (CWID.value !== null && StartTerm.value !== null && EndTerm.value !== null) {
        var cwid = CWID.value;
        var startTerm = StartTerm.value;
        var endTerm = EndTerm.value;
        $.ajax({
            /*type: 'GET',
            url: "/bin/facultyAgreementServlet",
            data: {
                CWID: cwid,
                START_TERM: startTerm,
                END_TERM: endTerm,
                action: "FACULTY_AGREEMENT_DATA"
            },*/
            url: window.location.origin + "/bin/fullertonProxy",
            type: 'GET',
            data: {
                path: "facultyAgreementServlet",
                CWID: cwid,
                START_TERM: startTerm,
                END_TERM: endTerm,
                action: "FACULTY_AGREEMENT_DATA"
            },
            dataType: 'json',
            success: function(response) {
                if (response.length >= 1) {
                    showErrorModal("Alert !", "You already submitted the form");
                    submit1600234699256.enabled = false;
                }
            },
            error: function(error) {
                alert("error block=" + error);
            }
        });
    }
}
        }
	}
}
/**
 * @function faculty_assigned_time_agreement_faculty_assigned_time_agreement.generated_EndTermDate_valueCommit0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
faculty_assigned_time_agreement_faculty_assigned_time_agreement.generated_EndTermDate_valueCommit0 = function (scope) {
    with(this) {
        with(scope) {
            if (StageIndicator.value === null) {
    if (CWID.value !== null && StartTerm.value !== null && EndTerm.value !== null) {
        var cwid = CWID.value;
        var startTerm = StartTerm.value;
        var endTerm = EndTerm.value;
        $.ajax({
            /*type: 'GET',
            url: "/bin/facultyAgreementServlet",
            data: {
                CWID: cwid,
                START_TERM: startTerm,
                END_TERM: endTerm,
                action: "FACULTY_AGREEMENT_DATA"
            },*/
            url: window.location.origin + "/bin/fullertonProxy",
            type: 'GET',
            data: {
                path: "facultyAgreementServlet",
                CWID: cwid,
                START_TERM: startTerm,
                END_TERM: endTerm,
                action: "FACULTY_AGREEMENT_DATA"
            },
            dataType: 'json',
            success: function(response) {
                if (response.length >= 1) {
                    showErrorModal("Alert !", "You already submitted the form");
                    submit1600234699256.enabled = false;
                }
            },
            error: function(error) {
                alert("error block=" + error);
            }
        });
    }
}
        }
	}
}
/**
 * @function faculty_assigned_time_agreement_faculty_assigned_time_agreement.generated_InitiatedDate_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
faculty_assigned_time_agreement_faculty_assigned_time_agreement.generated_InitiatedDate_init0 = function (scope) {
    with(this) {
        with(scope) {
            if (StageIndicator.value === null) {
    this.enabled = false;
   /* var dateString = new Date().toLocaleString("en-US", {
        timeZone: (Intl.DateTimeFormat().resolvedOptions().timeZone)
    }).replace(/[^ -~]/g, ' ');
    var dateObject = new Date(dateString);
    var curyear = dateObject.getFullYear();
    var curyearMonth = dateObject.getMonth() + 1;
    var curyearDay = dateObject.getDate();
    var d = (curyear + "-" + curyearMonth + "-" + curyearDay);*/
    this.value = getDateforAdaptiveForm();
}
        }
	}
}
/**
 * @function faculty_assigned_time_agreement_faculty_assigned_time_agreement.generated_generateDOR_click0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
faculty_assigned_time_agreement_faculty_assigned_time_agreement.generated_generateDOR_click0 = function (scope) {
    with(this) {
        with(scope) {
            
     getPdf();


function getPdf() {
    console.log("in view pdf");
    window.guideBridge.getDataXML({
        success: function(result) {
            var jsonData = new FormData();
            console.log("xml=" + result.data);
            jsonData.append('data', result.data.replace(/&amp;/g, 'and'));
            jsonData.append('formPath', '/content/forms/af/faculty-assigned-time-agreement/faculty-assigned-time-agreement');
            //jsonData.append('fileName', FirstName.value + "_" + LastName.value + "(" + EmplId.value + ")" + "_" + Date.now());
            jsonData.append('fileName', FirstName.value + "_"+LastName.value+ "_" + Date.now());
            console.log("jsonData: " + jsonData);
            var xhr = new XMLHttpRequest();
            xhr.open('POST', '/bin/getDoR', true);
            xhr.responseType = 'blob';
            xhr.send(jsonData);
            xhr.onload = function() {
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
                            blob = new File([this.response], filename, {
                                type: type
                            });
                        } catch (e) {
                            /* Edge */ }
                    }
                    if (typeof blob === 'undefined') {
                        blob = new Blob([this.response], {
                            type: type
                        });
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
                        setTimeout(function() {
                            URL.revokeObjectURL(downloadUrl);
                        }, 100); // cleanup
                    }
                }
            setFundSourceOptions();
			};
        },
        error: function(guideResultObject) {
            console.log("got error");
        },
        guideState: null,
        boundData: true
    });
}
function setFundSourceOptions(){
  for (k = 0; k < count; k++) {
            var fundPrgResult = JSON.parse(FundSourceData.value);
			if(fundPrgResult[0].CLASS_CODE.length !== 0){
            var classResult = [];
            for (var i = 0; i < fundPrgResult[0].CLASS_CODE.length; i++) {
				classResult.push(fundPrgResult[0].CLASS_CODE[i].CLASS);
            }
			FundDetails.instanceManager.instances[k].Class.items = classResult; 
            }
            if(fundPrgResult[0].FUND.length !== 0){
            var fundResult = [];
            for (var f = 0; f < fundPrgResult[0].FUND.length; f++) {              	
				fundResult.push(fundPrgResult[0].FUND[f].FUND_CODE);                
            }
			FundDetails.instanceManager.instances[k].Fund.items = fundResult; 
            }
            if(fundPrgResult[0].PROGRAM.length !== 0){
            var programResult = [];
            for (var p = 0; p < fundPrgResult[0].PROGRAM.length; p++) {
				programResult.push(fundPrgResult[0].PROGRAM[p].PROGRAM);
            }
			FundDetails.instanceManager.instances[k].Program.items = programResult; 
            }
            if(fundPrgResult[0].DEPT.length !== 0){
            var deptResult = [];
            for (var d = 0; d < fundPrgResult[0].DEPT.length; d++) {              	
				deptResult.push(fundPrgResult[0].DEPT[d].DEPTID);                
            }
			FundDetails.instanceManager.instances[k].FundDeptID.items = deptResult; 
            }	
            }
}
        }
	}
}
/**
 * @function faculty_assigned_time_agreement_faculty_assigned_time_agreement.generated_saveguidedraft1629881233615_click0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
faculty_assigned_time_agreement_faculty_assigned_time_agreement.generated_saveguidedraft1629881233615_click0 = function (scope) {
    with(this) {
        with(scope) {
            if(EmplId.value !== null){
 aftiaDescCWID.value = FirstName.value + " " + LastName.value + " "+EmplId.value ;
}
handleDraftSave(this);


        }
	}
}
/**
 * @function faculty_assigned_time_agreement_faculty_assigned_time_agreement.generated_submit1600234699256_click0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
faculty_assigned_time_agreement_faculty_assigned_time_agreement.generated_submit1600234699256_click0 = function (scope) {
    with(this) {
        with(scope) {
            if (StageIndicator.value === null) {
    if (InitiatedDate.value > EndTermDate.value) {
        showErrorModal("Alert !", "Form can't be Sumbitted after Term End Date");
    } else {
        submitAction();
    }

    function submitAction() {

        if (CWID.value !== null) {
            aftiaDescCWID.value = FirstName.value + " " + LastName.value + " " + CWID.value;
        }
      
        EmailSubject.value = "Faculty Assigned Time Agreement - " + FirstName.value + " " + LastName.value + " - " + CWID.value;
        /*var email = "yjayaram@fullerton.edu";
        FacultyEmail.value = email;
        ChairEmail.value = email;
        DeanEmail.value = email;
        InitiatorEmail.value = email;
        AdditionalReviewerEmailId.value = email;*/

        var flag = 0;
        if (flag === 0) {
            guideBridge.submit();
        }
    }
}
        }
	}
}
