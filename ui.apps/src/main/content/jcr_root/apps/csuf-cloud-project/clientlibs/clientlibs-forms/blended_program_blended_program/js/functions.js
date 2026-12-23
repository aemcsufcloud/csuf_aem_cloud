/**
 * @function blended_program_blended_program.generated_guideRootPanel_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
blended_program_blended_program.generated_guideRootPanel_init0 = function (scope) {
    with(this) {
        with(scope) {
            //new
if (StageIndicator.value === null) {
    ChangeCurrentMajorToNewMajorSignaturePanel.visible = false;
    AddSecondMajorSignaturePanel.visible = false;
    DeptAdvisorPanel.visible = false;
    // DropMajorRecordsSignaturePanel.visible = false;
    RecordsOfficeUseOnlyPanel.visible = false;
  ISSPanel.visible = false;
    //SignatureCertificatePanel.visible = false;
}

if (StageIndicator.value === "ToISS") {
    ChangeCurrentMajorToNewMajorSignaturePanel.visible = false;
    AddSecondMajorSignaturePanel.visible = false;
    DeptAdvisorPanel.visible = false;
    RecordsOfficeUseOnlyPanel.visible = false;
  StudentSignaturePanel.visible = true;
  StudentSignaturePanel.enabled = false;
  ISSPanel.visible = true;
  
      if (CurrentMajorToNewMajorCHK.value !== null) {
		ChangeCurrentMajorToNewMajorPanel.visible = true;
        DoubleMajors.visible = false;
        CurrentMajorToNewMajorPanel.visible = true;
        CurrentMajorToNewMajorPanel.enabled = false;
    }  
  
   if (AddSecondMajorCHK.value !== null) {
	   DoubleMajors.visible = true;
        AddSecondMajorPanel.visible = true;
        ChangeCurrentMajorToNewMajorPanel.visible = false;
        AddSecondMajorPanel.enabled = false;
    } 
  
  if (CurrentMajorToNewMajorCHK.value !== null && AddSecondMajorCHK.value !== null) {
	  DoubleMajors.visible = true;
	  ChangeCurrentMajorToNewMajorPanel.visible = true;
        AddSecondMajorPanel.visible = true;
        AddSecondMajorPanel.enabled = false;
        CurrentMajorToNewMajorPanel.visible = true;
        CurrentMajorToNewMajorPanel.enabled = false;
    } 

}
if (StageIndicator.value === "ToDeptAdvisor") {

    DeptAdvisorPanel.visible = true;
    RecordsOfficeUseOnlyPanel.visible = false;
    StudentInformationPanel.enabled = false;
	StudentInformationPanel.visible = true;
  StudentSignaturePanel.visible = true;
  StudentSignaturePanel.enabled = false;
 

    if (CurrentMajorToNewMajorCHK.value !== null) {
		ChangeCurrentMajorToNewMajorPanel.visible = true;
        DoubleMajors.visible = false;
        CurrentMajorToNewMajorPanel.visible = true;
        CurrentMajorToNewMajorPanel.enabled = false;
    }  
  
   if (AddSecondMajorCHK.value !== null) {
	   DoubleMajors.visible = true;
        AddSecondMajorPanel.visible = true;
        ChangeCurrentMajorToNewMajorPanel.visible = false;
        AddSecondMajorPanel.enabled = false;
    } 
  
  if (CurrentMajorToNewMajorCHK.value !== null && AddSecondMajorCHK.value !== null) {
	  DoubleMajors.visible = true;
	  ChangeCurrentMajorToNewMajorPanel.visible = true;
        AddSecondMajorPanel.visible = true;
        AddSecondMajorPanel.enabled = false;
        CurrentMajorToNewMajorPanel.visible = true;
        CurrentMajorToNewMajorPanel.enabled = false;
    }  
  
  if(ISSsignatureCB.value !== null){
     ISSPanel.visible = true;
    ISSPanel.enabled = false;
  }
  else{
     ISSPanel.visible = false;
  }
}

if (StageIndicator.value == "ToChairNewMajor") {
    StudentInformationPanel.enabled = false;
    StudentCWID.enabled = false;
    StudentSignaturePanel.enabled = false;
    RecordsOfficeUseOnlyPanel.visible = false;
    DeptAdvisorPanel.visible = true;
    DeptAdvisorPanel.enabled = false;
    AddSecondMajorCHK.enabled = false;
    CurrentMajorToNewMajorCHK.enabled = false;
    RecordsOfficeUseOnlyPanel.visible = false;
  
 if(ISSsignatureCB.value !== null){
     ISSPanel.visible = true;
    ISSPanel.enabled = false;
  }
  else{
     ISSPanel.visible = false;
  }
    if (CurrentMajorToNewMajorCHK.value !== null) {
      DoubleMajors.visible = false;
        CurrentMajorToNewMajorPanel.visible = true;
        ChangeCurrentMajorToNewMajorSignaturePanel.visible = true;
        ChangeCurrentMajorToNewMajorSignaturePanel.enabled = true;
        CurrentMajorToNewMajorPanel.enabled = false;
    }  // end of the script for Tab A (New Additional Major/Concentration)
}
if (StageIndicator.value == "ToChairSecondMajor") {
    StudentInformationPanel.enabled = false;
    StudentCWID.enabled = false;
    StudentSignaturePanel.enabled = false;
    AddSecondMajorCHK.enabled = false;
    CurrentMajorToNewMajorCHK.enabled = false;
    DeptAdvisorPanel.visible = true;
    DeptAdvisorPanel.enabled = false;
    ChangeCurrentMajorToNewMajorPanel.visible = false;
    RecordsOfficeUseOnlyPanel.visible = false;

   if(ISSsignatureCB.value !== null){
     ISSPanel.visible = true;
    ISSPanel.enabled = false;
  }
  else{
     ISSPanel.visible = false;
  }

    if (AddSecondMajorCHK.value !== null) {
        AddSecondMajorPanel.visible = true;
        AddSecondMajorSignaturePanel.visible = true;
        AddSecondMajorPanel.enabled = false;
    }  // end of the script for Tab A (New Additional Major/Concentration)

    // end of the script for Tab B (Add Additional Major/Concentration)
}
if (StageIndicator.value == "ToRecords") {
    StudentInformationPanel.enabled = false;
    StudentCWID.enabled = false;
    StudentSignaturePanel.enabled = false;
    AddSecondMajorCHK.enabled = false;
    CurrentMajorToNewMajorCHK.enabled = false;
    DeptAdvisorPanel.visible = true;
    DeptAdvisorPanel.enabled = false;

   if(ISSsignatureCB.value !== null){
     ISSPanel.visible = true;
    ISSPanel.enabled = false;
  }
  else{
     ISSPanel.visible = false;
  }
    //ChangeCurrentMajorToNewMajorPanel.visible = false;

    if (CurrentMajorToNewMajorCHK.value !== null) {
      DoubleMajors.visible = false;
        ChangeCurrentMajorToNewMajorPanel.visible = true;
        ChangeCurrentMajorToNewMajorSignaturePanel.visible = true;   // FIX: was missing, caused New Major records panel to stay hidden
        ChangeCurrentMajorToNewMajorSignaturePanel.enabled = false;
        CurrentMajorToNewMajorPanel.enabled = false;
      MajorRecordsOfficeUseOnly.visible= true;
      AdditionalMajorRecordsSignaturePanel.visible = false;
    } // end of the script for Tab A (New Additional Major/Concentration)

    if (AddSecondMajorCHK.value !== null) {
        AddSecondMajorPanel.visible = true;
        AddSecondMajorPanel.enabled = false;
        ChangeCurrentMajorToNewMajorPanel.visible = false;
        AddSecondMajorSignaturePanel.visible = true;
        AddSecondMajorSignaturePanel.enabled = false;
      MajorRecordsOfficeUseOnly.visible = false;
      AdditionalMajorRecordsSignaturePanel.visible = true;
    } 
  
   if (CurrentMajorToNewMajorCHK.value !== null && AddSecondMajorCHK.value !== null) {
      DoubleMajors.visible = true;
      DoubleMajors.enabled = false;
        AddSecondMajorPanel.visible = true;
        AddSecondMajorPanel.enabled = false;
        AddSecondMajorSignaturePanel.visible = true;
        AddSecondMajorSignaturePanel.enabled = false;
      MajorRecordsOfficeUseOnly.visible = true;
      AdditionalMajorRecordsSignaturePanel.visible = true;
     ChangeCurrentMajorToNewMajorPanel.visible = true;
        ChangeCurrentMajorToNewMajorSignaturePanel.visible = true;   // FIX: was missing, caused New Major records panel to stay hidden
        ChangeCurrentMajorToNewMajorSignaturePanel.enabled = false;
        CurrentMajorToNewMajorPanel.enabled = false;
     
    } 

}
        }
	}
}
/**
 * @function blended_program_blended_program.generated_guideRootPanel_init1
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
blended_program_blended_program.generated_guideRootPanel_init1 = function (scope) {
    with(this) {
        with(scope) {
            if (StageIndicator.value === null || StageIndicator.value === "")  {
    console.log("A - entered outer if (StageIndicator is null)");

    var valueExclusionArr = []; // populated with major/minor codes to exclude
    CurrentMajorToNewMajorCHK.value = null;
    AddSecondMajorCHK.value = null;

    // Clear out existing major rows before repopulating
    var rowcountRemoveAll = Row1.instanceManager.instanceCount;
    for (i = 0; i <= rowcountRemoveAll; i++) {
        Row1.instanceManager.removeInstance(Row1.instanceIndex);
    }

    $.ajax({
        type: 'GET',
        url: "/bin/getLoggedUserId",
        dataType: 'json',
        success: function (myresponse) {
            console.log("E - getLoggedUserId success", myresponse);

          //  var userValue = userID;
          var userValue = myresponse.userId;
          //  slackingzed;chav349
           //var userValue = "chav349";
           // LogUser.value = "chav349";

            console.log("StageIndicator at inner check:", StageIndicator.value);
          if (StageIndicator.value === null || StageIndicator.value === "")  {
                console.log("F - entered second StageIndicator check");
                workflow_initiator.value = userValue;

                $.ajax({
                    /*type: 'GET',
                    url: "/bin/getBlendedStudentPeronalInformationWithUserID",
                    data: {
                        userID: userValue
                    },*/
                    url: window.location.origin + "/bin/fullertonProxy",
                    type: 'GET',
                    data: {
                        path: "getBlendedStudentPeronalInformationWithUserID",
                        userID: userValue
                    },
                    dataType: 'json',
                    success: function (myresponse) {
                        console.log("G - success", myresponse);

                        if (myresponse.length >= 1) {

                            var acadPlanVal = myresponse[0].ACAD_PLAN;

                     /*       if (myresponse[0].ADMIT_TERM == "2267" && myresponse[0].FUL_COLLEGE == "10039" && acadPlanVal.startsWith("42") && myresponse[0].LOA_FLAG == 'Y') {
                                StudentLastName.value = myresponse[0].student_LName;
                                StudentFirstName.value = myresponse[0].student_FName;
                                HiddenUserID.value = myresponse[0].student_UserID;
                                StudentCWID.value = myresponse[0].student_ID;
                                StudentCWID.enabled = false;
                                StudentPhone.value = myresponse[0].student_Phone;                               
                                StudentEmail.value = myresponse[0].student_Email;
                              //StudentEmail.value = "csufaemform@gmail.com";
                                CatalogYear.value = myresponse[0].term_descr;
                              ISSFlag.value = myresponse[0].INTERNATIONAL_FLAG;

                            } */
                         /* else if (myresponse[0].ADMIT_TERM == "2267") {
                                showErrorModal("Alert !", "Newly admitted freshmen and transfers must wait until the first day of the term to add or change majors or minors.");

                            } */
                          
                    //      else {
                                StudentLastName.value = myresponse[0].student_LName;
                                StudentFirstName.value = myresponse[0].student_FName;
                                HiddenUserID.value = myresponse[0].student_UserID;
                                StudentCWID.value = myresponse[0].student_ID;
                                StudentCWID.enabled = false;
                                StudentPhone.value = myresponse[0].student_Phone;
                                StudentEmail.value = myresponse[0].student_Email;
                             //  StudentEmail.value = "csufaemform@gmail.com";
                                CatalogYear.value = myresponse[0].term_descr;
                              ISSFlag.value = myresponse[0].INTERNATIONAL_FLAG;
                       //     }

                        } else {
                            showErrorModal("Alert !", "No matching records found");
                        }

                        $.ajax({
                            /*type: 'GET',
                            url: "/bin/getCurrentMajor",
                            data: {
                                userID: HiddenUserID.value
                            },*/
                            url: window.location.origin + "/bin/fullertonProxy",
                            type: 'GET',
                            data: {
                                path: "getCurrentMajor",
                                userID: HiddenUserID.value
                            },
                            dataType: 'json',
                            success: function (myresponse) {
                                console.log("H - getCurrentMajor success", myresponse);

                                if (myresponse.length >= 1) {
                                    HiddenCurrentMajor.value = myresponse[0].CURRENT_MAJOR;
                                    StudentInformationTabCurrentMajor.value = myresponse[0].CURRENT_MAJOR;
                                    HiddenCurrentMajorAcadCode.value = myresponse[0].ACAD_PLAN;
                                    valueExclusionArr.push(myresponse[0].ACAD_PLAN + "-maj");
                                }

                                $.ajax({
                                    /*type: 'GET',
                                    url: "/bin/getCurrentAdditionalMajor",
                                    data: {
                                        userID: HiddenUserID.value
                                    },*/
                                    url: window.location.origin + "/bin/fullertonProxy",
                                    type: 'GET',
                                    data: {
                                        path: "getCurrentAdditionalMajor",
                                        userID: HiddenUserID.value
                                    },
                                    dataType: 'json',
                                    success: function (myresponse) {
                                        console.log("I - getCurrentAdditionalMajor success", myresponse);

                                        var currentAdditionalMajors = document.querySelector(".HiddenCurrentAdditionalMajorList1 select");

                                        for (var i = 0; i < myresponse.length; i++) {
                                            var opt = document.createElement("option");
                                            var currentAdditionalMajorsAcadPlan = myresponse[i].ACAD_PLAN;
                                            valueExclusionArr.push(myresponse[i].ACAD_PLAN + "-add");

                                            var firstSixCharofAdditionalCurrentMajorsAcadPlanAcadPlan = currentAdditionalMajorsAcadPlan.slice(0, -4);
                                            opt.value = firstSixCharofAdditionalCurrentMajorsAcadPlanAcadPlan;
                                            opt.innerHTML = firstSixCharofAdditionalCurrentMajorsAcadPlanAcadPlan;
                                            currentAdditionalMajors.appendChild(opt);
                                        }

                                        if (myresponse.length >= 1) {
                                            for (i = 0; i < myresponse.length; i++) {
                                                Row1.instanceManager.addInstance();
                                                Row1.instanceManager.instances[i].CurrentMajorConcentrationColumn.enabled = false;
                                                Row1.instanceManager.instances[i].CurrentMajorConcentrationColumn.value = myresponse[i].CURRENT_MAJOR;
                                            }
                                            var rowcount = Row1.instanceManager.instanceCount;
                                            Row1.instanceManager.removeInstance(rowcount - 1);

                                        } else if (myresponse.length === 0) {
                                            CurrentMajorConcentrationColumn.value = "No data available";
                                        }
                                    },
                                    error: function (err) {
                                        console.log("ERROR - getCurrentAdditionalMajor failed", err);
                                    }
                                });
                            },
                            error: function (err) {
                                console.log("ERROR - getCurrentMajor failed", err);
                            }
                        });
                    },
                    error: function (err) {
                        console.log("ERROR - getStudentPeronalInformationWithUserID failed", err);
                    }
                }); // end getStudentPeronalInformationWithUserID
            } else {
                console.log("F-SKIP - second StageIndicator check failed, value was:", StageIndicator.value);
            }
        },
        error: function (err) {
            console.log("ERROR - getLoggedUserId failed", err);
        }
    }); // end getLoggedUserId
} else {
    console.log("A-SKIP - StageIndicator.value was:", StageIndicator.value);
}
        }
	}
}
/**
 * @function blended_program_blended_program.generated_guideRootPanel_init2
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
blended_program_blended_program.generated_guideRootPanel_init2 = function (scope) {
    with(this) {
        with(scope) {
             if(StageIndicator.value === null){
    $.ajax({

      type: 'GET', 

      url:"/bin/getCaseID",

      dataType: 'json',

      success: function(myresponse){               

        caseId.value = myresponse.CASEID;

      	},
	}); 	
}

        }
	}
}
/**
 * @function blended_program_blended_program.generated_guideRootPanel_init3
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
blended_program_blended_program.generated_guideRootPanel_init3 = function (scope) {
    with(this) {
        with(scope) {
            if (StageIndicator.value === null || StageIndicator.value === ""){
var userID = prompt("Please enter a valid Student UserID:");
                  userValue = userID;
}
        }
	}
}
/**
 * @function blended_program_blended_program.generated_caseId_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
blended_program_blended_program.generated_caseId_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.enabled = false;
        }
	}
}
/**
 * @function blended_program_blended_program.generated_StudentInformationPanel_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
blended_program_blended_program.generated_StudentInformationPanel_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.enabled = false
        }
	}
}
/**
 * @function blended_program_blended_program.generated_StudentFirstName_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
blended_program_blended_program.generated_StudentFirstName_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.enabled = false;
        }
	}
}
/**
 * @function blended_program_blended_program.generated_StudentLastName_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
blended_program_blended_program.generated_StudentLastName_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.enabled = false;
        }
	}
}
/**
 * @function blended_program_blended_program.generated_StudentMiddleName_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
blended_program_blended_program.generated_StudentMiddleName_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.enabled = false;
        }
	}
}
/**
 * @function blended_program_blended_program.generated_StudentPhone_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
blended_program_blended_program.generated_StudentPhone_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.enabled = false;
        }
	}
}
/**
 * @function blended_program_blended_program.generated_StudentEmail_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
blended_program_blended_program.generated_StudentEmail_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.enabled = false;
        }
	}
}
/**
 * @function blended_program_blended_program.generated_StudentInformationTabCurrentMajor_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
blended_program_blended_program.generated_StudentInformationTabCurrentMajor_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.enabled = false;
        }
	}
}
/**
 * @function blended_program_blended_program.generated_CatalogYear_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
blended_program_blended_program.generated_CatalogYear_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.enabled = false;
        }
	}
}
/**
 * @function blended_program_blended_program.generated_CurrentMajorToNewMajorCHK_valueCommit0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
blended_program_blended_program.generated_CurrentMajorToNewMajorCHK_valueCommit0 = function (scope) {
    with(this) {
        with(scope) {
            if(this.value == "1"){ 
  //CurrentMajor.enabled = true;
  NewMajor.enabled = true; 
  
}else{

  CurrentMajor.value = null;
  CurrentMajorAcadPlanCode.value = null;
  CurrentMajor.enabled = false;
  NewMajor.value = "Select Major/Concentration";
  NewMajor.enabled = false;
  NewMajorAcadPlanCode.value = null;
  CurrentMajorAcadPlanCode.value = null;
  
}
        }
	}
}
/**
 * @function blended_program_blended_program.generated_CurrentMajorToNewMajorCHK_valueCommit1
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
blended_program_blended_program.generated_CurrentMajorToNewMajorCHK_valueCommit1 = function (scope) {
    with(this) {
        with(scope) {
            
if(StageIndicator.value === null){
   // var gifModal = document.getElementById('gifModal');
  //  gifModal.style.display = "block";
  
	if(ChangeCurrentMajorToNewMajorSignaturePanel.visible === false){
   
		var userId = HiddenUserID.value;
        if(this.value !== null){
            
				CurrentMajor.value = HiddenCurrentMajor.value;
          		CurrentMajorAcadPlanCode.value = HiddenCurrentMajorAcadCode.value;				
          
				$.ajax({

					/*type: 'GET', 

					url:"/bin/getBlendedAllMajors",

				   data:  {
							 //AcadProg: 'UGD'         		 
					  },*/
					url: window.location.origin + "/bin/fullertonProxy",
					type: 'GET',
					data: {
					    path: "getBlendedAllMajors"
					},

					dataType: 'json',

					success: function(myresponse){
							if(myresponse.length >= 1){
                              	  
									var newMajorList = document.querySelector(".newMajor-list select");

									var length = newMajorList.options.length;					// Code For Clearing Primary Degree Objectives
									for (i = length; i > 0; i--) {
									  newMajorList.options[i] = null;
									} 
									for(var i=0; i < myresponse.length; i++){
									  var opt = document.createElement("option");
									  opt.value = myresponse[i].ALL_MAJORS;
									  opt.innerHTML = myresponse[i].ALL_MAJORS; 
									  newMajorList.appendChild(opt);
									}
							}
                      gifModal.style.display = "none";
					}
				}); // end ajax								
        }else{
              gifModal.style.display = "none";
        }
    }
    
}
        }
	}
}
/**
 * @function blended_program_blended_program.generated_CurrentMajor_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
blended_program_blended_program.generated_CurrentMajor_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.enabled = false;
        }
	}
}
/**
 * @function blended_program_blended_program.generated_NewMajor_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
blended_program_blended_program.generated_NewMajor_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.enabled = false;
        }
	}
}
/**
 * @function blended_program_blended_program.generated_NewMajor_valueCommit0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
blended_program_blended_program.generated_NewMajor_valueCommit0 = function (scope) {
    with(this) {
        with(scope) {
            if (StageIndicator.value === null) {

    var program = this.value;
    var that = this;
    var hiddenNewMajorCodeForValidation;
    var currentAdditionalMajorToNewMajorValidationFlag = false;
    var dropMinorAcadPlanSlicedValue;
    var changedToNewAcadPlanSlicedValue;
    var hiddenNewMajorCodeForValidationSlicedValue;

    if (ChangeCurrentMajorToNewMajorSignaturePanel.visible === false) {

        if (this.value !== "Select the blended program") {

            $.ajax({
                /*type: 'GET',
                url: "/bin/getBlendedAllMajorsCode",
                data: {
                    TrnscrDescr: program
                },*/
                url: window.location.origin + "/bin/fullertonProxy",
                type: 'GET',
                data: {
                    path: "getBlendedAllMajorsCode",
                    TrnscrDescr: program
                },
                dataType: 'json',
                success: function (myresponse) {
                    if (myresponse.length >= 1) {
                        HiddenMinorToMajorCheckAcadPlan.value = myresponse[0].ACAD_PLAN;
                        hiddenNewMajorCodeForValidation = HiddenMinorToMajorCheckAcadPlan.value;
                        hiddenNewMajorCodeForValidationSlicedValue = hiddenNewMajorCodeForValidation.slice(0, 6);
                        HiddenNewMajorAcadPlanForValidation.value = hiddenNewMajorCodeForValidationSlicedValue;
                    }

                    var isPromptNeededMaj = false;
                    var isPromptNeededAdd = false;
                    var isPromptNeededMin = false;
                    var artBFAFlag = false;
                    var currentMinorToNewMajorValidationFlag = false;
                    var currentAdditionalMajorSlicedValue;
                    var currentCourseTypeAcadPlanList = document.querySelector(".checkMinorToMajor select");
                    var newMajorCode = HiddenMinorToMajorCheckAcadPlan.value;
                    var newMajorCodeAfterSlice = newMajorCode.slice(0, 6);

                    for (var i = 1; i < currentCourseTypeAcadPlanList.length; i++) {
                        var allCourseTypes = currentCourseTypeAcadPlanList.options[i].value;

                        if (allCourseTypes.includes("maj")) {
                            var allCourseTypesAfterSliceMaj = allCourseTypes.slice(0, 6);
                            if (allCourseTypesAfterSliceMaj == newMajorCodeAfterSlice) {
                                isPromptNeededMaj = true;
                            }
                        }
                        else if (allCourseTypes.includes("add")) {
                            var allCourseTypesAfterSliceAdd = allCourseTypes.slice(0, 6);
                            if (allCourseTypesAfterSliceAdd == newMajorCodeAfterSlice) {
                                isPromptNeededAdd = true;
                            }
                        }
                        else if (allCourseTypes.includes("min")) {
                            var allCourseTypesAfterSliceMin = allCourseTypes.slice(0, 6);
                            if (allCourseTypesAfterSliceMin == newMajorCodeAfterSlice) {
                                isPromptNeededMin = true;
                            }
                        }
                    }

                    if (currentAdditionalMajorSlicedValue == hiddenNewMajorCodeForValidation) {
                        currentAdditionalMajorToNewMajorValidationFlag = true;
                    }

                    var chemistryFlag = false;

                    if (isPromptNeededMaj === true && that.value !== "Select the blended program" && artBFAFlag === false && chemistryFlag === false) {
                        that.value = "Select the blended program";
                        showErrorModal("Alert!", "Your current major concentration is same as the new blended program");
                        NewMajorAcadPlanCode.value = null;
                    }
                    else if (that.value === AddSecondMajor.value && AddSecondMajor.value !== "Select the blended program") {
                        showErrorModal("Alert!", "Your current major concentration is same as the new blended program");
                        that.value = "Select the blended program";
                        AddSecondMajorAcadCode.value = null;
                    }
                    else {
                        if (myresponse.length >= 1) {
                            NewMajorAcadPlanCode.value = myresponse[0].ACAD_PLAN;
                        }

                        $.ajax({
                            /*type: 'GET',
                            url: "/bin/getChairDetails",
                            data: {
                                Program: program
                            },*/
                            url: window.location.origin + "/bin/fullertonProxy",
                            type: 'GET',
                            data: {
                                path: "getChairDetails",
                                Program: program
                            },
                            dataType: 'json',
                            success: function (myresponse) {
                                if (myresponse.length >= 1) {
                                    HiddenChairEmailNewMajor.value =  myresponse[0].CHAIR_EMAIL;
                                    HiddenChairUserIDNewMajor.value = myresponse[0].CHAIR_USERID;
                                    HiddenChairNameNewMajor.value = myresponse[0].CHAIR_EMPNAME;
                                    HiddenDepartmentNameNewMajor.value = myresponse[0].DEPTNAME;
                                    HiddenDpartmentIDNewMajor.value = myresponse[0].DEPTID;
                                    HiddenCollegeCodeNewMajor.value = myresponse[0].FUL_COLLEGE;
                                    if(program == "Civil Engineering, BS."){
                                      DeptAdvisorEmail.value = "pkmishra@fullerton.edu";
                                    } else if(program == "Electrical Engineering, BS."){
                                      DeptAdvisorEmail.value = "ybai@fullerton.edu";
                                    }  else if(program == "Mechanical Engineering, BS."){
                                      DeptAdvisorEmail.value = "sagiljames@fullerton.edu";
                                    }  else if(program == "Mathematics, Statistics Concentration, BS."){
                                      DeptAdvisorEmail.value = "mori@fullerton.edu";
                                    }  else if(program == "Computer Engineering, BS."){
                                      DeptAdvisorEmail.value = "jfaller@fullerton.edu";
                                    } 
                                }
                            }
                        }); // end 1st ajax
                    }
                }
            }); // end 2nd ajax
        }
    }
}
        }
	}
}
/**
 * @function blended_program_blended_program.generated_CurrentMajorAcadPlanCode_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
blended_program_blended_program.generated_CurrentMajorAcadPlanCode_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.enabled = false;
        }
	}
}
/**
 * @function blended_program_blended_program.generated_NewMajorAcadPlanCode_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
blended_program_blended_program.generated_NewMajorAcadPlanCode_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.enabled = false;
        }
	}
}
/**
 * @function blended_program_blended_program.generated_ChangeCurrentMajorToNewMajorSignaturePanel_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
blended_program_blended_program.generated_ChangeCurrentMajorToNewMajorSignaturePanel_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.visible = false;
        }
	}
}
/**
 * @function blended_program_blended_program.generated_DepartmentSignatureNewMajorConcentrationCHK_valueCommit0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
blended_program_blended_program.generated_DepartmentSignatureNewMajorConcentrationCHK_valueCommit0 = function (scope) {
    with(this) {
        with(scope) {
             if(this.value == 1){
    
   DepartmentSignNewMajor.enabled = false;    
   DepartmentNameNewMajor.value = HiddenDepartmentNameNewMajor.value;
   
   if (DepartmentNewMajorDate.value === null) {

       $.ajax({

         type: 'GET',
         url: "/bin/getLoggedInUserDetails",
         dataType: 'json',

         success: function(myresponse) {				
             DepartmentSignNewMajor.value = myresponse.userName;
           	 NewMajorSignatureApprovedBy.value = myresponse.userName;
             DepartmentNewMajorDate.value = myresponse.SERVER_DATE;
         },
         error: function(error) {
           alert("error block=" + error);
         }
       });
       DepartmentSignNewMajor.enabled = false;
     
   } else {
       DepartmentNewMajorDate.enabled = false;
       DepartmentSignNewMajor.enabled = false;
   }
 }else{
     DepartmentNewMajorDate.value = null;
     NewMajorSignatureApprovedBy.value = null;
     DepartmentSignNewMajor.value = null;
 }

        }
	}
}
/**
 * @function blended_program_blended_program.generated_DepartmentNewMajorDate_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
blended_program_blended_program.generated_DepartmentNewMajorDate_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.enabled = false;
        }
	}
}
/**
 * @function blended_program_blended_program.generated_CurrentMajorConcentrationColumn_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
blended_program_blended_program.generated_CurrentMajorConcentrationColumn_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.enabled = false;
        }
	}
}
/**
 * @function blended_program_blended_program.generated_AddSecondMajorCHK_valueCommit0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
blended_program_blended_program.generated_AddSecondMajorCHK_valueCommit0 = function (scope) {
    with(this) {
        with(scope) {
            if(StageIndicator.value === null){

	//var gifModal = document.getElementById('gifModal');
	//gifModal.style.display = "block";


  var acadProg = HiddenAcadProg.value;
  var acadPlanType = HiddenAcadPlanType.value;

  if(this.value !== null){
    AddSecondMajor.enabled = true;       

    $.ajax({

      /*type: 'GET', 

      url:"/bin/getBlendedAllMajors",

      data:  {
       // AcadProg: 'UGD' 
        
      },*/
      url: window.location.origin + "/bin/fullertonProxy",
      type: 'GET',
      data: {
          path: "getBlendedAllMajors"
      },

      dataType: 'json',

      success: function(myresponse){

        gifModal.style.display = "none";

        if(myresponse.length >= 1){

          var additionalMajorList = document.querySelector(".newAdditionalMajor-list select");

          var length = additionalMajorList.options.length;					// Code For Clearing Primary Degree Objectives
          for (i = length; i > 0; i--) {
            additionalMajorList.options[i] = null;
          } 
          for(var i=0; i < myresponse.length; i++){
            var opt3 = document.createElement("option");
            opt3.value = myresponse[i].ALL_MAJORS;
            //alert("values are="+opt3.value);
            opt3.innerHTML = myresponse[i].ALL_MAJORS; 
            additionalMajorList.appendChild(opt3);
          }        

        }
      }
    });

  }else{
    AddSecondMajorAcadCode.value = null;
    AddSecondMajor.value = null;
   // AddSecondMajor.value = "Select Major/Concentration";
    AddSecondMajor.enabled = false;
  }
}

        }
	}
}
/**
 * @function blended_program_blended_program.generated_AddSecondMajor_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
blended_program_blended_program.generated_AddSecondMajor_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.enabled = false;
        }
	}
}
/**
 * @function blended_program_blended_program.generated_AddSecondMajor_valueCommit0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
blended_program_blended_program.generated_AddSecondMajor_valueCommit0 = function (scope) {
    with(this) {
        with(scope) {
            if (StageIndicator.value === null) {
    var gifModal = document.getElementById('gifModal');
    gifModal.style.display = "block";
    var that = this;
    var program = this.value;
    var hiddenNewAdditionalMajorForValidationSlicedValue;
    var changedToNewAcadPlanSlicedValue;

    if (ChangeCurrentMajorToNewMajorSignaturePanel.visible === false) {

        if (this.value !== "Select the blended program") {

            $.ajax({
                /*type: 'GET',
                url: "/bin/getBlendedAllMajorsCode",
                data: {
                    TrnscrDescr: program
                },*/
                url: window.location.origin + "/bin/fullertonProxy",
                type: 'GET',
                data: {
                    path: "getBlendedAllMajorsCode",
                    TrnscrDescr: program
                },
                dataType: 'json',
                success: function (myresponse) {
                    if (myresponse.length >= 1) {
                        HiddenNewAdditionalMajorConcentrationAcadPlanForMinor.value = myresponse[0].ACAD_PLAN;
                        var hiddenNewAdditionalMajorForValidation = HiddenNewAdditionalMajorConcentrationAcadPlanForMinor.value;
                        hiddenNewAdditionalMajorForValidationSlicedValue = hiddenNewAdditionalMajorForValidation.slice(0, 6);
                        HiddenNewAdditionalMajorAcadPlanForValidation.value = hiddenNewAdditionalMajorForValidationSlicedValue;
                    }

                    var isPromptNeededMaj = false;
                    var isPromptNeededAdd = false;
                    var isPromptNeededMin = false;
                    var currentMinorToNewAdditionalMajorValidationFlag = false;
                    var currentMinorAcadPlanList = document.querySelector(".checkMinorToMajor select");
                    var additionalNewMajorCode = HiddenNewAdditionalMajorConcentrationAcadPlanForMinor.value;
                    var additionalNewMajorCodeAfterSlice = additionalNewMajorCode.slice(0, 6);

                    for (var i = 1; i < currentMinorAcadPlanList.length; i++) {
                        var allCourseTypes = currentMinorAcadPlanList.options[i].value;

                        if (allCourseTypes.includes("maj") && CurrentMajorToNewMajorCHK.value === null) {
                            var allCourseTypesAfterSliceMaj = allCourseTypes.slice(0, 6);
                            if (allCourseTypesAfterSliceMaj == additionalNewMajorCodeAfterSlice) {
                                isPromptNeededMaj = true;
                            }
                        }
                        if (allCourseTypes.includes("add")) {
                            var allCourseTypesAfterSliceAdd = allCourseTypes.slice(0, 6);
                            if (allCourseTypesAfterSliceAdd == additionalNewMajorCodeAfterSlice) {
                                isPromptNeededAdd = true;
                            }
                        }
                        else if (allCourseTypes.includes("min")) {
                            var allCourseTypesAfterSliceMin = allCourseTypes.slice(0, 6);
                            if (allCourseTypesAfterSliceMin == additionalNewMajorCodeAfterSlice) {
                                isPromptNeededMin = true;
                            }
                        }
                    }

                    if (isPromptNeededMaj === true && that.value !== "Select the blended program") {
                        showErrorModal("Alert!", "Your new major concentration is same as the additional blended program");
                        that.value = "Select the blended program";
                        AddSecondMajorAcadCode.value = null;
                    }
                    else if (that.value === NewMajor.value) {
                        showErrorModal("Alert!", "Your new major concentration is same as the additional blended program");
                        that.value = "Select the blended program";
                        AddSecondMajorAcadCode.value = null;
                    }
                    else if (isPromptNeededAdd === true && that.value !== "Select the blended program") {
                        showErrorModal("Alert!", "Your new major concentration is same as the additional blended program");
                        that.value = "Select the blended program";
                        AddSecondMajorAcadCode.value = null;
                    }
                    else {
                        if (myresponse.length >= 1) {
                            AddSecondMajorAcadCode.value = myresponse[0].ACAD_PLAN;
                        }

                        $.ajax({
                            /*type: 'GET',
                            url: "/bin/getChairDetails",
                            data: {
                                Program: program
                            },*/
                            url: window.location.origin + "/bin/fullertonProxy",
                            type: 'GET',
                            data: {
                                path: "getChairDetails",
                                Program: program
                            },
                            dataType: 'json',
                            success: function (myresponse) {
                                if (myresponse.length >= 1) {
                                    HiddenChairEmailSecondMajor.value =  myresponse[0].CHAIR_EMAIL;
                                    HiddenChairUserIDSecondMajor.value = myresponse[0].CHAIR_USERID;
                                    HiddenChairNameSecondMajor.value = myresponse[0].CHAIR_EMPNAME;
                                    HiddenDepartmentNameSecondMajor.value = myresponse[0].DEPTNAME;
                                    HiddenDepartmentIDSecondMajor.value = myresponse[0].DEPTID;
                                    HiddenCollegeCodeSecondMajor.value = myresponse[0].FUL_COLLEGE;
                                    if(program == "Civil Engineering, BS."){
                                      DeptAdvisorEmail.value = "pkmishra@fullerton.edu";
                                    } else if(program == "Electrical Engineering, BS."){
                                      DeptAdvisorEmail.value = "ybai@fullerton.edu";
                                    }  else if(program == "Mechanical Engineering, BS."){
                                      DeptAdvisorEmail.value = "sagiljames@fullerton.edu";
                                    }  else if(program == "Mathematics, Statistics Concentration, BS."){
                                      DeptAdvisorEmail.value = "mori@fullerton.edu";
                                    }  else if(program == "Computer Engineering, BS."){
                                      DeptAdvisorEmail.value = "jfaller@fullerton.edu";
                                    } 
                                }
                                gifModal.style.display = "none";
                            }
                        }); // end 1st ajax
                    }
                }
            });
        }
    }
    gifModal.style.display = "none";
}
        }
	}
}
/**
 * @function blended_program_blended_program.generated_AddSecondMajorAcadCode_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
blended_program_blended_program.generated_AddSecondMajorAcadCode_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.enabled = false;
        }
	}
}
/**
 * @function blended_program_blended_program.generated_AddSecondMajorSignaturePanel_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
blended_program_blended_program.generated_AddSecondMajorSignaturePanel_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.visible = false;
        }
	}
}
/**
 * @function blended_program_blended_program.generated_DepartmentSignatureAddSecondMajorCHK_valueCommit0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
blended_program_blended_program.generated_DepartmentSignatureAddSecondMajorCHK_valueCommit0 = function (scope) {
    with(this) {
        with(scope) {
            if(this.value == 1){

	DepartmentSignatureAddSecondMajor.enabled = false;
	DepartmentNameAddSecondMajor.value = HiddenDepartmentNameSecondMajor.value;
  
    if (DepartmentAddSecondMajorDate.value === null) {

        $.ajax({

          type: 'GET',
          url: "/bin/getLoggedInUserDetails",
          dataType: 'json',

          success: function(myresponse) {				
            DepartmentSignatureAddSecondMajor.value = myresponse.userName;
            AdditionalMajorSignatureApprovedBy.value = myresponse.userName;
            DepartmentAddSecondMajorDate.value = myresponse.SERVER_DATE;
          },
          error: function(error) {
            alert("error block=" + error);
          }
        });
        DepartmentSignatureAddSecondMajor.enabled = false;
      
    } else {
        DepartmentAddSecondMajorDate.enabled = false;
        DepartmentSignatureAddSecondMajor.enabled = false;
    }
}else{
    DepartmentAddSecondMajorDate.value = null;
  	AdditionalMajorSignatureApprovedBy.value = null;
    DepartmentSignatureAddSecondMajor.value = null;
}
        }
	}
}
/**
 * @function blended_program_blended_program.generated_DepartmentSignatureAddSecondMajor_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
blended_program_blended_program.generated_DepartmentSignatureAddSecondMajor_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.enabled = false;
        }
	}
}
/**
 * @function blended_program_blended_program.generated_DepartmentAddSecondMajorDate_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
blended_program_blended_program.generated_DepartmentAddSecondMajorDate_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.enabled = false;
        }
	}
}
/**
 * @function blended_program_blended_program.generated_RecordsOfficeUseOnlyPanel_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
blended_program_blended_program.generated_RecordsOfficeUseOnlyPanel_init0 = function (scope) {
    with(this) {
        with(scope) {
            if (StageIndicator.value == "ToRecords") {
    var acadNumber = "";
    var acadPlan = "UGRD";
    var termnumber = "";
	debugger;
    $.ajax({
        /*type: 'GET',
        url: "/bin/getMajorMinorDataForRecordsReview",
        data: {
            action: 'MAJOR_MINOR_DATA_LOOKUP',
            cwid: StudentCWID.value,
            termDescr: CatalogYear.value,
            program: StudentInformationTabCurrentMajor.value
        },*/
        url: window.location.origin + "/bin/fullertonProxy",
        type: 'GET',
        data: {
            path: "getMajorMinorDataForRecordsReview",
            action: 'MAJOR_MINOR_DATA_LOOKUP',
            cwid: StudentCWID.value,
            termDescr: CatalogYear.value,
            program: StudentInformationTabCurrentMajor.value
        },
        dataType: 'json',
        success: function(myresponse) {
           debugger;
            if (myresponse.length >= 1) {
                acadNumber = myresponse[0].STDNT_CAR_NBR;
                termnumber = myresponse[0].ADMIT_TERM;
                AcadCarNumber.value = myresponse[0].STDNT_CAR_NBR;
                strmHidden.value = myresponse[0].ADMIT_TERM;
                
                resume();
            } else {
                showErrorModal("Alert !", "Unable to retrieve student data at the moment for PeopleSoft update.");
            }
        },
        error: function(error) {
            showErrorModal("Alert !", "Unable to retrieve student data at the moment for PeopleSoft update.");
        }
    });
}

