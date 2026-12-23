/**
 * @function titan_card__faculty___student_form__titan_card__faculty___student_form_.generated_guideRootPanel_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
titan_card__faculty___student_form__titan_card__faculty___student_form_.generated_guideRootPanel_init0 = function (scope) {
    with(this) {
        with(scope) {
            if (StageIndicator.value === null) {
    CurrentFundsOnAccount.enabled = false;
    AdministartiveFee.enabled = false;
    FinalCheckTotal.enabled = false;
    TitanCardStaffSignaturePanel.visible = false;
    ITFinanceSignaturePanel.visible = false;
    ITAVPStaffSignaturePanel.visible = false;
    ASCStaffSignaturePanel.visible = false;
    ASCStaffSignaturePanelTwo.visible = false;
    ASCStaffSignaturePanelThree.visible = false;
    CheckRequestPanel.visible = false;
    disabledCutCopyPasteFunctionality();
}

if (StageIndicator.value == "ToTitanCardStaff") {
    StudentSignaturePanel.enabled = false;
    ITFinanceSignaturePanel.visible = false;
    ITAVPStaffSignaturePanel.visible = false;
    ASCStaffSignaturePanel.visible = false;
    ASCStaffSignaturePanelTwo.visible = false;
    ASCStaffSignaturePanelThree.visible = false;
    //ReimburseCloseTitanTenderPanel.enabled = false;
    ASCUseOnlyPanel.enabled = false;
    LastName.enabled = false;
    FirstName.enabled = false; 
    MiddleName.enabled = false;
    Cwid.enabled = false;
    CurrentFundsOnAccount.enabled = false;
    AdministartiveFee.enabled = false;
    FinalCheckTotal.enabled = false;
    //ReasonWithdrawingCB.enabled = false;
    //ReasonGraduatingCB.enabled = false;
    //ReasonLeavingEmploymentCB.enabled = false;
    //ReasonOtherCB.enabled = false;
    //ReasonOther.enabled = false;
    Email.enabled = false;
    ConfirmEmail.enabled = false;
    AdditionalComments.enabled = false;
    Street.mandatory = true;
    City.mandatory = true;
    State.mandatory = true;
    ZipCode.mandatory = true;
    PhoneNumber.mandatory = true;
}

if (StageIndicator.value == "ToITFinance") {
    StudentSignaturePanel.enabled = false;
    TitanCardStaffSignaturePanel.enabled = false;
    ITAVPStaffSignaturePanel.visible = false;
    ASCStaffSignaturePanel.visible = false;
    ASCStaffSignaturePanelTwo.visible = false;
    ASCStaffSignaturePanelThree.visible = false;
    //ReimburseCloseTitanTenderPanel.enabled = false;
    ASCUseOnlyPanel.enabled = false;
  LastName.enabled = false;
    FirstName.enabled = false; 
    MiddleName.enabled = false;
    Cwid.enabled = false;
    CurrentFundsOnAccount.enabled = false;
    AdministartiveFee.enabled = false;
    FinalCheckTotal.enabled = false;
    Email.enabled = false;
    ConfirmEmail.enabled = false;
    AdditionalComments.enabled = false;
    Street.mandatory = true;
    City.mandatory = true;
    State.mandatory = true;
    ZipCode.mandatory = true;
  
}

if (StageIndicator.value == "ToITAVPStaff") {
    StudentSignaturePanel.enabled = false;
    TitanCardStaffSignaturePanel.enabled = false;
    ITFinanceSignaturePanel.enabled = false;
    ASCStaffSignaturePanel.visible = false;
    ASCStaffSignaturePanelTwo.visible = false;
    ASCStaffSignaturePanelThree.visible = false;
    ReimburseCloseTitanTenderPanel.enabled = false;
    ASCUseOnlyPanel.enabled = false;
}

if (StageIndicator.value == "ToASCStaff") {
    StudentSignaturePanel.enabled = false;
    TitanCardStaffSignaturePanel.enabled = false;
    ITFinanceSignaturePanel.enabled = false;
    ITAVPStaffSignaturePanel.enabled = false;
    ASCStaffSignaturePanelTwo.visible = false;
    ASCStaffSignaturePanelThree.visible = false;
    ReimburseCloseTitanTenderPanel.enabled = false;
}

if (StageIndicator.value == "ToASCStaffTwo") {
    StudentSignaturePanel.enabled = false;
    TitanCardStaffSignaturePanel.enabled = false;
    ITFinanceSignaturePanel.enabled = false;
    ITAVPStaffSignaturePanel.enabled = false;
    ASCStaffSignaturePanel.enabled = false;
    ASCStaffSignaturePanelThree.visible = false;
    ReimburseCloseTitanTenderPanel.enabled = false;
}

if (StageIndicator.value == "ToASCStaffThree") {
    StudentSignaturePanel.enabled = false;
    TitanCardStaffSignaturePanel.enabled = false;
    ITFinanceSignaturePanel.enabled = false;
    ITAVPStaffSignaturePanel.enabled = false;
    ASCStaffSignaturePanel.enabled = false;
    ASCStaffSignaturePanelTwo.enabled = false;
    ReimburseCloseTitanTenderPanel.enabled = false;
}
        }
	}
}
/**
 * @function titan_card__faculty___student_form__titan_card__faculty___student_form_.generated_guideRootPanel_init1
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
titan_card__faculty___student_form__titan_card__faculty___student_form_.generated_guideRootPanel_init1 = function (scope) {
    with(this) {
        with(scope) {
            var typeFlag = "";
if (StageIndicator.value === null) {
    $.ajax({
        type: 'GET',
        url: "/bin/getLoggedUserId",
        dataType: 'json',
        success: function(response) {
            var userValue = response.userId;
           //userValue = "nvadlakunta";
            workflow_initiator.value = userValue;
           checkIfUserBelongsToGroup(userValue);
        },
        error: function(error) {
            alert("error block=" + error);
        }
    });
}

function checkIfUserBelongsToGroup(userValue){
   $.ajax({
      /*type: 'GET',
                url: "/bin/checkTheUserIsAnAuthorizableMember",
                data: {
                    userId: userValue,
                    groupId: "Titan-Card-Staff-Reviewers"
                },*/
      url: window.location.origin + "/bin/fullertonProxy",
      type: 'GET',
      data: {
                    path: "checkTheUserIsAnAuthorizableMember",
                    userId: userValue,
                    groupId: "Titan-Card-Staff-Reviewers"
                },
                dataType: 'json',
                success: function(response) {
                  var status = response.Result;
                  if (status === true) {
                     getInitiatorDetails(userValue);
                    } else {
                      submit1607673526985.enabled = false;
                      showErrorModal("Alert!", "Only Titan Card Staff can launch the form");
                    }
                }
   });
}

