/**
 * @function career_development_plan_career_development_plan.generated_guideRootPanel_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
career_development_plan_career_development_plan.generated_guideRootPanel_init0 = function (scope) {
    with(this) {
        with(scope) {
            if(StageIndicator.value === null && formSavedStatus.value === null){
  debugger; 
$.ajax({

    type: 'GET',

    url: "/bin/getLoggedUserId",
    dataType: 'json',
    success: function(myresopnse) {
        var userValue = myresopnse.userId;
        //LogUser.value = userValue;

        $.ajax({
            /*type: 'GET',
            url: "/bin/careerDevelopmentPlanUserLookUp",

            data: {
                userID: userValue
            },*/
            url: window.location.origin + "/bin/fullertonProxy",
            type: 'GET',
            data: {
                path: "careerDevelopmentPlanUserLookUp",
                userID: userValue
            },
            dataType: 'json',

            success: function(myresponse) {

                var modal = document.getElementById('myModal');
               // var span = document.getElementsByClassName("close")[0];
                var gifModal = document.getElementById('gifModal');

                if (myresponse.length === 1) {

                    departmentName.value = myresponse[0].DEPTNAME;
                    emplRCD.value = myresponse[0].EMPL_RCD;
                    cbid.value = myresponse[0].UNION_CD;
                    departmentID.value = myresponse[0].DEPTID;
                    lastName.value = myresponse[0].LAST_NAME;
                    firstName.value = myresponse[0].FIRST_NAME;
                    emplID.value = myresponse[0].EMPLID;
                    classification.value = myresponse[0].DESCR;
                  EmpEmailId.value = myresponse[0].EMP_EMAIL_ID;
                 
                    var cbidVal = cbid.value;
                    var deptIdVal = departmentID.value;
                    var empIdVal = emplID.value;
                    $.ajax({

                        /*type: 'GET',

                        url: "/bin/getManagerDetails",
                        data: {
                            deptid: deptIdVal,
                            cwid: empIdVal,
                            union_cd: cbidVal

                        },*/
                        url: window.location.origin + "/bin/fullertonProxy",
                        type: 'GET',
                        data: {
                            path: "getManagerDetails",
                            deptid: deptIdVal,
                            cwid: empIdVal,
                            union_cd: cbidVal

                        },
                        dataType: 'json',
                        success: function(managerDetails) {
                            ManagerUserId.value = managerDetails[0].MANAGER_EMP_USERID;
                            ManagerEmailId.value = managerDetails[0].MANAGER_EMAIL_ID;
                            //ManagerEmailId.value = "yjayaram@fullerton.edu";
							ManagerName.value = managerDetails[0].MANAGER_NAME;
                        },
                        error: function(error) {
                            alert("error block=" + error);
                        }
                    });
                    gifModal.style.display = "none";
                    modal.style.display = "none";

                } else if (myresponse.length > 1) {
                    gifModal.style.display = "none";
                    modal.style.display = "block";

                    hiddenDepartmentID.value = myresponse[0].DEPTID;
                    hiddenCBID.value = myresponse[0].UNION_CD;
                    hiddenEmplRCD.value = myresponse[0].EMPL_RCD;
                    hiddenClassification.value = myresponse[0].DESCR;

                    var col = [];
                    col.push("FIRST_NAME");
                    col.push("LAST_NAME");
                    col.push("EMPLID");
                    col.push("DEPTNAME");
                    col.push("DEPTID");

                    var table = document.createElement("table");
                    table.id = "tb";
                    var tr = table.insertRow(-1);
                    var headings = ["", "First_Name", "Last_Name", "Empl_ID", "Department_Name", "Department_ID"];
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

                        button.onclick = function(event) {

                            hiddentLastName.value = event.currentTarget.parentNode.parentElement.childNodes[1].innerText;
                            hiddentFirstName.value = event.currentTarget.parentNode.parentElement.childNodes[2].innerText;
                            hiddenEmpID.value = event.currentTarget.parentNode.parentElement.childNodes[3].innerText;
                            hiddenDepartmentName.value = event.currentTarget.parentNode.parentElement.childNodes[4].innerText;

                        };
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
                    //  debugger;

                    var footerModal = document.getElementById("modal_footer");
                    var okButton = document.createElement("input");
                    okButton.type = "button";
                    okButton.setAttribute("class", "okBtn");
                    //okButton.id = "okBtn";
                    okButton.value = "OK";

                    okButton.onclick = function(event) {
                        var n;
                        var rButtonStatus;
                        var rButtons = document.getElementsByClassName("rb");
                        for (n = 0; n < rButtons.length; n++) {
                            if (rButtons[n].checked === false) {
                                rButtonStatus = false;
                            } else {

                                hiddenDepartmentName.value = myresponse[n].DEPTNAME;
                                hiddenEmplRCD.value = myresponse[n].EMPL_RCD;
                                hiddenCBID.value = myresponse[n].UNION_CD;
                                hiddenDepartmentID.value = myresponse[n].DEPTID;
                                hiddentLastName.value = myresponse[n].LAST_NAME;
                                hiddentFirstName.value = myresponse[n].FIRST_NAME;
                                hiddenEmpID.value = myresponse[n].EMPLID;
                                hiddenClassification.value = myresponse[n].DESCR;
								EmpEmailId.value = myresponse[n].EMP_EMAIL_ID;
                                rButtonStatus = true;
                                break;
                            }
                        }
                        if (rButtonStatus === false) {
                            showErrorModal("Alert!", "Please select the department");
                            modal.style.display = "block";
                            modal.style.display = "none";
                        } else {

                            departmentName.value = hiddenDepartmentName.value;
                            emplRCD.value = hiddenEmplRCD.value;
                            cbid.value = hiddenCBID.value;
                            departmentID.value = hiddenDepartmentID.value;
                            lastName.value = hiddentLastName.value;
                            firstName.value = hiddentFirstName.value;
                            emplID.value = hiddenEmpID.value;
                            classification.value = hiddenClassification.value;
                            var cbidVal = cbid.value;
                            var deptIdVal = departmentID.value;
                            var empIdVal = emplID.value;
                            $.ajax({

                                /*type: 'GET',

                                url: "/bin/getManagerDetails",
                                data: {
                                    deptid: deptIdVal,
                                    cwid: empIdVal,
                                    union_cd: cbidVal

                                },*/
                                url: window.location.origin + "/bin/fullertonProxy",
                                type: 'GET',
                                data: {
                                    path: "getManagerDetails",
                                    deptid: deptIdVal,
                                    cwid: empIdVal,
                                    union_cd: cbidVal

                                },
                                dataType: 'json',
                                success: function(managerDetails) {
                                    ManagerUserId.value = managerDetails[0].MANAGER_EMP_USERID;
                                    ManagerEmailId.value = managerDetails[0].MANAGER_EMAIL_ID;
                                     //ManagerEmailId.value = "yjayaram@fullerton.edu";
                                  ManagerName.value = managerDetails[0].MANAGER_NAME;

                                },
                                error: function(error) {
                                    alert("error block=" + error);
                                }
                            });
                            modal.style.display = "none";
                        }
                    };

                    footerModal.appendChild(okButton);
                    //gifModal.style.display = "none";

                } else {
                    showErrorModal("Alert!", "No matching records found");

                    //guideBridge.setFocus("guide[0].guide1[0].guideRootPanel[0].formBody[0].benifitPlan[0]");
                   // modal1.style.display = "block";

                    departmentName.value = null;
                    emplRCD.value = null;
                    cbid.value = null;
                    departmentID.value = null;
                    lastName.value = null;
                    firstName.value = null;
                    emplID.value = null;
                    classification.value = null;
                    gifModal.style.display = "none";
                }
                
                // When the user clicks anywhere outside of the modal, close it
              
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
 * @function career_development_plan_career_development_plan.generated_guideRootPanel_init1
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
career_development_plan_career_development_plan.generated_guideRootPanel_init1 = function (scope) {
    with(this) {
        with(scope) {
            if(StageIndicator.value === null){
  forEmployeeSupervisor.visible = false;
  hrUseOnly.visible = false;
}
if(StageIndicator.value === "ToManager"){
  employeeDetails.enabled = false;
  careerGoals.enabled = false;
  requirementsForAchievingGoals.enabled = false;
 addtionalComments.enabled = false;
  forEmployeeSupervisor.visible = true;
  hrUseOnly.visible = false;
}
if(StageIndicator.value === "ToHR"){
  employeeDetails.enabled = false;
  careerGoals.enabled = false;
  requirementsForAchievingGoals.enabled = false;
  addtionalComments.enabled = false;
  forEmployeeSupervisor.visible = true;
  forEmployeeSupervisor.enabled = false;
  hrUseOnly.visible = true;
}

        }
	}
}
/**
 * @function career_development_plan_career_development_plan.generated_guideRootPanel_init2
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
career_development_plan_career_development_plan.generated_guideRootPanel_init2 = function (scope) {
    with(this) {
        with(scope) {
            if(StageIndicator.value === null && formSavedStatus.value === null){
  
$.ajax({

    type: 'GET',

    url: "/bin/getLoggedUserId",
    dataType: 'json',
    success: function(myresopnse) {
        var userValue = myresopnse.userId;
        //LogUser.value = userValue;

        $.ajax({
            type: 'GET',
            url: "/bin/chrsIDUpdateServlet",
            data: {
                action: "Career_Dev_Plan_CHRSID",
                userId: userValue
            },
            dataType: 'json',

            success: function(myresponse) {

                var modal = document.getElementById('myModal');
               // var span = document.getElementsByClassName("close")[0];
                var gifModal = document.getElementById('gifModal');

                if (myresponse.length === 1) {

                    departmentName.value = myresponse[0].DEPTNAME;
                    emplRCD.value = myresponse[0].EMPL_RCD;
                    cbid.value = myresponse[0].UNION_CD;
                    departmentID.value = myresponse[0].DEPTID;
                    lastName.value = myresponse[0].LAST_NAME;
                    firstName.value = myresponse[0].FIRST_NAME;
                    emplID.value = myresponse[0].EMPLID;
                    chrsID.value=myresponse[0].CSU_CHRS_ID;
                    classification.value = myresponse[0].DESCR;
                    EmpEmailId.value = myresponse[0].EMP_EMAIL_ID;
                  
                   // EmpEmailId.value = "yjayaram@fullerton.edu";
                 
                    var cbidVal = cbid.value;
                    var deptIdVal = departmentID.value;
                    var empIdVal = emplID.value;
                    $.ajax({

                        /*type: 'GET',

                        url: "/bin/getManagerDetails",
                        data: {
                            deptid: deptIdVal,
                            cwid: empIdVal,
                            union_cd: cbidVal

                        },*/
                        url: window.location.origin + "/bin/fullertonProxy",
                        type: 'GET',
                        data: {
                            path: "getManagerDetails",
                            deptid: deptIdVal,
                            cwid: empIdVal,
                            union_cd: cbidVal

                        },
                        dataType: 'json',
                        success: function(managerDetails) {
                            ManagerUserId.value = managerDetails[0].MANAGER_EMP_USERID;
                            ManagerEmailId.value = managerDetails[0].MANAGER_EMAIL_ID;
                            
                            // ManagerEmailId.value = "yjayaram@fullerton.edu";
							ManagerName.value = managerDetails[0].MANAGER_NAME;
                        },
                        error: function(error) {
                            alert("error block=" + error);
                        }
                    });
                    gifModal.style.display = "none";
                    modal.style.display = "none";

                } else if (myresponse.length > 1) {
                    gifModal.style.display = "none";
                    modal.style.display = "block";

                 
                    hiddenDepartmentID.value = myresponse[0].DEPTID;
                    hiddenCBID.value = myresponse[0].UNION_CD;
                    hiddenEmplRCD.value = myresponse[0].EMPL_RCD;
                    hiddenClassification.value = myresponse[0].DESCR;

                    var col = [];
                    col.push("CSU_CHRS_ID");
                    col.push("FIRST_NAME");
                    col.push("LAST_NAME");
                    col.push("EMPLID");
                    col.push("DEPTNAME");
                    col.push("DEPTID");

                    var table = document.createElement("table");
                    table.id = "tb";
                    var tr = table.insertRow(-1);
                    var headings = ["","Empl_ID", "First_Name", "Last_Name", "CWID", "Department_Name", "Department_ID"];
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

                        button.onclick = function(event) {

                            hiddenChrsid.value = event.currentTarget.parentNode.parentElement.childNodes[1].innerText;
                            hiddentFirstName.value = event.currentTarget.parentNode.parentElement.childNodes[2].innerText;
                            hiddentLastName.value = event.currentTarget.parentNode.parentElement.childNodes[3].innerText;
                            hiddenEmpID.value = event.currentTarget.parentNode.parentElement.childNodes[4].innerText;
                            hiddenDepartmentName.value = event.currentTarget.parentNode.parentElement.childNodes[5].innerText;
                          

                        };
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
                    okButton.value = "OK";

                    okButton.onclick = function(event) {
                        var n;
                        var rButtonStatus;
                        var rButtons = document.getElementsByClassName("rb");
                        for (n = 0; n < rButtons.length; n++) {
                            if (rButtons[n].checked === false) {
                                rButtonStatus = false;
                            } else {

                                hiddenDepartmentName.value = myresponse[n].DEPTNAME;
                                hiddenEmplRCD.value = myresponse[n].EMPL_RCD;
                                hiddenCBID.value = myresponse[n].UNION_CD;
                                hiddenDepartmentID.value = myresponse[n].DEPTID;
                                hiddentLastName.value = myresponse[n].LAST_NAME;
                                hiddentFirstName.value = myresponse[n].FIRST_NAME;
                                hiddenEmpID.value = myresponse[n].EMPLID;
                                hiddenChrsid.value= myresponse[n].CSU_CHRS_ID;
                                hiddenClassification.value = myresponse[n].DESCR;
								EmpEmailId.value = myresponse[n].EMP_EMAIL_ID;
                               
                               // EmpEmailId.value = "yjayaram@fullerton.edu";
                                rButtonStatus = true;
                                break;
                            }
                        }
                        if (rButtonStatus === false) {
                            showErrorModal("Alert!", "Please select the department");
                            modal.style.display = "block";
                            modal.style.display = "none";
                        } else {

                            departmentName.value = hiddenDepartmentName.value;
                            emplRCD.value = hiddenEmplRCD.value;
                            cbid.value = hiddenCBID.value;
                            departmentID.value = hiddenDepartmentID.value;
                            lastName.value = hiddentLastName.value;
                            firstName.value = hiddentFirstName.value;
                            emplID.value = hiddenEmpID.value;
                            chrsID.value =  hiddenChrsid.value;
                            classification.value = hiddenClassification.value;
                            var cbidVal = cbid.value;
                            var deptIdVal = departmentID.value;
                            var empIdVal = emplID.value;
                            $.ajax({

                                /*type: 'GET',

                                url: "/bin/getManagerDetails",
                                data: {
                                    deptid: deptIdVal,
                                    cwid: empIdVal,
                                    union_cd: cbidVal

                                },*/
                                url: window.location.origin + "/bin/fullertonProxy",
                                type: 'GET',
                                data: {
                                    path: "getManagerDetails",
                                    deptid: deptIdVal,
                                    cwid: empIdVal,
                                    union_cd: cbidVal

                                },
                                dataType: 'json',
                                success: function(managerDetails) {
                                    ManagerUserId.value = managerDetails[0].MANAGER_EMP_USERID;
                                    ManagerEmailId.value = managerDetails[0].MANAGER_EMAIL_ID;
                                    
                                  // ManagerEmailId.value = "yjayaram@fullerton.edu";
                                  ManagerName.value = managerDetails[0].MANAGER_NAME;

                                },
                                error: function(error) {
                                    alert("error block=" + error);
                                }
                            });
                            modal.style.display = "none";
                        }
                    };

                    footerModal.appendChild(okButton);
                    //gifModal.style.display = "none";

                } else {
                    showErrorModal("Alert!", "No matching records found");

                    //guideBridge.setFocus("guide[0].guide1[0].guideRootPanel[0].formBody[0].benifitPlan[0]");
                   // modal1.style.display = "block";

                    departmentName.value = null;
                    emplRCD.value = null;
                    cbid.value = null;
                    departmentID.value = null;
                    lastName.value = null;
                    firstName.value = null;
                    emplID.value = null;
                    chrsID.value=null;
                    classification.value = null;
                    gifModal.style.display = "none";
                }
                
                // When the user clicks anywhere outside of the modal, close it
              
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
 * @function career_development_plan_career_development_plan.generated_InformationTab_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