function resume() {
    $("#consolidateTable").empty();
    var arrayofArrays = [];
    var programActionFlag = false;

    // Changing Primary Major Block
    if (CurrentMajorToNewMajorCHK.value === "1") {
        var currMajorVal = CurrentMajor.value;
        var programAction = currMajorVal.toLowerCase().includes("undeclared") ? "PLNC" : "PLNF";
        var decisionVal = DepartmentSignatureNewMajorAction.value;
        var status = (decisionVal && decisionVal.includes("1")) ? "Yes" : "No";
        arrayofArrays.push({
            cwid: StudentCWID.value,
            term: CatalogYear.value,
            date: getDateforAdaptiveForm(),
            request: "Changing to new major(Blended Program)",
            requestFor: "Major",
            requestType: "Change",
            currentPlan: currMajorVal,
            currentPlanCode: CurrentMajorAcadPlanCode.value,
            newPlan: NewMajor.value,
            newPlanCode: NewMajorAcadPlanCode.value,
            programAction: programAction,
            programActionReason: "CHGP",
            acadNumber: acadNumber,
            acadCarrer: acadPlan,
            strm: termnumber,
            upgrade: status
        });
    }

    // Adding new Additional Major Block
    if (AddSecondMajorCHK.value === "1") {
        var decisionValSM = DepartmentSignatureAddSecondMajorAction.value;
        var statusSM = (decisionValSM && decisionValSM.includes("1")) ? "Yes" : "No";
        arrayofArrays.push({
            cwid: StudentCWID.value,
            term: CatalogYear.value,
            date: getDateforAdaptiveForm(),
            request: "Adding an additional major(Blended Program)",
            requestFor: "Additional Major",
            requestType: "Add",
            currentPlan: "",
            currentPlanCode: "",
            newPlan: AddSecondMajor.value,
            newPlanCode: AddSecondMajorAcadCode.value,
            programAction: "PLNF",
            programActionReason: "ADDP",
            acadNumber: acadNumber,
            acadCarrer: acadPlan,
            strm: termnumber,
            upgrade: statusSM
        });
    }


    var plnfCount = 0;
    for (var i = 0; i < arrayofArrays.length; i++) {
        if (arrayofArrays[i].programAction === "PLNF") {
            plnfCount++;
            if (plnfCount > 1) {
                arrayofArrays[i].programAction = "PLNC";
            }
        }
    }

    var generatedtable = createTable(arrayofArrays);
    textdraw1754463333641.visible = true;
    $("#consolidateTable").append(generatedtable);
}