function getInitiatorDetails(userValue) {
    $.ajax({
        /*type: 'GET',
        url: "/bin/getTitanCardData",
        data: {
            action: "STAFF_DETAILS",
            userID: userValue
        },*/
        url: window.location.origin + "/bin/fullertonProxy",
        type: 'GET',
        data: {
            path: "getTitanCardData",
            action: "STAFF_DETAILS",
            userID: userValue
        },
        dataType: 'json',
        success: function(response) {
            if (response.length >= 1) {
               var firstName = response[0].FIRST_NAME;
                var lastName = response[0].LAST_NAME; 
              InitiatorName.value = firstName+" "+lastName; 
              InitiatorUserId.value = userValue;
              InitiatorEmailId.value = response[0].EMAILID;
            } else {
                showErrorModal("Alert!", "No matching records found");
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
 * @function titan_card__faculty___student_form__titan_card__faculty___student_form_.generated_caseId_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
titan_card__faculty___student_form__titan_card__faculty___student_form_.generated_caseId_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.enabled = false;
if (StageIndicator.value === null) {
    $.ajax({
        type: 'GET',
        url: "/bin/getCaseID",
        dataType: 'json',
        success: function(myresponse) {
            caseId.value = myresponse.CASEID;
        }
    });
}
        }
	}
}
/**
 * @function titan_card__faculty___student_form__titan_card__faculty___student_form_.generated_Cwid_valueCommit0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
titan_card__faculty___student_form__titan_card__faculty___student_form_.generated_Cwid_valueCommit0 = function (scope) {
    with(this) {
        with(scope) {
            debugger;
if (StageIndicator.value === null) {
    var cwidVal = this.value;
    if (cwidVal !== null) {
        var facultyCheck = "";
        facultyCheck = getFacultyDetails(cwidVal);
        var studentCheck = "";
        if (facultyCheck == "NoFacultyData") {
            studentCheck = getStudentDetails(cwidVal);
        }
        if ((facultyCheck == "NoFacultyData") && (studentCheck == "NoStudentData")) {
            showErrorModal("Alert!", "No matching records found");
        }
    }
}

function getStudentDetails(cwidVal) {
  var result = "";
    $.ajax({
        /*type: 'GET',
        url: "/bin/getTitanCardData",
        data: {
            action: "STUDENT_DETAILS_CWID_LOOKUP",
            cwid: cwidVal
        },*/
        url: window.location.origin + "/bin/fullertonProxy",
        type: 'GET',
        data: {
            path: "getTitanCardData",
            action: "STUDENT_DETAILS_CWID_LOOKUP",
            cwid: cwidVal
        },
        dataType: 'json',
        success: function(response) {
            debugger;
            if (response.length >= 1) {
                var studentCWID = response[0].EMPLID;
                var firstName = response[0].FIRST_NAME;
                var lastName = response[0].LAST_NAME;
                LastName.value = lastName;
                FirstName.value = firstName;
                CRRequestedByName.value = firstName + " " + lastName;
                Cwid.value = studentCWID;
               // Street.value = response[0].ADDRESS1;
               // City.value = response[0].CITY;
               // State.value = response[0].STATE;
               // ZipCode.value = response[0].POSTAL;
               // PhoneNumber.value = response[0].CELL_PHONE;
               // Email.value = response[0].PREF_EMAIL;
              result = "Student";
            } else {
                // showErrorModal("Alert!", "No matching records found");
                result = "NoStudentData";
            }
        },
        error: function(error) {
            alert("error block=" + error);
        }
    });
  return result;
}