career_development_plan_career_development_plan.generated_InformationTab_init0 = function (scope) {
    with(this) {
        with(scope) {
            if (StageIndicator.value === null) {

    (function() {
        "use strict";

        var AI_FORM_URL_SERVLET = "/bin/getAISmartFormsDetails";
        var AI_FORM_TOKEN_SERVLET = "/bin/forms/registerSession";
        var AI_FORM_ID = "FO000006";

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
 * @function career_development_plan_career_development_plan.generated_chrsID_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
career_development_plan_career_development_plan.generated_chrsID_init0 = function (scope) {
    with(this) {
        with(scope) {
            if (StageIndicator.value === null && this.value === null) {
  this.mandatory=true;
}
	
this.enabled = false;
        }
	}
}
/**
 * @function career_development_plan_career_development_plan.generated_emplID_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
career_development_plan_career_development_plan.generated_emplID_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.enabled = false;
        }
	}
}
/**
 * @function career_development_plan_career_development_plan.generated_firstName_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
career_development_plan_career_development_plan.generated_firstName_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.enabled = false;
        }
	}
}
/**
 * @function career_development_plan_career_development_plan.generated_lastName_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
career_development_plan_career_development_plan.generated_lastName_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.enabled = false;
        }
	}
}
/**
 * @function career_development_plan_career_development_plan.generated_dateInitiated_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
career_development_plan_career_development_plan.generated_dateInitiated_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.enabled = false;	
/*var dateString = new Date().toLocaleString("en-US", {
                timeZone: (Intl.DateTimeFormat().resolvedOptions().timeZone)
            }).replace(/[^ -~]/g, ' ');
            var dateObject = new Date(dateString);
            var curyear = dateObject.getFullYear();
            var curyearMonth = dateObject.getMonth() + 1;
            var curyearDay = dateObject.getDate();
            var dateInitiate = (curyear + "-" + curyearMonth + "-" + curyearDay);*/
            this.value = getDateforAdaptiveForm();
        }
	}
}
/**
 * @function career_development_plan_career_development_plan.generated_departmentName_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
career_development_plan_career_development_plan.generated_departmentName_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.enabled = false;
        }
	}
}
/**
 * @function career_development_plan_career_development_plan.generated_departmentID_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
career_development_plan_career_development_plan.generated_departmentID_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.enabled = false;
        }
	}
}
/**
 * @function career_development_plan_career_development_plan.generated_emplRCD_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
career_development_plan_career_development_plan.generated_emplRCD_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.enabled = false;
        }
	}
}
/**
 * @function career_development_plan_career_development_plan.generated_classification_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
career_development_plan_career_development_plan.generated_classification_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.enabled = false;
        }
	}
}
/**
 * @function career_development_plan_career_development_plan.generated_cbid_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
career_development_plan_career_development_plan.generated_cbid_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.enabled = false;
        }
	}
}
/**
 * @function career_development_plan_career_development_plan.generated_supportDoc1_valueCommit0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
career_development_plan_career_development_plan.generated_supportDoc1_valueCommit0 = function (scope) {
    with(this) {
        with(scope) {
            
if (StageIndicator.value === null) {

var filePath = supportDoc1.fileAttachment.value;
//alert("filePath: " + filePath);
var flag = 0;
if(flag === 0){
if(checkSupDocMimeType(filePath) === true){
  showErrorModal("Älert!","Only PDF, JPEG, PNG, JPG, TIF, TIFF files are allowed");
  supportDoc1.fileAttachment.value = null; 
  flag = 1;
}else{
  flag = 0;
}
}
if(flag === 0){
var fname = replaceSplCharInFileName(filePath);
if(fname !== false){
  supportDoc1.fileAttachment.value = fname;
}
}

}
        }
	}
}
/**
 * @function career_development_plan_career_development_plan.generated_EmpCB_valueCommit0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
career_development_plan_career_development_plan.generated_EmpCB_valueCommit0 = function (scope) {
    with(this) {
        with(scope) {
            


  
  if(StageIndicator.value === null){
if(this.value == 1){

        if (employeeDate.value === null) {
           /* var dateString = new Date().toLocaleString("en-US", {
                timeZone: (Intl.DateTimeFormat().resolvedOptions().timeZone)
            }).replace(/[^ -~]/g, ' ');
            var dateObject = new Date(dateString);
            var curyear = dateObject.getFullYear();
            var curyearMonth = dateObject.getMonth() + 1;
            var curyearDay = dateObject.getDate();
            var d = (curyear + "-" + curyearMonth + "-" + curyearDay);*/
            employeeDate.value = getDateforAdaptiveForm();
            employeeDate.enabled = false;
           $.ajax({

                /*type: 'GET',

                url: "/bin/getLoggedInUserDetailsFromDB",*/
                //url: window.location.origin + "/bin/fullertonProxy",
                //type: 'GET',
                //data: {
                    //path: "getLoggedInUserDetailsFromDB"
                //},
                url:"/bin/getLoggedUserId",
                type: 'GET',
                dataType: 'json',
                success: function(myresopnse) {
                    //var userValue = myresopnse[0].FULL_NAME;
                    var userValue = myresopnse.username;
                    employeeSignature.value = userValue;
                 
                },
                error: function(error) {
                    alert("error block=" + error);
                }
            });
        } else {
            employeeDate.enabled = false;
            employeeSignature.enabled = false;
        }
}else{
     employeeDate.value = null;
            employeeSignature.value = null;
}
}



        }
	}
}
/**
 * @function career_development_plan_career_development_plan.generated_employeeSignature_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
career_development_plan_career_development_plan.generated_employeeSignature_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.enabled = false;
        }
	}
}
/**
 * @function career_development_plan_career_development_plan.generated_employeeDate_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
career_development_plan_career_development_plan.generated_employeeDate_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.enabled = false;
        }
	}
}
/**
 * @function career_development_plan_career_development_plan.generated_discussionCHK_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
career_development_plan_career_development_plan.generated_discussionCHK_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.enabled = false;
        }
	}
}
/**
 * @function career_development_plan_career_development_plan.generated_discussionCHK_valueCommit0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
career_development_plan_career_development_plan.generated_discussionCHK_valueCommit0 = function (scope) {
    with(this) {
        with(scope) {
            

  
  if(StageIndicator.value === "ToManager"){
if(this.value == 1){

        if (supervisorDate.value === null) {
           /* var dateString = new Date().toLocaleString("en-US", {
                timeZone: (Intl.DateTimeFormat().resolvedOptions().timeZone)
            }).replace(/[^ -~]/g, ' ');
            var dateObject = new Date(dateString);
            var curyear = dateObject.getFullYear();
            var curyearMonth = dateObject.getMonth() + 1;
            var curyearDay = dateObject.getDate();
            var d = (curyear + "-" + curyearMonth + "-" + curyearDay);*/
            supervisorDate.value = getDateforAdaptiveForm();
            supervisorDate.enabled = false;
           $.ajax({

                /*type: 'GET',

                url: "/bin/getLoggedInUserDetailsFromDB",*/
                //url: window.location.origin + "/bin/fullertonProxy",
                //type: 'GET',
                //data: {
                    //path: "getLoggedInUserDetailsFromDB"
                //},
                url:"/bin/getLoggedUserId",
                type: 'GET',
                dataType: 'json',
                success: function(myresopnse) {
                    //var userValue = myresopnse[0].FULL_NAME;
                    var userValue = myresopnse.username;
                    supervisorSignature.value = userValue;
                 
                },
                error: function(error) {
                    alert("error block=" + error);
                }
            });
        } else {
            supervisorDate.enabled = false;
            supervisorSignature.enabled = false;
        }
}else{
     supervisorDate.value = null;
            supervisorSignature.value = null;
}
}



        }
	}
}
/**
 * @function career_development_plan_career_development_plan.generated_discussedDate_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
career_development_plan_career_development_plan.generated_discussedDate_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.enabled = false;
        }
	}
}
/**
 * @function career_development_plan_career_development_plan.generated_supervisorSignature_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
career_development_plan_career_development_plan.generated_supervisorSignature_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.enabled = false;
        }
	}
}
/**
 * @function career_development_plan_career_development_plan.generated_supervisorDate_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
career_development_plan_career_development_plan.generated_supervisorDate_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.enabled = false;
        }
	}
}
/**
 * @function career_development_plan_career_development_plan.generated_HRCB_valueCommit0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
career_development_plan_career_development_plan.generated_HRCB_valueCommit0 = function (scope) {
    with(this) {
        with(scope) {
            

  
  if(StageIndicator.value === "ToHR"){
if(this.value == 1){

        if (analystDate.value === null) {
          /*  var dateString = new Date().toLocaleString("en-US", {
                timeZone: (Intl.DateTimeFormat().resolvedOptions().timeZone)
            }).replace(/[^ -~]/g, ' ');
            var dateObject = new Date(dateString);
            var curyear = dateObject.getFullYear();
            var curyearMonth = dateObject.getMonth() + 1;
            var curyearDay = dateObject.getDate();
            var d = (curyear + "-" + curyearMonth + "-" + curyearDay);*/
            analystDate.value = getDateforAdaptiveForm();
            analystDate.enabled = false;
           $.ajax({

                /*type: 'GET',

                url: "/bin/getLoggedInUserDetailsFromDB",*/
                //url: window.location.origin + "/bin/fullertonProxy",
                //type: 'GET',
                //data: {
                    //path: "getLoggedInUserDetailsFromDB"
                //},
                url:"/bin/getLoggedUserId",
                type: 'GET',
                dataType: 'json',
                success: function(myresopnse) {
                    //var userValue = myresopnse[0].FULL_NAME;
                    var userValue = myresopnse.username;
                    analystSignature.value = userValue;
                 
                },
                error: function(error) {
                    alert("error block=" + error);
                }
            });
        } else {
            analystDate.enabled = false;
            analystSignature.enabled = false;
        }
}else{
     analystDate.value = null;
            analystSignature.value = null;
}
}



        }
	}
}
/**
 * @function career_development_plan_career_development_plan.generated_careerAdviseYes_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
career_development_plan_career_development_plan.generated_careerAdviseYes_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.enabled = false;
        }
	}
}
/**
 * @function career_development_plan_career_development_plan.generated_analystSignature_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
career_development_plan_career_development_plan.generated_analystSignature_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.enabled = false;
        }
	}
}
/**
 * @function career_development_plan_career_development_plan.generated_analystDate_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
career_development_plan_career_development_plan.generated_analystDate_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.enabled = false;
        }
	}
}
/**
 * @function career_development_plan_career_development_plan.generated_hiddenPanel_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
career_development_plan_career_development_plan.generated_hiddenPanel_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.visible = false;
        }
	}
}
/**
 * @function career_development_plan_career_development_plan.generated_LogUser_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
career_development_plan_career_development_plan.generated_LogUser_init0 = function (scope) {
    with(this) {
        with(scope) {
            //alert("on top")	;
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
 * @function career_development_plan_career_development_plan.generated_workflow_initiator_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
career_development_plan_career_development_plan.generated_workflow_initiator_init0 = function (scope) {
    with(this) {
        with(scope) {
            if (StageIndicator.value === null) {
    $.ajax({

type: 'GET', 

url:"/bin/getLoggedUserId",
dataType: 'json',
success: function(myresopnse){
  var userValue = myresopnse.userId;
  workflow_initiator.value = userValue;
  
},
  error: function(error){
alert("error block="+error);
}
});
}

        }
	}
}
/**
 * @function career_development_plan_career_development_plan.generated_GenerateDOR_click0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
career_development_plan_career_development_plan.generated_GenerateDOR_click0 = function (scope) {
    with(this) {
        with(scope) {
            if(shortTermsGoal.value === null && longTermGoals.value === null){
     showErrorModal("Alert!","Please describe short- and/or long-term goals");       	  
    }else if(education1.value === null){
       showErrorModal("Alert!","Please describe education needed to reach your career goals");          
    }else if(emplID.value === null && EmpCB.value === null){
  		 showErrorModal("Alert!","Please fill all the required fields");
}else{
      getPdf();
    }
  


function getPdf() {
   
   window.guideBridge.getDataXML({
        success: function(result) {
            var jsonData = new FormData();
            jsonData.append('data', result.data.replace(/&amp;/g, 'and'));
            jsonData.append('formPath', '/content/forms/af/career-development-plan/career-development-plan');
            jsonData.append('fileName',firstName.value+"_"+lastName.value+"("+emplID.value+")"+"_"+ Date.now());          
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
 * @function career_development_plan_career_development_plan.generated_saveguidedraft1578052124125_click0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
career_development_plan_career_development_plan.generated_saveguidedraft1578052124125_click0 = function (scope) {
    with(this) {
        with(scope) {
             if(emplID.value !== null){
   formSavedStatus.value = "1";
        aftiaDescCWID.value = (firstName.value + " " + lastName.value + " " + emplID.value);
   
  }
handleDraftSave(this);


        }
	}
}
/**
 * @function career_development_plan_career_development_plan.generated_submit1578052142813_click0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
career_development_plan_career_development_plan.generated_submit1578052142813_click0 = function (scope) {
    with(this) {
        with(scope) {
            if(shortTermsGoal.value === null && longTermGoals.value === null){
     showErrorModal("Alert!","Please describe short- and/or long-term goals");
      
  	  
    }else if(education1.value === null){
       showErrorModal("Alert!","Please describe education needed to reach your career goals");
      
      
    }else{
      if(emplID.value !== null){
   
        aftiaDescCWID.value = (firstName.value + " " + lastName.value + " " + emplID.value);
   
  }
      if(lastName.value !== null){
        EmailSubject.value = "Career Development Plan - "+lastName.value;
      }else{
        EmailSubject.value = "Career Development Plan";
      }
      
      /*ManagerEmailId.value = "swathi.kumari@thoughtfocus.com";
      EmpEmailId.value = "swathi.kumari@thoughtfocus.com";*/
      
     
      
      /*ManagerEmailId.value = "ram.singh@thoughtfocus.com";
      EmpEmailId.value = "ram.singh@thoughtfocus.com";*/
      
	 //ManagerEmailId.value = "yjayaram@fullerton.edu";
     //EmpEmailId.value = "yjayaram@fullerton.edu";
      
      guideBridge.submit();
    }

        }
	}
}