function createTable(Data) {
    var col = [];
    col.push("cwid");
    col.push("term");
    col.push("strm");
    col.push("acadNumber");
    col.push("date");
    col.push("request");
    col.push("requestFor");
    col.push("requestType");
    col.push("currentPlan");
    col.push("currentPlanCode");
    col.push("newPlan");
    col.push("newPlanCode");
    col.push("programAction");
    col.push("programActionReason");
    col.push("upgrade");

    var table = document.createElement("table");
    table.id = "tb";
    var caption = document.createElement("caption");
    caption.innerHTML = "Consolidated Information";
    table.appendChild(caption);


    var tr = table.insertRow(-1);
    var headings = ["CWID", "Term", "STRM", "Acad No.", "Date", "Request", "Request For", "Request Type", "Current Plan", "Current Plan Code", "New Plan", "New Plan Code", "Program Action", "Program Action Reason", "PS Update"];
    for (var j = 0; j < headings.length; j++) {
        var th = document.createElement("th");
        th.innerHTML = headings[j];
        tr.appendChild(th);
        th.style.fontSize = "12px";
    }


    for (var k = 0; k < Data.length; k++) {
        tr = table.insertRow(-1);
        for (var l = 0; l < col.length; l++) {
            var tabCell = tr.insertCell(-1);
            tabCell.style.color = "black";
            tabCell.style.fontSize = "12px";


            if (l === 1) { // Term column
                var termInput = document.createElement("input");
                termInput.type = "text";
                termInput.value = Data[k][col[l]];
                termInput.style.width = "100%";
                termInput.style.fontSize = "12px";
                termInput.style.padding = "2px";
                termInput.style.border = "1px solid #ccc";
                termInput.style.boxSizing = "border-box";

                (function(rowIndex, colIndex) {
                    termInput.addEventListener("input", function() {
                        Data[rowIndex][col[colIndex]] = this.value;
                    });

                    termInput.addEventListener("blur", function() {
                        Data[rowIndex][col[colIndex]] = this.value;
                    });
                })(k, l);

                tabCell.appendChild(termInput);
            } else if (l === 2) { // STRM column
                var strmInput = document.createElement("input");
                strmInput.type = "text";
                strmInput.value = Data[k][col[l]];
                strmInput.style.width = "100%";
                strmInput.style.fontSize = "12px";
                strmInput.style.padding = "2px";
                strmInput.style.border = "1px solid #ccc";
                strmInput.style.boxSizing = "border-box";

                (function(rowIndex, colIndex) {
                    strmInput.addEventListener("input", function() {
                        Data[rowIndex][col[colIndex]] = this.value;
                    });

                    strmInput.addEventListener("blur", function() {
                        Data[rowIndex][col[colIndex]] = this.value;
                    });
                })(k, l);

                tabCell.appendChild(strmInput);
            } else if (l === 12) { // Program Action column (13th column, index 12)
                var programActionSelect = document.createElement("select");
                programActionSelect.style.width = "100%";
                programActionSelect.style.fontSize = "12px";
                programActionSelect.style.padding = "2px";
                programActionSelect.setAttribute("data-row-index", k);
                programActionSelect.setAttribute("data-column-type", "program-action");

                var options = ["PLNC", "PLNF"];
                options.forEach(function(option) {
                    var opt = document.createElement("option");
                    opt.value = option;
                    opt.text = option;
                    if (option === Data[k][col[l]]) {
                        opt.selected = true;
                    }
                    programActionSelect.appendChild(opt);
                });

                programActionSelect.addEventListener("change", function() {
                    var selectedValue = this.value;
                    var currentRowIndex = parseInt(this.getAttribute("data-row-index"));


                    if (selectedValue === "PLNF") {
                        for (var i = 0; i < Data.length; i++) {
                            Data[i][col[l]] = "PLNC";
                        }
                        Data[currentRowIndex][col[l]] = "PLNF";
                        var allProgramActionSelects = table.querySelectorAll("select[data-column-type='program-action']");
                        allProgramActionSelects.forEach(function(select) {
                            var rowIndex = parseInt(select.getAttribute("data-row-index"));
                            if (rowIndex === currentRowIndex) {
                                select.value = "PLNF";
                            } else {
                                select.value = "PLNC";
                            }
                        });
                    } else {
                        Data[currentRowIndex][col[l]] = "PLNC";
                    }
                });

                tabCell.appendChild(programActionSelect);
            } else if (l === 13) { // Program Action Reason column (14th column, index 13)
                var reasonInput = document.createElement("input");
                reasonInput.type = "text";
                reasonInput.value = Data[k][col[l]];
                reasonInput.style.width = "100%";
                reasonInput.style.fontSize = "12px";
                reasonInput.style.padding = "2px";
                reasonInput.style.border = "1px solid #ccc";
                reasonInput.style.boxSizing = "border-box";

                (function(rowIndex, colIndex) {
                    reasonInput.addEventListener("input", function() {
                        Data[rowIndex][col[colIndex]] = this.value;
                    });

                    reasonInput.addEventListener("blur", function() {
                        Data[rowIndex][col[colIndex]] = this.value;
                    });
                })(k, l);

                tabCell.appendChild(reasonInput);
            } else if (l === 14) { // PS Update column (15th column, index 14)
                var psUpdateSelect = document.createElement("select");
                psUpdateSelect.style.width = "100%";
                psUpdateSelect.style.fontSize = "12px";
                psUpdateSelect.style.padding = "2px";
                psUpdateSelect.setAttribute("data-row-index", k);
                psUpdateSelect.setAttribute("data-column-type", "ps-update");

                var psOptions = ["Yes", "No"];
                psOptions.forEach(function(option) {
                    var opt = document.createElement("option");
                    opt.value = option;
                    opt.text = option;
                    if (option === Data[k][col[l]]) {
                        opt.selected = true;
                    }
                    psUpdateSelect.appendChild(opt);
                });

                psUpdateSelect.addEventListener("change", function() {
                    var selectedValue = this.value;
                    var currentRowIndex = parseInt(this.getAttribute("data-row-index"));
                    Data[currentRowIndex][col[l]] = selectedValue;
                });

                tabCell.appendChild(psUpdateSelect);
            } else {
                tabCell.innerHTML = Data[k][col[l]];
            }
        }
    }

    return table;
}

        }
	}
}
/**
 * @function blended_program_blended_program.generated_PeopleSoftUpdateSelection_valueCommit0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
blended_program_blended_program.generated_PeopleSoftUpdateSelection_valueCommit0 = function (scope) {
    with(this) {
        with(scope) {
            if (this.value == "1") {
    $("#psstatus").html("<p>Status - <b style='color:grey'>In Progress</b></p>");
    generateJSONFromTable();
    textdraw_10903390401755164932602.visible = true;
}

function getUpdatedTableData() {
    var updatedData = [];
    var table = document.getElementById("tb");
    var rows = table.rows;

    var col = ["cwid", "term", "strm", "acadNumber", "date", "request", "requestFor", "requestType", "currentPlan", "currentPlanCode", "newPlan", "newPlanCode", "programAction", "programActionReason"];

    for (var i = 1; i < rows.length; i++) {
        var row = rows[i];
        var rowData = {};
        var psUpdateCell = row.cells[row.cells.length - 1];
        var psUpdateValue = psUpdateCell.querySelector("select").value;

        if (psUpdateValue === "Yes") {
            for (var j = 0; j < row.cells.length - 1; j++) {
                var cell = row.cells[j];
                var columnName = col[j];

                if (j === 1 || j === 2) {
                    rowData[columnName] = cell.querySelector("input").value;
                } else if (j === 12) {
                    rowData[columnName] = cell.querySelector("select").value;
                } else if (j === 13) {
                    rowData[columnName] = cell.querySelector("input").value;
                } else {
                    rowData[columnName] = cell.innerHTML;
                }
            }
            updatedData.push(rowData);
        }
    }

    return updatedData;
}

function generateJSONFromTable() {

    var tableData = getUpdatedTableData();

    if (tableData.length === 0) {
        $("#psstatus").html("<p>Status - <b style='color:red'>No data to process</b></p>");
        PeopleSoftUpdateSelection.value = "";
        return null;
    }

    var firstTerm = tableData[0].term;
    for (var i = 1; i < tableData.length; i++) {
        if (tableData[i].term !== firstTerm) {
            $("#psstatus").html("<p>Status - <b style='color:red'>Term cannot be different for each row. All rows must have the same term.</b></p>");
            PeopleSoftUpdateSelection.value = "";
            return null;
        }
    }

    var requestType = tableData.length === 1 ? "Single" : "Multiple";

    var jsonOutput = {
        "cwid": tableData[0].cwid,
        "requirementTerm": tableData[0].term,
        "effectiveDate": tableData[0].date,
        "requestType": requestType,
        "careerNumber": AcadCarNumber.value,
        "career": "UGRD",
        "term": tableData[0].strm,
        "requests": []
    };

    for (var z = 0; z < tableData.length; z++) {
        var row = tableData[z];
        var requestObject = {
            "request": row.request,
            "requestFor": row.requestFor,
            "requestType": row.requestType,
            "currentPlan": row.currentPlan,
            "currentPlanCode": row.currentPlanCode,
            "newPlan": row.newPlan,
            "newPlanCode": row.newPlanCode,
            "programAction": row.programAction,
            "programActionReason": row.programActionReason
        };

        jsonOutput.requests.push(requestObject);
    }


    var jsonString = JSON.stringify(jsonOutput, null, 2);


    console.log("Generated JSON:");
    console.log(jsonString);
    triggesPSSave(jsonString);
    return jsonOutput;
}

function triggesPSSave(jsonVal) {
    try {
        JSON.parse(jsonVal);
    } catch (e) {
        jsonVal = JSON.stringify(generateJSONTextBox.value);
    }

    $.ajax({
        url: '/bin/majorMinorPS.json',
        method: 'POST',
        data: {
            cwid: StudentCWID.value,
            acad: 'UGRD',
            acadNo: AcadCarNumber.value,
            requestJSON: jsonVal
        },
        success: function(response) {
            console.log('Success:', response);
            if (response.status === 'success') {
                $("#psstatus").html("<p>Status - <b style='color:green'>Success</b></p>");
            } else {
                $("#psstatus").html("<p>Status - <b style='color:red'>" + response.error + "</b></p>");
            }
        },
        error: function(xhr, status, error) {
            console.error('Error:', error);
            console.log('Response:', xhr.responseText);

            try {
                var errorResponse = JSON.parse(xhr.responseText);
                if (errorResponse.error) {
                    $("#psstatus").html("<p>Status - <b style='color:red'>" + errorResponse.error + "</b></p>");
                } else {
                    $("#psstatus").html("<p>Status - <b style='color:red'>Request failed: " + error + "</b></p>");
                }
            } catch (e) {
                $("#psstatus").html("<p>Status - <b style='color:red'>Request failed: " + error + "</b></p>");
            }
        }
    });
}
        }
	}
}
/**
 * @function blended_program_blended_program.generated_textdraw_10903390401755164932602_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
blended_program_blended_program.generated_textdraw_10903390401755164932602_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.visible = false;
        }
	}
}
/**
 * @function blended_program_blended_program.generated_textdraw1754463333641_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
blended_program_blended_program.generated_textdraw1754463333641_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.visible = false;
        }
	}
}
/**
 * @function blended_program_blended_program.generated_MajorRecordsCHK_valueCommit0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
blended_program_blended_program.generated_MajorRecordsCHK_valueCommit0 = function (scope) {
    with(this) {
        with(scope) {
            if(this.value == 1){

  MajorRecordsSignature.enabled = false;
  
  if(CurrentMajorToNewMajorCHK.value == "1"){
    	MajorCode.value = NewMajorAcadPlanCode.value;
  }
  
  if (MajorRecordsDate.value === null) {

    	$.ajax({

            type: 'GET',
            url: "/bin/getLoggedInUserDetails",
            dataType: 'json',

            success: function(myresponse) {				
                MajorRecordsSignature.value = myresponse.userName;
              	MajorBy.value = myresponse.userName;
                MajorRecordsDate.value = myresponse.SERVER_DATE;
            },
            error: function(error) {
                alert("error block=" + error);
            }
      });
      MajorRecordsSignature.enabled = false;
    
  } else {
      MajorRecordsDate.enabled = false;
      MajorRecordsSignature.enabled = false;
  }
}else{
    MajorRecordsDate.value = null;
    MajorRecordsSignature.value = null;
    MajorCode.value = null;
    MajorBy.value = null;
}
        }
	}
}
/**
 * @function blended_program_blended_program.generated_MajorRecordsDate_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
blended_program_blended_program.generated_MajorRecordsDate_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.enabled = false;
        }
	}
}
/**
 * @function blended_program_blended_program.generated_MajorCode_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
blended_program_blended_program.generated_MajorCode_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.enabled = false;
        }
	}
}
/**
 * @function blended_program_blended_program.generated_MajorBy_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
blended_program_blended_program.generated_MajorBy_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.enabled = false;
        }
	}
}
/**
 * @function blended_program_blended_program.generated_AdditionalMajorRecordsCHK_valueCommit0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
blended_program_blended_program.generated_AdditionalMajorRecordsCHK_valueCommit0 = function (scope) {
    with(this) {
        with(scope) {
            if(this.value == 1){
	
  AdditionalMajorRecordsSignature.enabled = false;	

  if(AddSecondMajorCHK.value == "1"){
      SecondaMajorCode.value = AddSecondMajorAcadCode.value; 
  }
     
  if (AdditionalMajorRecordsDate.value === null) {
      
    	$.ajax({

            type: 'GET',
            url: "/bin/getLoggedInUserDetails",
            dataType: 'json',

            success: function(myresponse) {				
                AdditionalMajorRecordsSignature.value = myresponse.userName;
              	AdditionalMajorRecordsBy.value = myresponse.userName;
                AdditionalMajorRecordsDate.value = myresponse.SERVER_DATE;
            },
            error: function(error) {
                alert("error block=" + error);
            }
      });
      AdditionalMajorRecordsSignature.enabled = false;
    
    } else {
        AdditionalMajorRecordsDate.enabled = false;
        AdditionalMajorRecordsSignature.enabled = false;
     }
}else{
    AdditionalMajorRecordsDate.value = null;
    AdditionalMajorRecordsSignature.value = null;  			
    SecondaMajorCode.value = null;
    AdditionalMajorRecordsBy.value = null;
}
        }
	}
}
/**
 * @function blended_program_blended_program.generated_AdditionalMajorRecordsDate_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
blended_program_blended_program.generated_AdditionalMajorRecordsDate_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.enabled = false;
        }
	}
}
/**
 * @function blended_program_blended_program.generated_SecondaMajorCode_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
blended_program_blended_program.generated_SecondaMajorCode_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.enabled = false;
        }
	}
}
/**
 * @function blended_program_blended_program.generated_AdditionalMajorRecordsBy_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
blended_program_blended_program.generated_AdditionalMajorRecordsBy_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.enabled = false;
        }
	}
}
/**
 * @function blended_program_blended_program.generated_studentCB_valueCommit0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
blended_program_blended_program.generated_studentCB_valueCommit0 = function (scope) {
    with(this) {
        with(scope) {
            if(this.value == 1){
  StudentSignature.value = StudentFirstName.value + " " + StudentLastName.value;
  StudentSignature.enabled = false;
  
  if (StudentDate.value === null) {
    	$.ajax({

            type: 'GET',
            url: "/bin/getLoggedInUserDetails",
            dataType: 'json',

            success: function(myresponse) {				
                //StudentSignature.value = myresponse.userName;
                StudentDate.value = myresponse.SERVER_DATE;
            },
            error: function(error) {
                alert("error block=" + error);
            }
      });
      StudentSignature.enabled = false;
    
  } else {
      StudentDate.enabled = false;
      StudentSignature.enabled = false;
  }
}else{
    StudentDate.value = null;
    StudentSignature.value = null;
}
        }
	}
}
/**
 * @function blended_program_blended_program.generated_StudentDate_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
blended_program_blended_program.generated_StudentDate_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.enabled = false;
        }
	}
}
/**
 * @function blended_program_blended_program.generated_DeptAdvisorSignatureCHK_valueCommit0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
blended_program_blended_program.generated_DeptAdvisorSignatureCHK_valueCommit0 = function (scope) {
    with(this) {
        with(scope) {
            
	if (this.value == 1) {
		$.ajax({
			type: 'GET',
			url: "/bin/getLoggedInUserDetails",
			dataType: 'json',
			success: function(myresponse) {
				var userValue = myresponse.userName;
				DeptAdvisorName.value = userValue;
				DeptAdvisorSign.value = userValue;
				DeptAdvisorSignDate.value = myresponse.SERVER_DATE;
			},
			error: function(error) {
				alert("error block=" + error);
			}
		});
	} else {
		DeptAdvisorName.value = "";
		DeptAdvisorSign.value = "";
		DeptAdvisorSignDate.value = "";
	}
        }
	}
}
/**
 * @function blended_program_blended_program.generated_DeptAdvisorName_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
blended_program_blended_program.generated_DeptAdvisorName_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.enabled=false;
        }
	}
}
/**
 * @function blended_program_blended_program.generated_DeptAdvisorSign_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
blended_program_blended_program.generated_DeptAdvisorSign_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.enabled = false;
        }
	}
}
/**
 * @function blended_program_blended_program.generated_DeptAdvisorSignDate_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
blended_program_blended_program.generated_DeptAdvisorSignDate_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.enabled = false;
        }
	}
}
/**
 * @function blended_program_blended_program.generated_DeptAdvisorAction_valueCommit0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
blended_program_blended_program.generated_DeptAdvisorAction_valueCommit0 = function (scope) {
    with(this) {
        with(scope) {
            if(this.value === "0"){
  DeptAdvisorComment.mandatory = true;
}
else{
   DeptAdvisorComment.mandatory = false;
}
        }
	}
}
/**
 * @function blended_program_blended_program.generated_ISSsignatureCB_valueCommit0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
blended_program_blended_program.generated_ISSsignatureCB_valueCommit0 = function (scope) {
    with(this) {
        with(scope) {
            
	if (this.value == 1) {
		$.ajax({
			type: 'GET',
			url: "/bin/getLoggedInUserDetails",
			dataType: 'json',
			success: function(myresponse) {
				var userValue = myresponse.userName;
				IssName.value = userValue;
				IssSignature.value = userValue;
				IssSignDate.value = myresponse.SERVER_DATE;
			},
			error: function(error) {
				alert("error block=" + error);
			}
		});
	} else {
		IssName.value = "";
		IssSignature.value = "";
		IssSignDate.value = "";
	}
        }
	}
}
/**
 * @function blended_program_blended_program.generated_IssName_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
blended_program_blended_program.generated_IssName_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.enabled = false;
        }
	}
}
/**
 * @function blended_program_blended_program.generated_IssSignature_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
blended_program_blended_program.generated_IssSignature_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.enabled = false;
        }
	}
}
/**
 * @function blended_program_blended_program.generated_IssSignDate_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
blended_program_blended_program.generated_IssSignDate_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.enabled = false;
        }
	}
}
/**
 * @function blended_program_blended_program.generated_IssDecision_valueCommit0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
blended_program_blended_program.generated_IssDecision_valueCommit0 = function (scope) {
    with(this) {
        with(scope) {
            if(this.value === "0"){
  ISSComment.mandatory = true;
}
else{
   ISSComment.mandatory = false;
}
        }
	}
}
/**
 * @function blended_program_blended_program.generated_HiddenPanel_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
blended_program_blended_program.generated_HiddenPanel_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.visible = false;
        }
	}
}
/**
 * @function blended_program_blended_program.generated_LogUser_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
blended_program_blended_program.generated_LogUser_init0 = function (scope) {
    with(this) {
        with(scope) {
            $.ajax({

    type: 'GET', 

    url:"/bin/getLoggedUserId",
    dataType: 'json',
    success: function(myresopnse){
        var userValue = myresopnse.userId;
        LogUser.value = userValue;

    },
    error: function(error){
    	alert("error block="+error);
    }
});
        }
	}
}
/**
 * @function blended_program_blended_program.generated_HiddenCurrentAdditionalMajorListwith9Chars_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
blended_program_blended_program.generated_HiddenCurrentAdditionalMajorListwith9Chars_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.visible = false;
        }
	}
}
/**
 * @function blended_program_blended_program.generated_HiddenMinorToMajorCheck_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
blended_program_blended_program.generated_HiddenMinorToMajorCheck_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.visible = false;
        }
	}
}
/**
 * @function blended_program_blended_program.generated_HiddenCurrentAdditionalMajor_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
blended_program_blended_program.generated_HiddenCurrentAdditionalMajor_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.visible = false;
        }
	}
}
/**
 * @function blended_program_blended_program.generated_generateDOR_click0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
blended_program_blended_program.generated_generateDOR_click0 = function (scope) {
    with(this) {
        with(scope) {
              getPdf();


function getPdf() {
    console.log("in view pdf");
  
    window.guideBridge.getDataXML({
        success: function(result) {
           console.log("in view pdf="+result.data);
            var jsonData = new FormData();
            jsonData.append('data', result.data.replace(/&amp;/g, 'and'));
            jsonData.append('formPath', '/content/forms/af/blended-program/blended-program');
            jsonData.append('fileName', "Blended Program");          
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
 * @function blended_program_blended_program.generated_saveguidedraft1574920589904_click0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
blended_program_blended_program.generated_saveguidedraft1574920589904_click0 = function (scope) {
    with(this) {
        with(scope) {
            handleDraftSave(this);





        }
	}
}
/**
 * @function blended_program_blended_program.generated_submit1574920582933_click0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
blended_program_blended_program.generated_submit1574920582933_click0 = function (scope) {
    with(this) {
        with(scope) {
            //guideBridge.submit();

//For description
aftiaDescCWID.value = StudentFirstName.value + ", " + StudentLastName.value + " " + StudentCWID.value;
HiddenEmailSubject.value = "Blended Program Major Switch - " + StudentCWID.value;

/*var testEmail = "csufaemform@gmail.com";
HiddenChairEmailNewMajor.value = testEmail;
HiddenChairEmailSecondMajor.value = testEmail;
StudentEmail.value = testEmail;*/