function getFacultyDetails(cwidVal) {
  var result = "";
    $.ajax({
        /*type: 'GET',
        url: "/bin/getTitanCardData",
        data: {
            action: "STAFF_DETAILS_CWID_LOOKUP",
            cwid: cwidVal
        },*/
        url: window.location.origin + "/bin/fullertonProxy",
        type: 'GET',
        data: {
            path: "getTitanCardData",
            action: "STAFF_DETAILS_CWID_LOOKUP",
            cwid: cwidVal
        },
        dataType: 'json',
        success: function(response) {
            debugger;
            if (response.length >= 1) {
                var cWID = response[0].EMPLID;
                var firstName = response[0].FIRST_NAME;
                var lastName = response[0].LAST_NAME;
                LastName.value = lastName;
                FirstName.value = firstName;
                CRRequestedByName.value = firstName + " " + lastName;
                Cwid.value = cWID;
              //  Street.value = response[0].ADDRESS1;
              //  City.value = response[0].CITY;
              //  State.value = response[0].STATE;
              //  ZipCode.value = response[0].POSTAL;
              //  PhoneNumber.value = response[0].WORK_PHONE;
               // Email.value = response[0].EMAILID;
              result = "Faculty";

            } else {
                //   showErrorModal("Alert!", "No matching records found");
                result = "NoFacultyData";

            }
        },
        error: function(error) {
            alert("error block=" + error);
        }
    });
return result;
}
        }
	}
}
/**
 * @function titan_card__faculty___student_form__titan_card__faculty___student_form_.generated_Cwid_valueCommit1
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
titan_card__faculty___student_form__titan_card__faculty___student_form_.generated_Cwid_valueCommit1 = function (scope) {
    with(this) {
        with(scope) {
            debugger;
if (StageIndicator.value === null) {
    var cwidVal = this.value;
  var facultyCheck = ""; 
  var studentCheck = "";
  

    $.ajax({
        /*type: 'GET',
        url: "/bin/getTitanCardData",
        data: {
            action: "STAFF_DETAILS_CWID_LOOKUP",
            cwid: cwidVal
        },*/
        url: window.location.origin + "/bin/fullertonProxy",
        type: 'GET',
        data: {
            path: "getTitanCardData",
            action: "STAFF_DETAILS_CWID_LOOKUP",
            cwid: cwidVal
        },
        dataType: 'json',
        success: function(response) {
            debugger;
            if (response.length >= 1) {
                var cWID = response[0].EMPLID;
                var firstName = response[0].FIRST_NAME;
                var lastName = response[0].LAST_NAME;
                LastName.value = lastName;
                FirstName.value = firstName;
                CRRequestedByName.value = firstName + " " + lastName;
                Cwid.value = cWID;
                Street.value = response[0].ADDRESS1;
                City.value = response[0].CITY;
                State.value = response[0].STATE;
                ZipCode.value = response[0].POSTAL;
                PhoneNumber.value = response[0].WORK_PHONE;
               // Email.value = response[0].EMAILID;
              facultyCheck = "GotFacultyData";

            } else {
                //   showErrorModal("Alert!", "No matching records found");
                facultyCheck = "NoFacultyData";

            }
        },
        error: function(error) {
            alert("error block=" + error);
        }
    });

 if(facultyCheck == "NoFacultyData" || facultyCheck === ""){
    $.ajax({
        /*type: 'GET',
        url: "/bin/getTitanCardData",
        data: {
            action: "STUDENT_DETAILS_CWID_LOOKUP",
            cwid: cwidVal
        },*/
        url: window.location.origin + "/bin/fullertonProxy",
        type: 'GET',
        data: {
            path: "getTitanCardData",
            action: "STUDENT_DETAILS_CWID_LOOKUP",
            cwid: cwidVal
        },
        dataType: 'json',
        success: function(response) {
            debugger;
            if (response.length >= 1) {
                var studentCWID = response[0].EMPLID;
                var firstName = response[0].FIRST_NAME;
                var lastName = response[0].LAST_NAME;
                LastName.value = lastName;
                FirstName.value = firstName;
                CRRequestedByName.value = firstName + " " + lastName;
                Cwid.value = studentCWID;
                Street.value = response[0].ADDRESS1;
                City.value = response[0].CITY;
                State.value = response[0].STATE;
                ZipCode.value = response[0].POSTAL;
                PhoneNumber.value = response[0].CELL_PHONE;
               // Email.value = response[0].PREF_EMAIL;
              studentCheck = "GotStudentData";
            } else {
                // showErrorModal("Alert!", "No matching records found");
                studentCheck = "NoStudentData";
            }
        },
        error: function(error) {
            alert("error block=" + error);
        }
    });

}
  if(studentCheck == "NoStudentData" && facultyCheck == "NoFacultyData"){
    showErrorModal("Alert!", "No matching records found");
  }
  
}
        }
	}
}
/**
 * @function titan_card__faculty___student_form__titan_card__faculty___student_form_.generated_Cwid_valueCommit2
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
titan_card__faculty___student_form__titan_card__faculty___student_form_.generated_Cwid_valueCommit2 = function (scope) {
    with(this) {
        with(scope) {
            if (StageIndicator.value === null) {
    var cwidVal = this.value;
  if(cwidVal === null){
                    LastName.value = "";
                    FirstName.value = "";
                    Cwid.value = "";
                    Street.value = "";
                    City.value = "";
                    State.value = "";
                    ZipCode.value = "";
                    PhoneNumber.value = "";
                    Email.value = "";
                    PreferredLastName.value = "";
                    PreferredFirstName.value = "";
  }
    if (cwidVal !== null) {
        $.ajax({
            /*type: 'GET',
            url: "/bin/getTitanCardData",
            data: {
                action: "STAFF_DETAILS_CWID_LOOKUP",
                cwid: cwidVal
            },*/
            url: window.location.origin + "/bin/fullertonProxy",
            type: 'GET',
            data: {
                path: "getTitanCardData",
                action: "STAFF_DETAILS_CWID_LOOKUP",
                cwid: cwidVal
            },
            dataType: 'json',
            success: function(response) {
                if (response.length >= 1) {
                    var cWID = response[0].EMPLID;
                    var firstName = response[0].FIRST_NAME;
                    var lastName = response[0].LAST_NAME;
                    LastName.value = lastName;
                    FirstName.value = firstName;
                    PreferredLastName.value = response[0].STF_PREFERRED_LNAME;
                    PreferredFirstName.value = response[0].STF_PREFERRED_FNAME;
                    Cwid.value = cWID;
                   // Street.value = response[0].ADDRESS1;
                   // City.value = response[0].CITY;
                   // State.value = response[0].STATE;
                   // ZipCode.value = response[0].POSTAL;
                   // PhoneNumber.value = response[0].WORK_PHONE;
                    // Email.value = response[0].EMAILID;
                 //TitanCardNumber.value = response[0].Patron_Id;
                var currentFundsInAccount = response[0].Balance; 
                if(currentFundsInAccount !== null){
                  currentFundsInAccount = currentFundsInAccount/100.00;
                  CurrentFundsOnAccount.value = currentFundsInAccount;
                }
                } else {
                    $.ajax({
                        /*type: 'GET',
                        url: "/bin/getTitanCardData",
                        data: {
                            action: "STUDENT_DETAILS_CWID_LOOKUP",
                            cwid: cwidVal
                        },*/
                        url: window.location.origin + "/bin/fullertonProxy",
                        type: 'GET',
                        data: {
                            path: "getTitanCardData",
                            action: "STUDENT_DETAILS_CWID_LOOKUP",
                            cwid: cwidVal
                        },
                        dataType: 'json',
                        success: function(response) {
                            if (response.length >= 1) {
                                var studentCWID = response[0].EMPLID;
                                var firstName = response[0].FIRST_NAME;
                                var lastName = response[0].LAST_NAME;
                                LastName.value = lastName;
                                FirstName.value = firstName;
                                PreferredLastName.value = response[0].PREFERRED_LNAME;
                                PreferredFirstName.value = response[0].PREFERRED_FNAME;
                                Cwid.value = studentCWID;
                              //  Street.value = response[0].ADDRESS1;
                              //  City.value = response[0].CITY;
                              //  State.value = response[0].STATE;
                              //  ZipCode.value = response[0].POSTAL;
                              //  PhoneNumber.value = response[0].CELL_PHONE;
                                // Email.value = response[0].PREF_EMAIL;
                                //TitanCardNumber.value = response[0].Patron_Id;
                               var currentFundsInAccount = response[0].Balance; 
                               if(currentFundsInAccount !== null){
                                currentFundsInAccount = currentFundsInAccount/100.00;
                                CurrentFundsOnAccount.value = currentFundsInAccount;
                               }
                            } else {
                                LastName.value = "";
                    FirstName.value = "";
                    Street.value = "";
                    City.value = "";
                    State.value = "";
                    ZipCode.value = "";
                    PhoneNumber.value = "";
                    Email.value = "";
                    PreferredLastName.value = "";
                    PreferredFirstName.value = "";
                                showErrorModal("Alert!", "No matching records found");
                            }
                        },
                        error: function(error) {
                            alert("error block=" + error);
                        }
                    });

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
 * @function titan_card__faculty___student_form__titan_card__faculty___student_form_.generated_LastName_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
titan_card__faculty___student_form__titan_card__faculty___student_form_.generated_LastName_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.enabled = false;
        }
	}
}
/**
 * @function titan_card__faculty___student_form__titan_card__faculty___student_form_.generated_FirstName_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
titan_card__faculty___student_form__titan_card__faculty___student_form_.generated_FirstName_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.enabled = false;
        }
	}
}
/**
 * @function titan_card__faculty___student_form__titan_card__faculty___student_form_.generated_ReasonWithdrawingCB_valueCommit0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
titan_card__faculty___student_form__titan_card__faculty___student_form_.generated_ReasonWithdrawingCB_valueCommit0 = function (scope) {
    with(this) {
        with(scope) {
            if(this.value == "1"){
  ReasonGraduatingCB.value="";
ReasonLeavingEmploymentCB.value="";
ReasonOtherCB.value="";
}
        }
	}
}
/**
 * @function titan_card__faculty___student_form__titan_card__faculty___student_form_.generated_ReasonGraduatingCB_valueCommit0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
titan_card__faculty___student_form__titan_card__faculty___student_form_.generated_ReasonGraduatingCB_valueCommit0 = function (scope) {
    with(this) {
        with(scope) {
            if(this.value == "1"){
ReasonWithdrawingCB.value="";
ReasonLeavingEmploymentCB.value="";
ReasonOtherCB.value="";
}
        }
	}
}
/**
 * @function titan_card__faculty___student_form__titan_card__faculty___student_form_.generated_ReasonLeavingEmploymentCB_valueCommit0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
titan_card__faculty___student_form__titan_card__faculty___student_form_.generated_ReasonLeavingEmploymentCB_valueCommit0 = function (scope) {
    with(this) {
        with(scope) {
            if(this.value == "1"){
ReasonWithdrawingCB.value="";
ReasonGraduatingCB.value="";
ReasonOtherCB.value="";
}
        }
	}
}
/**
 * @function titan_card__faculty___student_form__titan_card__faculty___student_form_.generated_ReasonOtherCB_valueCommit0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
titan_card__faculty___student_form__titan_card__faculty___student_form_.generated_ReasonOtherCB_valueCommit0 = function (scope) {
    with(this) {
        with(scope) {
            if(StageIndicator.value === null || StageIndicator.value == "ToTitanCardStaff"){
  if(this.value == "1"){
    ReasonOther.enabled = true;
    ReasonOther.mandatory = true;
  }else{
    ReasonOther.value = "";
    ReasonOther.enabled = false;
    ReasonOther.mandatory = false;
  }
  if(this.value == "1"){
ReasonWithdrawingCB.value="";
ReasonGraduatingCB.value="";
ReasonLeavingEmploymentCB.value="";
}
}
        }
	}
}
/**
 * @function titan_card__faculty___student_form__titan_card__faculty___student_form_.generated_ReasonOther_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
titan_card__faculty___student_form__titan_card__faculty___student_form_.generated_ReasonOther_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.enabled=false;
        }
	}
}
/**
 * @function titan_card__faculty___student_form__titan_card__faculty___student_form_.generated_CurrentFundsOnAccount_valueCommit0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
titan_card__faculty___student_form__titan_card__faculty___student_form_.generated_CurrentFundsOnAccount_valueCommit0 = function (scope) {
    with(this) {
        with(scope) {
            var currentFund = this.value;
var calculatedValue = currentFund*0.06;
var finalCheckTotalVal;
if(calculatedValue>5){
  AdministartiveFee.value = calculatedValue.toFixed(2);
  finalCheckTotalVal = parseFloat(currentFund)-parseFloat(calculatedValue);
  FinalCheckTotal.value = finalCheckTotalVal.toFixed(2);
}
if(calculatedValue<5){
  AdministartiveFee.value = (5).toFixed(2);
   finalCheckTotalVal = parseFloat(currentFund)-5;
  FinalCheckTotal.value = finalCheckTotalVal.toFixed(2);
}
        }
	}
}
/**
 * @function titan_card__faculty___student_form__titan_card__faculty___student_form_.generated_CheckRequestPanel_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
titan_card__faculty___student_form__titan_card__faculty___student_form_.generated_CheckRequestPanel_init0 = function (scope) {
    with(this) {
        with(scope) {
            if(StageIndicator.value == "ToTitanCardStaff"){
  CRRequestedByName.value = "Sahar Nia"; 
  CRRequestedByDeptRoomNo.value = "TitanCard/PLS 150"; 
  CRRequestedByPhone.value = "x4850";
  CRRequestedByDate.value = InitiatedDate.value;
  CRVendorPayeeFirstName.value = FirstName.value;
  CRVendorPayeeLastName.value = LastName.value;
  //CRVendorPayeeStreet.value = Street.value;
  //CRVendorPayeeCity.value = City.value;
  //CRVendorPayeeState.value = State.value;
  //CRVendorPayeeZip.value = ZipCode.value;
  CRVendorEmailAddress.value = Email.value;
  
Row1.instanceManager.instances[0].CRTableDescription.value = "Closed Acct"; 
Row1.instanceManager.instances[1].CRTableDescription.value = "Less: Greater of (6% of Total or $5)"; 
Row1.instanceManager.instances[0].CRTableProject.value = "9927"; 
Row1.instanceManager.instances[1].CRTableProject.value = "9927"; 
Row1.instanceManager.instances[0].CRTableObjectCode.value = "2025"; 
Row1.instanceManager.instances[1].CRTableObjectCode.value = "6420"; 
Row1.instanceManager.instances[0].CRTableAmount.value = CurrentFundsOnAccount.value; 
Row1.instanceManager.instances[1].CRTableAmount.value = -AdministartiveFee.value;
}

if(StageIndicator.value == "ToITFinance"){
    CRVendorPayeeStreet.value = Street.value;
    CRVendorPayeeCity.value = City.value;
    CRVendorPayeeState.value = State.value;
    CRVendorPayeeZip.value = ZipCode.value;
}

        }
	}
}
/**
 * @function titan_card__faculty___student_form__titan_card__faculty___student_form_.generated_CRRequestforServiceRB_valueCommit0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
titan_card__faculty___student_form__titan_card__faculty___student_form_.generated_CRRequestforServiceRB_valueCommit0 = function (scope) {
    with(this) {
        with(scope) {
            if(this.value == "1"){
  CRRequestForServiceDropdown.enabled = true;
  CRRequestForServiceDropdown.mandatory = true;
}else{
  CRRequestForServiceDropdown.enabled = false;
  CRRequestForServiceDropdown.mandatory = false;
  CRRequestForServiceDropdown.value = "";
}
        }
	}
}
/**
 * @function titan_card__faculty___student_form__titan_card__faculty___student_form_.generated_CRRequestForServiceDropdown_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
titan_card__faculty___student_form__titan_card__faculty___student_form_.generated_CRRequestForServiceDropdown_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.enabled = false;
        }
	}
}
/**
 * @function titan_card__faculty___student_form__titan_card__faculty___student_form_.generated_CRMailToDepartmentCB_valueCommit0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
titan_card__faculty___student_form__titan_card__faculty___student_form_.generated_CRMailToDepartmentCB_valueCommit0 = function (scope) {
    with(this) {
        with(scope) {
            if(this.value == "1"){
  CRMailToDepartmentTF.enabled = true;
}else{
  CRMailToDepartmentTF.value = "";
  CRMailToDepartmentTF.enabled = false;
}
        }
	}
}
/**
 * @function titan_card__faculty___student_form__titan_card__faculty___student_form_.generated_CRMailToDepartmentTF_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
titan_card__faculty___student_form__titan_card__faculty___student_form_.generated_CRMailToDepartmentTF_init0 = function (scope) {
    with(this) {
        with(scope) {
            if(CRMailToDepartmentCB.value == "1"){
  this.enabled = true;
}else{
  this.enabled = false;
}
        }
	}
}
/**
 * @function titan_card__faculty___student_form__titan_card__faculty___student_form_.generated_CRHoldforPickupCB_valueCommit0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
titan_card__faculty___student_form__titan_card__faculty___student_form_.generated_CRHoldforPickupCB_valueCommit0 = function (scope) {
    with(this) {
        with(scope) {
            if(this.value == "1"){
  CRHoldforPickupTF.enabled = true;
}else{
  CRHoldforPickupTF.value = "";
  CRHoldforPickupTF.enabled = false;
}
        }
	}
}
/**
 * @function titan_card__faculty___student_form__titan_card__faculty___student_form_.generated_CRHoldforPickupTF_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
titan_card__faculty___student_form__titan_card__faculty___student_form_.generated_CRHoldforPickupTF_init0 = function (scope) {
    with(this) {
        with(scope) {
            if(CRHoldforPickupCB.value == "1"){
  this.enabled = true;
}else{
  this.enabled = false;
}
        }
	}
}
/**
 * @function titan_card__faculty___student_form__titan_card__faculty___student_form_.generated_CRRushCB_valueCommit0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
titan_card__faculty___student_form__titan_card__faculty___student_form_.generated_CRRushCB_valueCommit0 = function (scope) {
    with(this) {
        with(scope) {
            if(this.value == "1"){
  CRRushDateNeeded.enabled = true;
  CRRushDateNeeded.mandatory = true;
}else{
  CRRushDateNeeded.value = "";
  CRRushDateNeeded.enabled = false;
  CRRushDateNeeded.mandatory = false;
}
        }
	}
}
/**
 * @function titan_card__faculty___student_form__titan_card__faculty___student_form_.generated_CRRushDateNeeded_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
titan_card__faculty___student_form__titan_card__faculty___student_form_.generated_CRRushDateNeeded_init0 = function (scope) {
    with(this) {
        with(scope) {
            if(CRRushCB.value == "1"){
  this.enabled = true;
}else{
  this.enabled=false;
}

        }
	}
}
/**
 * @function titan_card__faculty___student_form__titan_card__faculty___student_form_.generated_CRTableAmount_valueCommit0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
titan_card__faculty___student_form__titan_card__faculty___student_form_.generated_CRTableAmount_valueCommit0 = function (scope) {
    with(this) {
        with(scope) {
            var rowCount = Row1.instanceManager.instanceCount;
var count = 0.00;
for(var i=0; i<rowCount; i++){
  if(Row1.instanceManager.instances[i].CRTableAmount.value !== null){
    var val = Row1.instanceManager.instances[i].CRTableAmount.value;
    count = count +  parseFloat(val);
  }
}
CRTableTotalAmount.value = count;

        }
	}
}
/**
 * @function titan_card__faculty___student_form__titan_card__faculty___student_form_.generated_StudentSignatureCB_valueCommit0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
titan_card__faculty___student_form__titan_card__faculty___student_form_.generated_StudentSignatureCB_valueCommit0 = function (scope) {
    with(this) {
        with(scope) {
            if (StageIndicator.value === null) {
    if (this.value == 1) {
        $.ajax({
            type: 'GET',
            url: "/bin/getLoggedInUserDetails",
            dataType: 'json',
            success: function(myresponse) {
                var userValue = myresponse.userName;
                Signature.value = userValue;
                SignDate.value = myresponse.SERVER_DATE;
            },
            error: function(error) {
                alert("error block=" + error);
            }
        });
        Signature.enabled = false;
        SignDate.enabled = false;
    } else {
        Signature.value = "";
        SignDate.value = "";
    }
}
        }
	}
}
/**
 * @function titan_card__faculty___student_form__titan_card__faculty___student_form_.generated_Signature_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
titan_card__faculty___student_form__titan_card__faculty___student_form_.generated_Signature_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.enabled = false;
        }
	}
}
/**
 * @function titan_card__faculty___student_form__titan_card__faculty___student_form_.generated_SignDate_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
titan_card__faculty___student_form__titan_card__faculty___student_form_.generated_SignDate_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.enabled = false;
        }
	}
}
/**
 * @function titan_card__faculty___student_form__titan_card__faculty___student_form_.generated_TitanCardStaffSignatureCB_valueCommit0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
titan_card__faculty___student_form__titan_card__faculty___student_form_.generated_TitanCardStaffSignatureCB_valueCommit0 = function (scope) {
    with(this) {
        with(scope) {
            if (StageIndicator.value == "ToTitanCardStaff") {
    if (this.value == 1) {
        $.ajax({
            type: 'GET',
            url: "/bin/getLoggedInUserDetails",
            dataType: 'json',
            success: function(myresponse) {
                var userValue = myresponse.userName;
                TitanCardStaffAuthorization.value = userValue;
                TitanCardStaffAuthoriztionDate.value = myresponse.SERVER_DATE;
            },
            error: function(error) {
                alert("error block=" + error);
            }
        });
        TitanCardStaffAuthorization.enabled = false;
        TitanCardStaffAuthoriztionDate.enabled = false;
    } else {
        TitanCardStaffAuthorization.value = "";
        TitanCardStaffAuthoriztionDate.value = "";
    }
}
        }
	}
}
/**
 * @function titan_card__faculty___student_form__titan_card__faculty___student_form_.generated_TitanCardStaffAuthorization_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
titan_card__faculty___student_form__titan_card__faculty___student_form_.generated_TitanCardStaffAuthorization_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.enabled = false;
        }
	}
}
/**
 * @function titan_card__faculty___student_form__titan_card__faculty___student_form_.generated_TitanCardStaffAuthoriztionDate_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
titan_card__faculty___student_form__titan_card__faculty___student_form_.generated_TitanCardStaffAuthoriztionDate_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.enabled = false;
        }
	}
}
/**
 * @function titan_card__faculty___student_form__titan_card__faculty___student_form_.generated_ITFinanceCB_valueCommit0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
titan_card__faculty___student_form__titan_card__faculty___student_form_.generated_ITFinanceCB_valueCommit0 = function (scope) {
    with(this) {
        with(scope) {
            if (StageIndicator.value == "ToITFinance") {
    if (this.value == 1) {
        $.ajax({
            type: 'GET',
            url: "/bin/getLoggedInUserDetails",
            dataType: 'json',
            success: function(myresponse) {
                var userValue = myresponse.userName;
                CRAuthorizedNameOne.value = userValue;
                CRAuthorizedSignatureOne.value = userValue;
                CRAuthorizedSignDateOne.value = myresponse.SERVER_DATE;
            },
            error: function(error) {
                alert("error block=" + error);
            }
        });
        CRAuthorizedNameOne.enabled = false;
        CRAuthorizedSignatureOne.enabled = false;
        CRAuthorizedSignDateOne.enabled = false;
    } else {
        CRAuthorizedNameOne.value = "";
        CRAuthorizedSignatureOne.value = "";
        CRAuthorizedSignDateOne.enabled = "";
    }
}
        }
	}
}
/**
 * @function titan_card__faculty___student_form__titan_card__faculty___student_form_.generated_CRAuthorizedNameOne_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
titan_card__faculty___student_form__titan_card__faculty___student_form_.generated_CRAuthorizedNameOne_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.enabled = false;
        }
	}
}
/**
 * @function titan_card__faculty___student_form__titan_card__faculty___student_form_.generated_CRAuthorizedSignatureOne_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
titan_card__faculty___student_form__titan_card__faculty___student_form_.generated_CRAuthorizedSignatureOne_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.enabled = false;
        }
	}
}
/**
 * @function titan_card__faculty___student_form__titan_card__faculty___student_form_.generated_CRAuthorizedSignDateOne_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
titan_card__faculty___student_form__titan_card__faculty___student_form_.generated_CRAuthorizedSignDateOne_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.enabled = false;
        }
	}
}
/**
 * @function titan_card__faculty___student_form__titan_card__faculty___student_form_.generated_ItAVPStaffSignatureCB_valueCommit0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
titan_card__faculty___student_form__titan_card__faculty___student_form_.generated_ItAVPStaffSignatureCB_valueCommit0 = function (scope) {
    with(this) {
        with(scope) {
            if (StageIndicator.value == "ToITAVPStaff") {
    if (this.value == 1) {
        $.ajax({
            type: 'GET',
            url: "/bin/getLoggedInUserDetails",
            dataType: 'json',
            success: function(myresponse) {
                var userValue = myresponse.userName;
                CRAuthorizedNameTwo.value = userValue;
                CRAuthorizedSignatureTwo.value = userValue;
                CRAuthorizedSignDateTwo.value = myresponse.SERVER_DATE;
            },
            error: function(error) {
                alert("error block=" + error);
            }
        });
        CRAuthorizedNameTwo.enabled = false;
        CRAuthorizedSignatureTwo.enabled = false;
        CRAuthorizedSignDateTwo.enabled = false;
    } else {
        CRAuthorizedNameTwo.value = "";
        CRAuthorizedSignatureTwo.value = "";
        CRAuthorizedSignDateTwo.enabled = "";
    }
}
        }
	}
}
/**
 * @function titan_card__faculty___student_form__titan_card__faculty___student_form_.generated_CRAuthorizedNameTwo_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
titan_card__faculty___student_form__titan_card__faculty___student_form_.generated_CRAuthorizedNameTwo_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.enabled = false;
        }
	}
}
/**
 * @function titan_card__faculty___student_form__titan_card__faculty___student_form_.generated_CRAuthorizedSignatureTwo_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
titan_card__faculty___student_form__titan_card__faculty___student_form_.generated_CRAuthorizedSignatureTwo_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.enabled = false;
        }
	}
}
/**
 * @function titan_card__faculty___student_form__titan_card__faculty___student_form_.generated_CRAuthorizedSignDateTwo_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
titan_card__faculty___student_form__titan_card__faculty___student_form_.generated_CRAuthorizedSignDateTwo_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.enabled = false;
        }
	}
}
/**
 * @function titan_card__faculty___student_form__titan_card__faculty___student_form_.generated_ASCStaffSignatureCB_valueCommit0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
titan_card__faculty___student_form__titan_card__faculty___student_form_.generated_ASCStaffSignatureCB_valueCommit0 = function (scope) {
    with(this) {
        with(scope) {
            if (StageIndicator.value == "ToASCStaff") {
    if (this.value == 1) {
        $.ajax({
            type: 'GET',
            url: "/bin/getLoggedInUserDetails",
            dataType: 'json',
            success: function(myresponse) {
                var userValue = myresponse.userName;
                CRApprovedBy.value = userValue;
                CRApprovedByDate.value = myresponse.SERVER_DATE;
                CRASCAuditedBy.value = userValue;
            },
            error: function(error) {
                alert("error block=" + error);
            }
        });
        CRApprovedBy.enabled = false;
        CRApprovedByDate.enabled = false;
    } else {
        CRApprovedBy.value = "";
        CRApprovedByDate.value = "";
        CRASCAuditedBy.value = "";
    }
}
        }
	}
}
/**
 * @function titan_card__faculty___student_form__titan_card__faculty___student_form_.generated_CRApprovedBy_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
titan_card__faculty___student_form__titan_card__faculty___student_form_.generated_CRApprovedBy_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.enabled = false;
        }
	}
}
/**
 * @function titan_card__faculty___student_form__titan_card__faculty___student_form_.generated_CRApprovedByDate_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
titan_card__faculty___student_form__titan_card__faculty___student_form_.generated_CRApprovedByDate_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.enabled = false;
        }
	}
}
/**
 * @function titan_card__faculty___student_form__titan_card__faculty___student_form_.generated_ASCStaffTwoSignatureCB_valueCommit0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
titan_card__faculty___student_form__titan_card__faculty___student_form_.generated_ASCStaffTwoSignatureCB_valueCommit0 = function (scope) {
    with(this) {
        with(scope) {
            if (StageIndicator.value == "ToASCStaffTwo") {
    if (this.value == 1) {
        $.ajax({
            type: 'GET',
            url: "/bin/getLoggedInUserDetails",
            dataType: 'json',
            success: function(myresponse) {
                var userValue = myresponse.userName;
                CRApprovedBy2.value = userValue;
                CRApprovedByDate2.value = myresponse.SERVER_DATE;
            },
            error: function(error) {
                alert("error block=" + error);
            }
        });
        CRApprovedBy2.enabled = false;
        CRApprovedByDate2.enabled = false;
    } else {
        CRApprovedBy2.value = "";
        CRApprovedByDate2.value = "";
    }
}
        }
	}
}
/**
 * @function titan_card__faculty___student_form__titan_card__faculty___student_form_.generated_CRApprovedBy2_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
titan_card__faculty___student_form__titan_card__faculty___student_form_.generated_CRApprovedBy2_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.enabled = false;
        }
	}
}
/**
 * @function titan_card__faculty___student_form__titan_card__faculty___student_form_.generated_CRApprovedByDate2_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
titan_card__faculty___student_form__titan_card__faculty___student_form_.generated_CRApprovedByDate2_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.enabled = false;
        }
	}
}
/**
 * @function titan_card__faculty___student_form__titan_card__faculty___student_form_.generated_ASCStaffThreeSignatureCB_valueCommit0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
titan_card__faculty___student_form__titan_card__faculty___student_form_.generated_ASCStaffThreeSignatureCB_valueCommit0 = function (scope) {
    with(this) {
        with(scope) {
            if (StageIndicator.value == "ToASCStaffThree") {
    if (this.value == 1) {
        $.ajax({
            type: 'GET',
            url: "/bin/getLoggedInUserDetails",
            dataType: 'json',
            success: function(myresponse) {
                var userValue = myresponse.userName;
                CRApprovedBy3.value = userValue;
                CRASCApprovedBy.value = userValue;
                CRApprovedByDate3.value = myresponse.SERVER_DATE;
            },
            error: function(error) {
                alert("error block=" + error);
            }
        });
        CRApprovedBy3.enabled = false;
        CRApprovedByDate3.enabled = false;
    } else {
        CRApprovedBy3.value = "";
        CRASCApprovedBy.value = "";
        CRApprovedByDate3.value = "";
    }
}
        }
	}
}
/**
 * @function titan_card__faculty___student_form__titan_card__faculty___student_form_.generated_CRApprovedBy3_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
titan_card__faculty___student_form__titan_card__faculty___student_form_.generated_CRApprovedBy3_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.enabled = false;
        }
	}
}
/**
 * @function titan_card__faculty___student_form__titan_card__faculty___student_form_.generated_CRApprovedByDate3_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
titan_card__faculty___student_form__titan_card__faculty___student_form_.generated_CRApprovedByDate3_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.enabled = false;
        }
	}
}
/**
 * @function titan_card__faculty___student_form__titan_card__faculty___student_form_.generated_InitiatedDate_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
titan_card__faculty___student_form__titan_card__faculty___student_form_.generated_InitiatedDate_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.enabled = false;
if(StageIndicator.value === null){
	  
     /* var dateString = new Date().toLocaleString("en-US", {
		
            timeZone: (Intl.DateTimeFormat().resolvedOptions().timeZone)
        }).replace(/[^ -~]/g, '');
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
 * @function titan_card__faculty___student_form__titan_card__faculty___student_form_.generated_WorkflowInstanceID_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
titan_card__faculty___student_form__titan_card__faculty___student_form_.generated_WorkflowInstanceID_init0 = function (scope) {
    with(this) {
        with(scope) {
            if(StageIndicator.value !== null){
  	
  	var wId = localStorage.getItem("workItemId");
  	console.log("=workItemID=== " + wId);
	//if(this.value !== null){
		var instance = this.value;
  		var adobeSignDocumentName = 'TitanCard_Closed_Account_Request_Form_Adobe_Sign.pdf';		
		var requestURL = '/bin/getInboxItemDetails?action=ADOBE_SIGN_DOCUMENT_ATTACHMENT&workItemId=' + wId + '&signedDocument=' + adobeSignDocumentName + '&workflowInstanceId=' + encodeURIComponent(instance);  		
		console.log(requestURL);
  
		$.ajax({
			type: "GET",
			contentType: "application/pdf; charset=utf-8",
			url: '/bin/getTaskDetailsFromProcessingInstance?url=' + encodeURIComponent(requestURL),
			async: false,
			cache: false,
			dataType: "json",
			success: function(response) {

				if (response.length > "0") {					
					var mydiv = document.getElementById("gridView");
					mydiv.innerHTML = "";
					for (i = 0; i < response.length; i++) {						
						var jsonData = response[i];                      	
						var linkSource = ((window.location.protocol) + "//" + window.location.hostname + ':' + window.location.port) + "/bin/getTaskAttachmentFromProcessingInstance?assetPath=" + encodeURIComponent(jsonData.path);				  
                      	
						var downloadLink = document.createElement("a");
						downloadLink.id = ("a".concat(i));						
						var fName = jsonData.fileName;                      	

						downloadLink.innerText = fName;
						var para = document.createElement("p");
						para.innerText = "";
						mydiv.appendChild(para);
						mydiv.appendChild(downloadLink);
						downloadLink.href = linkSource;
						downloadLink.download = fName;
						//downloadLink.click();

					}
					var breakLine = document.createElement("p");
					breakLine.innerText = "";
					var docDiv = document.getElementById("gridView");
					docDiv.appendChild(breakLine);
				}
			},
			error: function(error) {
				console.log("error block=" + error);
			}
		});
	//}
}
        }
	}
}
/**
 * @function titan_card__faculty___student_form__titan_card__faculty___student_form_.generated_GeneratePDF_click0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
titan_card__faculty___student_form__titan_card__faculty___student_form_.generated_GeneratePDF_click0 = function (scope) {
    with(this) {
        with(scope) {
            debugger;
    getPdf();
function getPdf() {
    console.log("in view pdf");
   debugger;
    window.guideBridge.getDataXML({
        success: function(result) {
           console.log("in view pdf="+result.data);
            var jsonData = new FormData();
            jsonData.append('data', result.data.replace(/&amp;/g, 'and'));
            jsonData.append('formPath', '/content/forms/af/titan-card--faculty---student-form-/titan-card--faculty---student-form-');
            jsonData.append('fileName', FirstName.value+" "+LastName.value);          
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
 * @function titan_card__faculty___student_form__titan_card__faculty___student_form_.generated_submit1607673526985_click0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
titan_card__faculty___student_form__titan_card__faculty___student_form_.generated_submit1607673526985_click0 = function (scope) {
    with(this) {
        with(scope) {
            if(StageIndicator.value === null){
  aftiaDescCWID.value = FirstName.value+" "+LastName.value+" "+Cwid.value;
  EmailSubject.value = "TitanCard Closed Account Request Form - "+Cwid.value;
  documentNameForAdobeSign.value = "TitanCard Closed Account Request Form - "+Cwid.value;
}
/*var email = "yjayaram@fullerton.edu";
InitiatorEmailId.value = email;*/

if(Email.value != ConfirmEmail.value){
     showErrorModal("Alert!", "Emails does not match");
  	guideBridge.setFocus("guide[0].guide1[0].guideRootPanel[0].ParentPanel[0].ReimburseCloseTitanTenderPanel[0].Email[0]");
}else if(CurrentFundsOnAccount.value === null){
  showErrorModal("Alert!", "Please fill current funds on account field");
  guideBridge.setFocus("guide[0].guide1[0].guideRootPanel[0].ParentPanel[0].ReimburseCloseTitanTenderPanel[0].CurrentFundsOnAccount[0]");
} else if((FinalCheckTotal.value === null) || (FinalCheckTotal.value <= 0)){
  showErrorModal("Alert!", "Accounts closed will be charged $5 or 6% of the account balance, whichever is greater. Our records show that you have $5 or less on your TitanCard. Therefore, we won’t be able to process your request due to not having enough funds on your TitanCard. We recommend using the funds at the different locations on campus that accept TitanTender. For more information on where the TitanCard can be used, please visit our website at https://www.fullerton.edu/it/titancard/");
} else{
  guideBridge.submit();
}

 



        }
	}
}
