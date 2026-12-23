/**
 * @function schedule_change_form_schedule_change_form.generated_guideRootPanel_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
schedule_change_form_schedule_change_form.generated_guideRootPanel_init0 = function (scope) {
    with(this) {
        with(scope) {
            if (StageIndicator.value === null) {
    var userValue;
  gifModal.style.display = "block";
    $.ajax({
        type: 'GET',
        url: "/bin/getLoggedInUserDetails",
        dataType: 'json',
        success: function(myresopnse) {
            var userValue = myresopnse.userId;
            workflow_initiator.value = userValue;
            InitiatorUserID.value = userValue;

            $.ajax({
                /*type: 'GET',
                url: "/bin/getSCFRequestData",
                data: {
                    action: "SCHEDULE_CHANGE_FORM_USER_ID_LOOKUP",
                    userid: userValue
                },*/
                url: window.location.origin + "/bin/fullertonProxy",
                type: 'GET',
                data: {
                    path: "getSCFRequestData",
                    action: "SCHEDULE_CHANGE_FORM_USER_ID_LOOKUP",
                    userid: userValue
                },
                dataType: 'json',
                success: function(myresponse) {
                    if (myresponse.length == 1) {

                        ChrsID.value = myresponse[0].CSU_CHRS_ID;
                        CWID.value = myresponse[0].EMPLID;
                        FirstName.value = myresponse[0].FIRST_NAME;
                        LastName.value = myresponse[0].LAST_NAME;
                        Title.value = myresponse[0].DESCR;
                        DeptID.value = myresponse[0].DEPTID;
                        DeptName.value = myresponse[0].DEPTNAME;
                        College.value = myresponse[0].FUL_COLLEGE;
                        CollegeName.value = myresponse[0].FUL_COLLEGE_NAME;
                        DivisionID.value = myresponse[0].DIVSION;
                        DivisionName.value = myresponse[0].DIVISION_NAME;
                        InitiatorFullName.value = myresponse[0].EMP_NAME;
                        InitiatorEmail.value = myresponse[0].EMAILID; 
                      //  InitiatorEmail.value = "yjayaram@fullerton.edu";


                        gifModal.style.display = "none";
                    } else if (myresponse.length > 1) {
                        gifModal.style.display = "none";
                        myModal.style.display = "block";
                        var col = [];
                        col.push("EMPLID");
                        col.push("FIRST_NAME");
                        col.push("LAST_NAME");
                        col.push("DESCR");
                        col.push("DEPTNAME");
                        col.push("FUL_COLLEGE_NAME");
                        var table = document.createElement("table");
                        table.id = "tb";
                        var tr = table.insertRow(-1);
                        var headings = ["", "Empl_Id", "First_Name", "Last_Name", "Descr", "Department", "College"];
                        for (var j = 0; j < headings.length; j++) {
                            var th = document.createElement("th");
                            th.innerHTML = headings[j];
                            tr.appendChild(th);
                        }

                        for (var k = 0; k < myresponse.length; k++) {
                            tr = table.insertRow(-1);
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
                        okButton.value = "Ok";

                        okButton.onclick = function(event) {

                            var n;
                            var rButtonStatus;
                            var rButtons = document.getElementsByClassName("rb");
                            for (n = 0; n < rButtons.length; n++) {
                                if (rButtons[n].checked === false) {
                                    rButtonStatus = false;
                                } else {

                                    ChrsID.value = myresponse[n].CSU_CHRS_ID;
                                    CWID.value = myresponse[n].EMPLID;
                                    FirstName.value = myresponse[n].FIRST_NAME;
                                    LastName.value = myresponse[n].LAST_NAME;
                                    Title.value = myresponse[n].DESCR;
                                    DeptID.value = myresponse[n].DEPTID;
                                    DeptName.value = myresponse[n].DEPTNAME;
                                    College.value = myresponse[n].FUL_COLLEGE;
                                    CollegeName.value = myresponse[n].FUL_COLLEGE_NAME;
                                    DivisionID.value = myresponse[n].DIVSION;
                                    DivisionName.value = myresponse[n].DIVISION_NAME;
                                    InitiatorFullName.value = myresponse[n].EMP_NAME;
                                    InitiatorEmail.value = myresponse[n].EMAILID; 
                                  //  InitiatorEmail.value = "yjayaram@fullerton.edu";

                                    rButtonStatus = true;
                                    myModal.style.display = "none";
                                    break;

                                }
                            }
                            if (rButtonStatus === false) {
                                showErrorModal("Alert!", "Please select appropriate entry");
                            }
                        };
                        footerModal.appendChild(okButton);
                    } else {
                        gifModal.style.display = "none";
                        showErrorModal("Alert!", "No matching records found");
                    }
                }
            });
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
 * @function schedule_change_form_schedule_change_form.generated_guideRootPanel_init1
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
schedule_change_form_schedule_change_form.generated_guideRootPanel_init1 = function (scope) {
    with(this) {
        with(scope) {
            ChrsID.enabled = false;
CWID.enabled = false;
InitiatedDate.enabled = false;
FirstName.enabled = false;
LastName.enabled = false;
Title.enabled = false;
DeptID.enabled = false;
DeptName.enabled = false;
College.enabled = false;
CollegeName.enabled = false;
DivisionID.enabled = false;
DivisionName.enabled = false;

if(StageIndicator.value === null){
  ChairSignaturePanel.visible = false;
  DeanSignaturePanel.visible = false; 
  ExtensionOfficeSignaturePanel.visible = false; 
  SchedulingOfficeSignaturePanel.visible = false; 
} else if(StageIndicator.value == "ToChair"){
  CancelPanel.enabled = false;
  AddNewSection.enabled = false;
  EditSection.enabled = false;
  AdditionalCommentsPanel.enabled = false;
  InitiatorSignaturePanel.enabled = false;
  DeanSignaturePanel.visible = false; 
  ExtensionOfficeSignaturePanel.visible = false; 
  SchedulingOfficeSignaturePanel.visible = false; 
} else if(StageIndicator.value == "ToDean"){
  CancelPanel.enabled = false;
  AddNewSection.enabled = false;
  EditSection.enabled = false;
  AdditionalCommentsPanel.enabled = false;
  InitiatorSignaturePanel.enabled = false;
  ChairSignaturePanel.enabled = false;
  ExtensionOfficeSignaturePanel.visible = false; 
  SchedulingOfficeSignaturePanel.visible = false;
} else if(StageIndicator.value == "ToSchedulingOffice"){
  CancelPanel.enabled = false;
  AddNewSection.enabled = false;
  EditSection.enabled = false;
  AdditionalCommentsPanel.enabled = false;
  InitiatorSignaturePanel.enabled = false;
  ChairSignaturePanel.enabled = false;
  DeanSignaturePanel.enabled = false;
  ExtensionOfficeSignaturePanel.visible = false; 
} else if(StageIndicator.value == "ToExtensionOffice"){
  CancelPanel.enabled = false;
  AddNewSection.enabled = false;
  EditSection.enabled = false;
  AdditionalCommentsPanel.enabled = false;
  InitiatorSignaturePanel.enabled = false;
  ChairSignaturePanel.enabled = false;
  DeanSignaturePanel.enabled = false;
  SchedulingOfficeSignaturePanel.visible = false; 
}
        }
	}
}
/**
 * @function schedule_change_form_schedule_change_form.generated_CaseID_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
schedule_change_form_schedule_change_form.generated_CaseID_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.enabled = false;
        }
	}
}
/**
 * @function schedule_change_form_schedule_change_form.generated_CaseID_init1
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
schedule_change_form_schedule_change_form.generated_CaseID_init1 = function (scope) {
    with(this) {
        with(scope) {
            if (StageIndicator.value === null && this.value === null) {
    $.ajax({
        type: 'GET',
        url: "/bin/getCaseID",
        dataType: 'json',
        success: function(myresponse) {
            CaseID.value = myresponse.CASEID;
        },
    });
}
        }
	}
}
/**
 * @function schedule_change_form_schedule_change_form.generated_InitiatedDate_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
schedule_change_form_schedule_change_form.generated_InitiatedDate_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.enabled = false;
        }
	}
}
/**
 * @function schedule_change_form_schedule_change_form.generated_CancelSectionRemoveButton_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
schedule_change_form_schedule_change_form.generated_CancelSectionRemoveButton_init0 = function (scope) {
    with(this) {
        with(scope) {
            
    CancelSectionMainContentPanel.instanceManager.instances[CancelSectionMainContentPanel.instanceIndex].CancelSectionRemoveButton.visible = false;

        }
	}
}
/**
 * @function schedule_change_form_schedule_change_form.generated_CancelSectionRemoveButton_click0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
schedule_change_form_schedule_change_form.generated_CancelSectionRemoveButton_click0 = function (scope) {
    with(this) {
        with(scope) {
            var panelCount = CancelSectionMainContentPanel.instanceManager.instanceCount;
CancelSectionMainContentPanel.instanceManager.removeInstance(CancelSectionMainContentPanel.instanceIndex);
if (panelCount == "2") {
    CancelSectionMainContentPanel.instanceManager.instances[CancelSectionMainContentPanel.instanceIndex].CancelSectionRemoveButton.visible = false;
}
        }
	}
}
/**
 * @function schedule_change_form_schedule_change_form.generated_button1777467458025_click0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
schedule_change_form_schedule_change_form.generated_button1777467458025_click0 = function (scope) {
    with(this) {
        with(scope) {
            if (StageIndicator.value === null) {
gifModal.style.display = "block";
        var classNumber = CS_ClassNumber.value;
        if (classNumber && String(classNumber).length === 5) {
            if (Semester.value && Year.value && Career.value) {
                $.ajax({
                    /*type: 'GET',
                    url: "/bin/getSCFRequestData",
                    data: {
                        action: "SCHEDULE_CHANGE_FORM_DROP_SECTION_LOOKUP",
                        strm: STRM.value,
                        classNumber: classNumber
                    },*/
                    url: window.location.origin + "/bin/fullertonProxy",
                    type: 'GET',
                    data: {
                        path: "getSCFRequestData",
                        action: "SCHEDULE_CHANGE_FORM_DROP_SECTION_LOOKUP",
                        strm: STRM.value,
                        classNumber: classNumber
                    },
                    dataType: 'json',
                    success: function(response) {
                        try {
                            if (!response || !Array.isArray(response) || response.length === 0) {
                                gifModal.style.display = "none";
                                showErrorModal("Alert!", "Data not available");
                                return;
                            }
                            var data = response[0] || {};

                            CS_TableClassNumber.value = data.CLASS_NBR || "";
                            CS_Subject.value = data.SUBJECT || "";
                            CS_CatalogNumber.value = data.CATALOG_NBR || "";
                            CS_SectionNumber.value = data.CLASS_SECTION || "";
                            CS_CombinationSectionNumber.value = data.CLASS_SECTION || "";
                            CS_CombinedRB.value = data.COMBINATION_RB || "";

                            if (data.COMBINATION_RB == "1") {

                                CancelSectionCombinedWithPanel.visible = true;
                                CancelSectionCombinedDeletionPanel.visible = true;
                                var result = [];
                                var combinationList = data.COMBINATION;
                                if (Array.isArray(combinationList)) {
                                    combinationList.forEach(function(item) {
                                        if (!item) return;
                                        var courseName = item.COURSE_NAME || "";
                                        var section = item.CLASS_SECTION || "";
                                        var classNbr = item.CLASS_NBR || "";
                                        if (classNbr == classNumber) return;
                                        if (courseName && section) {
                                            result.push(courseName + " - " + section);
                                        }
                                    });
                                }

                                CS_CombinedWith.value = result.length ? result.join("\n") : "No other classes in this combination";
                            } else {
                                CancelSectionCombinedWithPanel.visible = false;
                                CancelSectionCombinedDeletionPanel.visible = false;
                                CS_CombinedWith.value = "";
                            }

                            var meetingPattern = data.MEETING_PATTERN;
                          
                          for (var i = 0; i < meetingPattern.length; i++) {
                                if (i < (meetingPattern.length - 1)) {
                                    CancelMeetingPatternRow.instanceManager.addInstance(true);
                                }
                                CancelMeetingPatternRow.instanceManager.instances[i].CS_Room.value = meetingPattern[i].FACILITY_ID;
                                CancelMeetingPatternRow.instanceManager.instances[i].CS_MeetingDays.value = meetingPattern[i].DAYS;
                                CancelMeetingPatternRow.instanceManager.instances[i].CS_MeetingStartTime.value = meetingPattern[i].MEETING_TIME_START;
                                CancelMeetingPatternRow.instanceManager.instances[i].CS_MeetingEndTime.value = meetingPattern[i].MEETING_TIME_END;
                            }

                            if (!ChairName.value && !ChairEmailId.value && !ChairUserId.value &&
                                !DeanName.value && !DeanEmailId.value && !DeanUserId.value) {

                                ChairName.value = data.CHAIR_NAME || "";
                                ChairEmailId.value = data.CHAIR_EMAIL || "";
                             //   ChairEmailId.value = "yjayaram@fullerton.edu";
                                ChairUserId.value = data.CHAIR_USERID || "";

                                DeanName.value = data.DEAN_NAME || "";
                                DeanEmailId.value = data.DEAN_EMAIL || "";
                              //  DeanEmailId.value = "yjayaram@fullerton.edu";
                                DeanUserId.value = data.DEAN_USERID || "";
                            }
                          gifModal.style.display = "none";
                        } catch (innerError) {
                            console.error("Processing error:", innerError);
                             gifModal.style.display = "none";
                            showErrorModal("Error", "Something went wrong while processing data");
                        }
                    },

                    error: function(error) {
                        console.error("API error:", error);
                        gifModal.style.display = "none";
                        showErrorModal("Error", "Failed to fetch data from server");
                    }
                });

            } else {
                gifModal.style.display = "none";
                showErrorModal("Alert!", "Please fill Semester, Year & Career fields before clicking lookup");
            }

        } else {
            gifModal.style.display = "none";
            showErrorModal("Alert!", "Please enter a valid 5-digit Class Number before lookup");
        }
    }

        }
	}
}
/**
 * @function schedule_change_form_schedule_change_form.generated_CS_CombinedRB_valueCommit0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
schedule_change_form_schedule_change_form.generated_CS_CombinedRB_valueCommit0 = function (scope) {
    with(this) {
        with(scope) {
            if(this.value == "1"){
    CancelSectionCombinedWithPanel.visible = true;
CancelSectionCombinedDeletionPanel.visible = true;
  } else{
    CancelSectionCombinedWithPanel.visible = false;
CancelSectionCombinedDeletionPanel.visible = false;
  }

        }
	}
}
/**
 * @function schedule_change_form_schedule_change_form.generated_CancelSectionCombinedWithPanel_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
schedule_change_form_schedule_change_form.generated_CancelSectionCombinedWithPanel_init0 = function (scope) {
    with(this) {
        with(scope) {
            if(StageIndicator.value === null){
  this.visible = false;
}
        }
	}
}
/**
 * @function schedule_change_form_schedule_change_form.generated_CancelSectionCombinedDeletionPanel_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
schedule_change_form_schedule_change_form.generated_CancelSectionCombinedDeletionPanel_init0 = function (scope) {
    with(this) {
        with(scope) {
            if(StageIndicator.value === null){
  this.visible = false;
}
        }
	}
}
/**
 * @function schedule_change_form_schedule_change_form.generated_CancelSectionAddButton_click0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
schedule_change_form_schedule_change_form.generated_CancelSectionAddButton_click0 = function (scope) {
    with(this) {
        with(scope) {
            CancelSectionMainContentPanel.instanceManager.addInstance();

if (CancelSectionMainContentPanel.instanceManager.instances[0].CancelSectionRemoveButton.visible === false) {
    CancelSectionMainContentPanel.instanceManager.instances[0].CancelSectionRemoveButton.visible = true;
}
        }
	}
}
/**
 * @function schedule_change_form_schedule_change_form.generated_AddNewSectionCancelButton_click0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
schedule_change_form_schedule_change_form.generated_AddNewSectionCancelButton_click0 = function (scope) {
    with(this) {
        with(scope) {
            var panelCount = AddNewSectionMainContentPanel.instanceManager.instanceCount;
AddNewSectionMainContentPanel.instanceManager.removeInstance(AddNewSectionMainContentPanel.instanceIndex);
if (panelCount == "2") {
    AddNewSectionMainContentPanel.instanceManager.instances[CancelSectionMainContentPanel.instanceIndex].AddNewSectionCancelButton.visible = false;
}
        }
	}
}
/**
 * @function schedule_change_form_schedule_change_form.generated_NewCourseSearchbox_valueCommit0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
schedule_change_form_schedule_change_form.generated_NewCourseSearchbox_valueCommit0 = function (scope) {
    with(this) {
        with(scope) {
            if (StageIndicator.value === null) {

        var courseID = this.value;

        if (courseID) {
            if (Semester.value && Year.value && Career.value) {
                var careerVal = Career.value;
                var acadplan = careerVal.slice(-4);
                $.ajax({
                    /*type: 'GET',
                    url: "/bin/getSCFRequestData",
                    data: {
                        action: "SCHEDULE_CHANGE_FORM_ADD_NEW_SECTION_SEARCH_LOOKUP",
                        strm: STRM.value,
                        searchValue: courseID, 
                        acadPlan: acadplan
                    },*/
                    url: window.location.origin + "/bin/fullertonProxy",
                    type: 'GET',
                    data: {
                        path: "getSCFRequestData",
                        action: "SCHEDULE_CHANGE_FORM_ADD_NEW_SECTION_SEARCH_LOOKUP",
                        strm: STRM.value,
                        searchValue: courseID, 
                        acadPlan: acadplan
                    },
                    dataType: 'json',
                    success: function(response) {
                        try {
                           if(response.length >= 1){
                             var crsnamearray = [];
                           for (var i = 0; i < response.length; i++) {
                            var item = response[i].COMPLETE_DISPLAY_COURSE_NAME;
                            crsnamearray.push(item);
                        }
                             AN_CourseID.items = "";
                        AN_CourseID.items = (crsnamearray);
                           }

                        } catch (innerError) {
                            console.error("Processing error:", innerError);
                            showErrorModal("Error", "Something went wrong while processing data");
                        }
                    },

                    error: function(error) {
                        console.error("API error:", error);
                        showErrorModal("Error", "Failed to fetch data from server");
                    }
                });

            } else {
                showErrorModal("Alert!", "Please fill Semester, Year & Career fields before clicking lookup");
            }

        } else {
            showErrorModal("Alert!", "Please enter a valid Course ID or Course Name");
        }
    }

        }
	}
}
/**
 * @function schedule_change_form_schedule_change_form.generated_AN_CourseID_valueCommit0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
schedule_change_form_schedule_change_form.generated_AN_CourseID_valueCommit0 = function (scope) {
    with(this) {
        with(scope) {
            if (StageIndicator.value === null && this.value !== null) {
  gifModal.style.display = "block";
    var val = this.value;
    var parts = val.split(" - ");
    var leftPart = parts[0];
    var rightPart = parts[1];
    var leftSplit = leftPart.split(" ");
    AN_Subject.value = leftSplit[0] || "";
    AN_CatalogNumber.value = leftSplit[1] || "";
    var crseID = rightPart || "";
    var careerVal = Career.value;
    var acadplan = careerVal.slice(-4);
  
  AN_Session.items = ""; 
  AN_ComponentType.items = ""; 
  AN_Topic.items = ""; 
  AN_Cwid.items = ""; 
  AN_ClassNote.items = ""; 
    $.ajax({
        /*type: 'GET',
        url: "/bin/getSCFRequestData",
        data: {
            action: "SCHEDULE_CHANGE_FORM_ADD_NEW_SECTION_CRSE_ID_LOOKUP",
            //&strm=2267&acadPlan=UGRD&crseid=004910&subject=ENGL
            strm: STRM.value,
            acadPlan: acadplan,
            crseid: crseID,
            subject: AN_Subject.value
        },*/
        url: window.location.origin + "/bin/fullertonProxy",
        type: 'GET',
        data: {
            path: "getSCFRequestData",
            action: "SCHEDULE_CHANGE_FORM_ADD_NEW_SECTION_CRSE_ID_LOOKUP",
            /*&strm=2267&acadPlan=UGRD&crseid=004910&subject=ENGL*/
            strm: STRM.value,
            acadPlan: acadplan,
            crseid: crseID,
            subject: AN_Subject.value
        },
        dataType: 'json',
        success: function(response) {
            try {
                if (!response || !Array.isArray(response) || response.length === 0) {
                  gifModal.style.display = "none";
                    showErrorModal("Alert!", "Data not available");
                    return;
                }
                var data = response[0] || {};
                var schedulearray = [];
                var scheduleFinalArray = [];

                schedulearray = data.schedule || [];

                for (var i = 0; i < schedulearray.length; i++) {
                    var item = schedulearray[i].XLATLONGNAME;
                    scheduleFinalArray.push(item);
                }

                AN_Session.items = scheduleFinalArray;
              
              var componentArray = [];
                var componentFinalArray = [];

                componentArray = data.components || [];

                for (var j = 0; j < componentArray.length; j++) {
                    var componentItem = componentArray[j].XLATLONGNAME;
                    componentFinalArray.push(componentItem);
                }

                AN_ComponentType.items = componentFinalArray;
              
              
              var instructorArray = [];
                var instructorArrayFinal = [];

                instructorArray = data.instructors || [];

                for (var k = 0; k < instructorArray.length; k++) {
                    var instructorItem = instructorArray[k].EMPLID;
                    instructorArrayFinal.push(instructorItem);
                }

                AN_Cwid.items = instructorArrayFinal;
              
              var topicArray = [];
                var topicArrayFinal = [];

                topicArray = data.topics || [];

                for (var l = 0; l < topicArray.length; l++) {
                    var topicItem = topicArray[l].DESCR;
                    topicArrayFinal.push(topicItem);
                }

                AN_Topic.items = topicArrayFinal;
              
               var noteArray = [];
                var noteArrayFinal = [];

                noteArray = data.notes || [];

                for (var m = 0; m < noteArray.length; m++) {
                    var noteItem = noteArray[m].DESCR;
                    noteArrayFinal.push(noteItem);
                }

                AN_ClassNote.items = noteArrayFinal;
              
              if (!ChairName.value && !ChairEmailId.value && !ChairUserId.value &&
                                !DeanName.value && !DeanEmailId.value && !DeanUserId.value) {

                                ChairName.value = data.CHAIR_NAME || "";
                                ChairEmailId.value = data.CHAIR_EMAIL || "";
                              //  ChairEmailId.value = "yjayaram@fullerton.edu";
                                ChairUserId.value = data.CHAIR_USERID || "";

                                DeanName.value = data.DEAN_NAME || "";
                                DeanEmailId.value = data.DEAN_EMAIL || "";
                              //  DeanEmailId.value = "yjayaram@fullerton.edu";
                                DeanUserId.value = data.DEAN_USERID || "";
                            }
              HiddenResultsetFiled.value = JSON.stringify(response);
              
              
            } catch (innerError) {
                console.error("Processing error:", innerError);
              gifModal.style.display = "none";
                showErrorModal("Error", "Something went wrong while processing data");
            }
          gifModal.style.display = "none";
        },
        error: function(error) {
            console.error("API error:", error);
          gifModal.style.display = "none";
            showErrorModal("Error", "Failed to fetch data from server");
        }
    });
}
        }
	}
}
/**
 * @function schedule_change_form_schedule_change_form.generated_AN_CombinedSectionCB_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
schedule_change_form_schedule_change_form.generated_AN_CombinedSectionCB_init0 = function (scope) {
    with(this) {
        with(scope) {
            debugger;
if(AN_CombinedSectionCB.value == "1"){
  AddNewSectionBottomCombinedSectionPanel.visible = true;
} else{
  AddNewSectionBottomCombinedSectionPanel.visible = false;
}
        }
	}
}
/**
 * @function schedule_change_form_schedule_change_form.generated_AN_CombinedSectionCB_valueCommit0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
schedule_change_form_schedule_change_form.generated_AN_CombinedSectionCB_valueCommit0 = function (scope) {
    with(this) {
        with(scope) {
            if(AN_CombinedSectionCB.value == "1"){
  AddNewSectionBottomCombinedSectionPanel.visible = true;
} else{
  AddNewSectionBottomCombinedSectionPanel.visible = false;
}
        }
	}
}
/**
 * @function schedule_change_form_schedule_change_form.generated_AN_MultipleComponentClassCB_valueCommit0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
schedule_change_form_schedule_change_form.generated_AN_MultipleComponentClassCB_valueCommit0 = function (scope) {
    with(this) {
        with(scope) {
            if(AN_MultipleComponentClassCB.value == "1"){
  AddNewSectionBottomMulticomponentClassPanel.visible = true;
} else{
  AddNewSectionBottomMulticomponentClassPanel.visible = false;
}
        }
	}
}
/**
 * @function schedule_change_form_schedule_change_form.generated_AN_UpdateInstructorCB_valueCommit0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
schedule_change_form_schedule_change_form.generated_AN_UpdateInstructorCB_valueCommit0 = function (scope) {
    with(this) {
        with(scope) {
            if(AN_UpdateInstructorCB.value == "1"){
  AddNewSectionBottomUpdateInstructorPanel.visible = true;
} else{
  AddNewSectionBottomUpdateInstructorPanel.visible = false;
}
        }
	}
}
/**
 * @function schedule_change_form_schedule_change_form.generated_AddNewSectionBottomCombinedSectionPanel_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
schedule_change_form_schedule_change_form.generated_AddNewSectionBottomCombinedSectionPanel_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.visible = false;

if(AN_CombinedSectionCB.value == "1"){
  AddNewSectionBottomCombinedSectionPanel.visible = true;
} else{
  AddNewSectionBottomCombinedSectionPanel.visible = false;
}
        }
	}
}
/**
 * @function schedule_change_form_schedule_change_form.generated_AddNewSectionBottomMulticomponentClassPanel_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
schedule_change_form_schedule_change_form.generated_AddNewSectionBottomMulticomponentClassPanel_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.visible = false;

if(AN_MultipleComponentClassCB.value == "1"){
  AddNewSectionBottomMulticomponentClassPanel.visible = true;
} else{
  AddNewSectionBottomMulticomponentClassPanel.visible = false;
}
        }
	}
}
/**
 * @function schedule_change_form_schedule_change_form.generated_AddNewSectionBottomUpdateInstructorPanel_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
schedule_change_form_schedule_change_form.generated_AddNewSectionBottomUpdateInstructorPanel_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.visible = false;

if(AN_UpdateInstructorCB.value == "1"){
  AddNewSectionBottomUpdateInstructorPanel.visible = true;
} else{
  AddNewSectionBottomUpdateInstructorPanel.visible = false;
}
        }
	}
}
/**
 * @function schedule_change_form_schedule_change_form.generated_AddCourseRemoveInstructorButton_click0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
schedule_change_form_schedule_change_form.generated_AddCourseRemoveInstructorButton_click0 = function (scope) {
    with(this) {
        with(scope) {
            var panelCount = AddNewRepetitiveSectionBottomUpdateInstructorPanel.instanceManager.instanceCount;
AddNewRepetitiveSectionBottomUpdateInstructorPanel.instanceManager.removeInstance(AddNewRepetitiveSectionBottomUpdateInstructorPanel.instanceIndex);
        }
	}
}
/**
 * @function schedule_change_form_schedule_change_form.generated_AN_Cwid_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
schedule_change_form_schedule_change_form.generated_AN_Cwid_init0 = function (scope) {
    with(this) {
        with(scope) {
            if(StageIndicator.value === null && HiddenResultsetFiled.value !== null){
   var val  = HiddenResultsetFiled.value;
    val = JSON.parse(val);
  var data = val[0];
  var instructorArray = [];
                var instructorArrayFinal = [];

                instructorArray = data.instructors || [];

                for (var k = 0; k < instructorArray.length; k++) {
                    var instructorItem = instructorArray[k].EMPLID;
                    instructorArrayFinal.push(instructorItem);
                }

                AN_Cwid.items = instructorArrayFinal;
}
        }
	}
}
/**
 * @function schedule_change_form_schedule_change_form.generated_AN_Cwid_valueCommit0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
schedule_change_form_schedule_change_form.generated_AN_Cwid_valueCommit0 = function (scope) {
    with(this) {
        with(scope) {
            if(StageIndicator.value === null && this.value !== null){
  $.ajax({
        /*type: 'GET',
        url: "/bin/getSCFRequestData",
        dataType: 'json',
        data: {
                    action: "SCHEDULE_CHANGE_FORM_ADD_NEW_SECTION_CWID_LOOKUP",
                    cwid: this.value
                },*/
        url: window.location.origin + "/bin/fullertonProxy",
        type: 'GET',
        data: {
                    path: "getSCFRequestData",
                    action: "SCHEDULE_CHANGE_FORM_ADD_NEW_SECTION_CWID_LOOKUP",
                    cwid: this.value
                },
        dataType: 'json',
        success: function(myresponse) {
          if(myresponse.length !== 0){
            AN_InstructorName.value = myresponse[0].EMP_NAME;
          }
            
        },
    });
  
}
        }
	}
}
/**
 * @function schedule_change_form_schedule_change_form.generated_AddCourseAddInstructorButton_click0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
schedule_change_form_schedule_change_form.generated_AddCourseAddInstructorButton_click0 = function (scope) {
    with(this) {
        with(scope) {
            AddNewRepetitiveSectionBottomUpdateInstructorPanel.instanceManager.addInstance();
        }
	}
}
/**
 * @function schedule_change_form_schedule_change_form.generated_NewSectionAddButton_click0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
schedule_change_form_schedule_change_form.generated_NewSectionAddButton_click0 = function (scope) {
    with(this) {
        with(scope) {
            AddNewSectionMainContentPanel.instanceManager.addInstance();

if (AddNewSectionMainContentPanel.instanceManager.instances[0].AddNewSectionCancelButton.visible === false) {
    AddNewSectionMainContentPanel.instanceManager.instances[0].AddNewSectionCancelButton.visible = true;
}
        }
	}
}
/**
 * @function schedule_change_form_schedule_change_form.generated_EditSectionRemoveButton_click0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
schedule_change_form_schedule_change_form.generated_EditSectionRemoveButton_click0 = function (scope) {
    with(this) {
        with(scope) {
            var panelCount = EditSectionMainContentPanel.instanceManager.instanceCount;
EditSectionMainContentPanel.instanceManager.removeInstance(EditSectionMainContentPanel.instanceIndex);
        }
	}
}
/**
 * @function schedule_change_form_schedule_change_form.generated_button1777919713053_click0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
schedule_change_form_schedule_change_form.generated_button1777919713053_click0 = function (scope) {
    with(this) {
        with(scope) {
            if (StageIndicator.value === null) {
gifModal.style.display = "block";
        var classNumber = ES_ClassNumber.value;
        if (classNumber && String(classNumber).length === 5) {
            if (Semester.value && Year.value && Career.value) {
                $.ajax({
                    /*type: 'GET',
                    url: "/bin/getSCFRequestData",
                    data: {
                        action: "SCHEDULE_CHANGE_FORM_DROP_SECTION_LOOKUP",
                        strm: STRM.value,
                        classNumber: classNumber
                    },*/
                    url: window.location.origin + "/bin/fullertonProxy",
                    type: 'GET',
                    data: {
                        path: "getSCFRequestData",
                        action: "SCHEDULE_CHANGE_FORM_DROP_SECTION_LOOKUP",
                        strm: STRM.value,
                        classNumber: classNumber
                    },
                    dataType: 'json',
                    success: function(response) {
                        try {
                            if (!response || !Array.isArray(response) || response.length === 0) {
                                gifModal.style.display = "none";
                                showErrorModal("Alert!", "Data not available");
                                return;
                            }
                            var data = response[0] || {};

                            ES_TableClassNumber.value = data.CLASS_NBR || "";
                            ES_Subject.value = data.SUBJECT || "";
                            ES_CatalogNumber.value = data.CATALOG_NBR || "";
                            ES_SectionNumber.value = data.CLASS_SECTION || "";
                            ES_CombinationSectionNumber.value = data.CLASS_SECTION || "";
                            ES_CombinedRB.value = data.COMBINATION_RB || "";

                            if (data.COMBINATION_RB == "1") {

                                EditSectionCombinedWithPanel.visible = true;
                                EditSectionCombinedDeletionPanel.visible = true;
                                var result = [];
                                var combinationList = data.COMBINATION;
                                if (Array.isArray(combinationList)) {
                                    combinationList.forEach(function(item) {
                                        if (!item) return;
                                        var courseName = item.COURSE_NAME || "";
                                        var section = item.CLASS_SECTION || "";
                                        var classNbr = item.CLASS_NBR || "";
                                        if (classNbr == classNumber) return;
                                        if (courseName && section) {
                                            result.push(courseName + " - " + section);
                                        }
                                    });
                                }

                                ES_CombinedWith.value = result.length ? result.join("\n") : "No other classes in this combination";
                            } else {
                                EditSectionCombinedWithPanel.visible = false;
                                EditSectionCombinedDeletionPanel.visible = false;
                                ES_CombinedWith.value = "";
                            }

                            var meetingPattern = data.MEETING_PATTERN;
                          
                          for (var i = 0; i < meetingPattern.length; i++) {
                                if (i < (meetingPattern.length - 1)) {
                                    EditMeetingPatternRow.instanceManager.addInstance(true);
                                }
                                EditMeetingPatternRow.instanceManager.instances[i].ES_Room.value = meetingPattern[i].FACILITY_ID;
                                EditMeetingPatternRow.instanceManager.instances[i].ES_MeetingDays.value = meetingPattern[i].DAYS;
                                EditMeetingPatternRow.instanceManager.instances[i].ES_MeetingStartTime.value = meetingPattern[i].MEETING_TIME_START;
                                EditMeetingPatternRow.instanceManager.instances[i].ES_MeetingEndTime.value = meetingPattern[i].MEETING_TIME_END;
                            }

                            if (!ChairName.value && !ChairEmailId.value && !ChairUserId.value &&
                                !DeanName.value && !DeanEmailId.value && !DeanUserId.value) {

                                ChairName.value = data.CHAIR_NAME || "";
                                ChairEmailId.value = data.CHAIR_EMAIL || "";
                              //  ChairEmailId.value = "yjayaram@fullerton.edu";
                                ChairUserId.value = data.CHAIR_USERID || "";

                                DeanName.value = data.DEAN_NAME || "";
                                DeanEmailId.value = data.DEAN_EMAIL || "";
                              //  DeanEmailId.value = "yjayaram@fullerton.edu";
                                DeanUserId.value = data.DEAN_USERID || "";
                            }
                          gifModal.style.display = "none";
                        } catch (innerError) {
                            console.error("Processing error:", innerError);
                             gifModal.style.display = "none";
                            showErrorModal("Error", "Something went wrong while processing data");
                        }
                    },

                    error: function(error) {
                        console.error("API error:", error);
                        gifModal.style.display = "none";
                        showErrorModal("Error", "Failed to fetch data from server");
                    }
                });

            } else {
                gifModal.style.display = "none";
                showErrorModal("Alert!", "Please fill Semester, Year & Career fields before clicking lookup");
            }

        } else {
            gifModal.style.display = "none";
            showErrorModal("Alert!", "Please enter a valid 5-digit Class Number before lookup");
        }
    }

        }
	}
}
/**
 * @function schedule_change_form_schedule_change_form.generated_ES_CombinedRB_valueCommit0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
schedule_change_form_schedule_change_form.generated_ES_CombinedRB_valueCommit0 = function (scope) {
    with(this) {
        with(scope) {
            
  if(this.value == "1"){
    EditSectionCombinedWithPanel.visible = true;
EditSectionCombinedDeletionPanel.visible = true;
  } else{
    EditSectionCombinedWithPanel.visible = false;
EditSectionCombinedDeletionPanel.visible = false;
  }

        }
	}
}
/**
 * @function schedule_change_form_schedule_change_form.generated_EditSectionAddButton_click0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
schedule_change_form_schedule_change_form.generated_EditSectionAddButton_click0 = function (scope) {
    with(this) {
        with(scope) {
            EditSectionMainContentPanel.instanceManager.addInstance();
        }
	}
}
/**
 * @function schedule_change_form_schedule_change_form.generated_SupportingDocuments_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
schedule_change_form_schedule_change_form.generated_SupportingDocuments_init0 = function (scope) {
    with(this) {
        with(scope) {
            if(StageIndicator.value === null){
  this.visible = true;
} else {
  this.visible = false;
}
        }
	}
}
/**
 * @function schedule_change_form_schedule_change_form.generated_supportDoc1_valueCommit0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
schedule_change_form_schedule_change_form.generated_supportDoc1_valueCommit0 = function (scope) {
    with(this) {
        with(scope) {
            if (StageIndicator.value === null) {
    var filePath = supportDoc1.fileAttachment.value;
    var extension = filePath.substring(filePath.lastIndexOf(".") + 1, filePath.length);
    extension = extension.toLowerCase();
    var format = /[`~*+:’'?<>-|.,&{}#!@$%^=;\[\]\s()]/;
    if (format.test(supportDoc1.fileAttachment.value) === true) {
        var doc2NewName = ((filePath.replace(/[.](?=.*[.])/g, "_")).replace(/\s+/g, '_')).replace(/`|’|~|\*|\+|\:|'|\?|<|>|\,|#|\(|\)|-|&|!|@|{|}|\$|%|\^|\;|\[|\]|=/g, '_');
        supportDoc1.fileAttachment.value = doc2NewName;
    }
    if (extension !== "pdf" && extension !== "jpeg" && extension !== "jpg" && extension !== "png" && extension !== "tiff" ) {
        supportDoc1.fileAttachment.value = null;
        showErrorModal("Alert !", "Please upload a supported file");
    }
    if (this.value !== null) {
        supDocAttachText.visible = false;
    }
}
        }
	}
}
/**
 * @function schedule_change_form_schedule_change_form.generated_supportDoc2_valueCommit0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
schedule_change_form_schedule_change_form.generated_supportDoc2_valueCommit0 = function (scope) {
    with(this) {
        with(scope) {
            if (StageIndicator.value === null) {
    var filePath = supportDoc2.fileAttachment.value;
    var extension = filePath.substring(filePath.lastIndexOf(".") + 1, filePath.length);
    extension = extension.toLowerCase();
    var format = /[`~*+:’'?<>-|.,&{}#!@$%^=;\[\]\s()]/;
    if (format.test(supportDoc2.fileAttachment.value) === true) {
        var doc2NewName = ((filePath.replace(/[.](?=.*[.])/g, "_")).replace(/\s+/g, '_')).replace(/`|’|~|\*|\+|\:|'|\?|<|>|\,|#|\(|\)|-|&|!|@|{|}|\$|%|\^|\;|\[|\]|=/g, '_');
        supportDoc2.fileAttachment.value = doc2NewName;
    }
    if (extension !== "pdf" && extension !== "jpeg" && extension !== "jpg" && extension !== "png" && extension !== "tiff" ) {
        supportDoc2.fileAttachment.value = null;
        showErrorModal("Alert !", "Please upload a supported file");
    }
    if (this.value !== null) {
        supDocAttachText.visible = false;
    }
}
        }
	}
}
/**
 * @function schedule_change_form_schedule_change_form.generated_supportDoc3_valueCommit0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
schedule_change_form_schedule_change_form.generated_supportDoc3_valueCommit0 = function (scope) {
    with(this) {
        with(scope) {
            if (StageIndicator.value === null) {
    var filePath = supportDoc3.fileAttachment.value;
    var extension = filePath.substring(filePath.lastIndexOf(".") + 1, filePath.length);
    extension = extension.toLowerCase();
    var format = /[`~*+:’'?<>-|.,&{}#!@$%^=;\[\]\s()]/;
    if (format.test(supportDoc3.fileAttachment.value) === true) {
        var doc2NewName = ((filePath.replace(/[.](?=.*[.])/g, "_")).replace(/\s+/g, '_')).replace(/`|’|~|\*|\+|\:|'|\?|<|>|\,|#|\(|\)|-|&|!|@|{|}|\$|%|\^|\;|\[|\]|=/g, '_');
        supportDoc3.fileAttachment.value = doc2NewName;
    }
    if (extension !== "pdf" && extension !== "jpeg" && extension !== "jpg" && extension !== "png" && extension !== "tiff" ) {
        supportDoc3.fileAttachment.value = null;
        showErrorModal("Alert !", "Please upload a supported file");
    }
    if (this.value !== null) {
        supDocAttachText.visible = false;
    }
}
        }
	}
}
/**
 * @function schedule_change_form_schedule_change_form.generated_InitiatorCB_valueCommit0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
schedule_change_form_schedule_change_form.generated_InitiatorCB_valueCommit0 = function (scope) {
    with(this) {
        with(scope) {
            if (StageIndicator.value === null) {
    if (this.value == 1) {
        var userValue;
        $.ajax({
            type: 'GET',
            url: "/bin/getLoggedInUserDetails",
            dataType: 'json',
            success: function(myresopnse) {
                var userValue = myresopnse.userName;
                InitiatorSignature.value = userValue;
                InitiatorSignatureDate.value = myresopnse.SERVER_DATE;
            },
            error: function(error) {
                alert("error block=" + error);
            }
        });
        InitiatorSignature.enabled = false;
        InitiatorSignatureDate.enabled = false;
    } else {
        InitiatorSignature.value = "";
        InitiatorSignatureDate.value = null;
    }
}
        }
	}
}
/**
 * @function schedule_change_form_schedule_change_form.generated_InitiatorSignature_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
schedule_change_form_schedule_change_form.generated_InitiatorSignature_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.enabled=false;
        }
	}
}
/**
 * @function schedule_change_form_schedule_change_form.generated_InitiatorSignatureDate_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
schedule_change_form_schedule_change_form.generated_InitiatorSignatureDate_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.enabled = false;
        }
	}
}
/**
 * @function schedule_change_form_schedule_change_form.generated_ChairCB_valueCommit0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
schedule_change_form_schedule_change_form.generated_ChairCB_valueCommit0 = function (scope) {
    with(this) {
        with(scope) {
            if (StageIndicator.value == "ToChair") {
    if (this.value == 1) {
        var userValue;
        $.ajax({
            type: 'GET',
            url: "/bin/getLoggedInUserDetails",
            dataType: 'json',
            success: function(myresopnse) {
                var userValue = myresopnse.userName;
                ChairSignature.value = userValue;
                ChairSignatureDate.value = myresopnse.SERVER_DATE;
            },
            error: function(error) {
                alert("error block=" + error);
            }
        });
        ChairSignature.enabled = false;
        ChairSignatureDate.enabled = false;
    } else {
        ChairSignature.value = "";
        ChairSignatureDate.value = null;
    }
}
        }
	}
}
/**
 * @function schedule_change_form_schedule_change_form.generated_ChairSignature_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
schedule_change_form_schedule_change_form.generated_ChairSignature_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.enabled=false;
        }
	}
}
/**
 * @function schedule_change_form_schedule_change_form.generated_ChairSignatureDate_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
schedule_change_form_schedule_change_form.generated_ChairSignatureDate_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.enabled = false;
        }
	}
}
/**
 * @function schedule_change_form_schedule_change_form.generated_DeanCB_valueCommit0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
schedule_change_form_schedule_change_form.generated_DeanCB_valueCommit0 = function (scope) {
    with(this) {
        with(scope) {
            if (StageIndicator.value == "ToDean") {
    if (this.value == 1) {
        var userValue;
        $.ajax({
            type: 'GET',
            url: "/bin/getLoggedInUserDetails",
            dataType: 'json',
            success: function(myresopnse) {
                var userValue = myresopnse.userName;
                DeanSignature.value = userValue;
                DeanSignatureDate.value = myresopnse.SERVER_DATE;
            },
            error: function(error) {
                alert("error block=" + error);
            }
        });
        DeanSignature.enabled = false;
        DeanSignatureDate.enabled = false;
    } else {
        DeanSignature.value = "";
        DeanSignatureDate.value = null;
    }
}
        }
	}
}
/**
 * @function schedule_change_form_schedule_change_form.generated_DeanSignature_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
schedule_change_form_schedule_change_form.generated_DeanSignature_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.enabled=false;
        }
	}
}
/**
 * @function schedule_change_form_schedule_change_form.generated_DeanSignatureDate_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
schedule_change_form_schedule_change_form.generated_DeanSignatureDate_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.enabled = false;
        }
	}
}
/**
 * @function schedule_change_form_schedule_change_form.generated_ExtensionOfficeCB_valueCommit0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
schedule_change_form_schedule_change_form.generated_ExtensionOfficeCB_valueCommit0 = function (scope) {
    with(this) {
        with(scope) {
            if (StageIndicator.value == "ToExtensionOffice") {
    if (this.value == 1) {
        var userValue;
        $.ajax({
            type: 'GET',
            url: "/bin/getLoggedInUserDetails",
            dataType: 'json',
            success: function(myresopnse) {
                var userValue = myresopnse.userName;
                ExtensionOfficeSignature.value = userValue;
                ExtensionOfficeSignatureDate.value = myresopnse.SERVER_DATE;
            },
            error: function(error) {
                alert("error block=" + error);
            }
        });
        ExtensionOfficeSignature.enabled = false;
        ExtensionOfficeSignatureDate.enabled = false;
    } else {
        ExtensionOfficeSignature.value = "";
        ExtensionOfficeSignatureDate.value = null;
    }
}
        }
	}
}
/**
 * @function schedule_change_form_schedule_change_form.generated_ExtensionOfficeSignature_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
schedule_change_form_schedule_change_form.generated_ExtensionOfficeSignature_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.enabled=false;
        }
	}
}
/**
 * @function schedule_change_form_schedule_change_form.generated_ExtensionOfficeSignatureDate_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
schedule_change_form_schedule_change_form.generated_ExtensionOfficeSignatureDate_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.enabled = false;
        }
	}
}
/**
 * @function schedule_change_form_schedule_change_form.generated_SchedulingOfficeCB_valueCommit0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
schedule_change_form_schedule_change_form.generated_SchedulingOfficeCB_valueCommit0 = function (scope) {
    with(this) {
        with(scope) {
            if (StageIndicator.value == "ToSchedulingOffice") {
    if (this.value == 1) {
        var userValue;
        $.ajax({
            type: 'GET',
            url: "/bin/getLoggedInUserDetails",
            dataType: 'json',
            success: function(myresopnse) {
                var userValue = myresopnse.userName;
                SchedulingOfficeSignature.value = userValue;
                SchedulingOfficeSignatureDate.value = myresopnse.SERVER_DATE;
            },
            error: function(error) {
                alert("error block=" + error);
            }
        });
        SchedulingOfficeSignature.enabled = false;
        SchedulingOfficeSignatureDate.enabled = false;
    } else {
        SchedulingOfficeSignature.value = "";
        SchedulingOfficeSignatureDate.value = null;
    }
}
        }
	}
}
/**
 * @function schedule_change_form_schedule_change_form.generated_SchedulingOfficeSignature_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
schedule_change_form_schedule_change_form.generated_SchedulingOfficeSignature_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.enabled=false;
        }
	}
}
/**
 * @function schedule_change_form_schedule_change_form.generated_SchedulingOfficeSignatureDate_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
schedule_change_form_schedule_change_form.generated_SchedulingOfficeSignatureDate_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.enabled = false;
        }
	}
}
/**
 * @function schedule_change_form_schedule_change_form.generated_generateDOR_click0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
schedule_change_form_schedule_change_form.generated_generateDOR_click0 = function (scope) {
    with(this) {
        with(scope) {
            if(FirstName.value !== null && LastName.value !== null){
   getPdf();
} else{
   showErrorModal("Alert!", "Please fill all details");
}
    


function getPdf() {
    console.log("in view pdf");
    window.guideBridge.getDataXML({
        success: function(result) {
            var jsonData = new FormData();
            console.log("xml=" + result.data);
            jsonData.append('data', result.data.replace(/&amp;/g, 'and'));
            jsonData.append('formPath', '/content/forms/af/schedule-change-form/schedule-change-form');
            jsonData.append('fileName', "Schedule Change Form - "+FirstName.value + " "+LastName.value);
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
 * @function schedule_change_form_schedule_change_form.generated_submit1600234699256_click0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
schedule_change_form_schedule_change_form.generated_submit1600234699256_click0 = function (scope) {
    with(this) {
        with(scope) {
            if(StageIndicator.value === null){
  aftiaDescCWID.value = InitiatorFullName.value+" "+CWID.value;
  EmailSubject.value = "Schedule Change Form - "+InitiatorFullName.value+"("+CWID.value+")";
}

/*InitiatorEmail.value = "yjayaram@fullerton.edu"; 
ChairEmailId.value = "yjayaram@fullerton.edu"; 
DeanEmailId.value = "yjayaram@fullerton.edu"; */

guideBridge.submit();
        }
	}
}