if (CurrentMajorToNewMajorCHK.value !== "1" && AddSecondMajorCHK.value !== "1") {
    showErrorModal("Field Name: Major/Concentration Selection", "Please select at least one option.");
}
else if (CurrentMajorToNewMajorCHK.value == "1" && AddSecondMajorCHK.value == "1") {
    showErrorModal("Field Name: Major/Concentration Selection", "You can select only one option: Current Major to New Major or Add Second Major.");
}
else {
    if (CurrentMajorToNewMajorCHK.value == "1") {
        var newMajorValue = NewMajor.value;
    }
    if (AddSecondMajorCHK.value == "1") {
        var additionalMajorValue = AddSecondMajor.value;
    }
    if (CurrentMajorToNewMajorCHK.value !== null && (NewMajor.value === null || NewMajor.value === 'Select the blended program')) {
        showErrorModal("Field Name: New Major/Concentration on Tab (A)", "Please select the blended program");
    }
    else if (AddSecondMajorCHK.value !== null && (AddSecondMajor.value === null || AddSecondMajor.value === 'Select the blended program')) {
        showErrorModal("Field Name: Add Additional Major/Concentration on Tab (B)", "Please select the blended program");
    }
    else {
        guideBridge.submit();
    }
}
        }
	}
}
/**
 * @function blended_program_blended_program.generated_submit1574920582933_click1
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
blended_program_blended_program.generated_submit1574920582933_click1 = function (scope) {
    with(this) {
        with(scope) {
            //This rule is just to collect the information of all the operation performed by the student to store it in a Hidden Field to use this as a metadata to show in the emails.

var globalValue="";

if(CurrentMajorToNewMajorCHK.value == "1"){
	globalValue = globalValue + "Changing to new major - " + NewMajor.value + " (" +NewMajorAcadPlanCode.value + " ), ";
}
if(AddSecondMajorCHK.value == "1"){	
	globalValue = globalValue + "Adding an additional major - " + AddSecondMajor.value + " (" +AddSecondMajorAcadCode.value + " ), ";
}

var globalValueCommaIndex = globalValue.lastIndexOf(", ");
var requestSummary = globalValue.substring(0,globalValueCommaIndex);

EmailDataStudentRequest.value = requestSummary; 


        }
	}
}
