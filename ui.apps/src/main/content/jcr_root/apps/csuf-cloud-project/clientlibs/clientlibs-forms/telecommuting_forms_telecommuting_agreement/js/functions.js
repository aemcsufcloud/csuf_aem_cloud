/**
 * @function telecommuting_forms_telecommuting_agreement.generated_guideRootPanel_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
telecommuting_forms_telecommuting_agreement.generated_guideRootPanel_init0 = function (scope) {
    with(this) {
        with(scope) {
            if(StageIndicator.value === null){
   var gifModal = document.getElementById('gifModal');
   gifModal.style.display = "block";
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
                success: function(myresponse) {debugger;
                   var modal = document.getElementById('myModal');
                   var span = document.getElementsByClassName("close")[0];
                  if(myresponse.length == 1){
                    if(myresponse[0].UNION_CD != "R03" ){
                    var userValue = myresponse[0].EMP_NAME;
                    var cwid = myresponse[0].EMPLID;
                    EmplName.value = userValue;
                    EmplId.value = cwid;
                    EmpFirstName.value = myresponse[0].FIRST_NAME;
                    EmpLastName.value = myresponse[0].LAST_NAME;
                    EmplUserId.value =  myresponse[0].EMP_USERID;
                    EmplEmail.value = myresponse[0].EMAILID;
                    //EmplEmail.value = "yjayaram@fullerton.edu";
                    EmployeeName.value = userValue+" - "+cwid; 
                    EmplDept.value = myresponse[0].DEPTID;
                    EmplUnionCode.value = myresponse[0].UNION_CD;
                      Division.value = myresponse[0].DIVSION;
                      DivisionName.value = myresponse[0].DIVISION_NAME;
                      EmployeeTitle.value = myresponse[0].DESCR;
                    //Department.value = myresponse[0].DEPTNAME;
                    if(EmplUnionCode.value == "M80" || EmplUnionCode.value == "R04" || EmplUnionCode.value == "C99" || (EmplUserId.value).toLowerCase().startsWith("zz")){
                      						CSUMPPEmployeesSection.visible = true;
                                              MPPTitle.visible = true;
                      						CSUEUEmployeesSection.visible = false;
                                            CSUEUTitle.visible = false;
                                             }else{
                                              CSUMPPEmployeesSection.visible = false;
                                                 MPPTitle.visible = false;
                                              CSUEUEmployeesSection.visible = true;
                                               CSUEUTitle.visible = true;
                                            }
                    AdminName.value = myresponse[0].MANAGE_EMP_NAME;
                    getAdministratorData(EmplId.value,EmplUnionCode.value,EmplDept.value);
                    gifModal.style.display = "none";
                    modal.style.display = "none";
                  }else{
                    gifModal.style.display = "none";
                    modal.style.display = "none";
                    submit1600234699256.enabled = false;
                    showErrorModal("Alert!","You currently do not have permission to access this AEM Form. Please contact <a href='hr@fullerton.edu'>hr@fullerton.edu</a> if you have any questions.");
                  }
                  }else if(myresponse.length > 1){
                     gifModal.style.display = "none";
                     modal.style.display = "block";
                    var user = myresponse[0].EMP_NAME;
                    EmpFirstName.value = myresponse[0].FIRST_NAME;
                    EmpLastName.value = myresponse[0].LAST_NAME;
                    var emplid = myresponse[0].EMPLID;
                    EmplName.value = user;
                    EmplId.value = emplid;
                    EmplUserId.value =  myresponse[0].EMP_USERID;
                    EmplEmail.value = myresponse[0].EMAILID;
                   
                    //EmplEmail.value = "yjayaram@fullerton.edu";
                    EmployeeName.value = user+" - "+emplid;
                                var col = [];
                                col.push("EMPLID");
                                col.push("LAST_NAME");
                                col.push("FIRST_NAME");
                                col.push("DEPTID");
                                col.push("DEPTNAME");
                                col.push("UNION_CD");
                                col.push("EMPL_RCD");
                   				var table = document.createElement("table");
                                table.id = "tb";
                                var tr = table.insertRow(-1);
                                var headings = ["", "Emp ID", "Last Name", "First Name", "Department Id", "Department Name","CBID","Empl RCD"];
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

                                okButton.value = "OK";
                                okButton.onclick = function(event) {

                                    var n;
                                    var rButtonStatus;

                                    var rButtons = document.getElementsByClassName("rb");
                                    for (n = 0; n < rButtons.length; n++) {
                                        if (rButtons[n].checked === false) {
                                            rButtonStatus = false;
                                        } else {
                                          debugger;
                                          if(myresponse[n].UNION_CD != "R03" ){
                                            EmplDept.value = myresponse[n].DEPTID;
                    						EmplUnionCode.value = myresponse[n].UNION_CD;
                                             Division.value = myresponse[n].DIVSION;
                                             DivisionName.value = myresponse[n].DIVISION_NAME;
                                             EmployeeTitle.value = myresponse[n].DESCR;
                                          	//Department.value = myresponse[n].DEPTNAME;
                                           	if(EmplUnionCode.value == "M80" || EmplUnionCode.value == "R04" || EmplUnionCode.value == "C99"||(EmplUserId.value).toLowerCase().startsWith("zz")){
                      						CSUMPPEmployeesSection.visible = true;
                                              MPPTitle.visible = true;
                      						CSUEUEmployeesSection.visible = false;
                                            CSUEUTitle.visible = false;
                                             }else{
                                              CSUMPPEmployeesSection.visible = false;
                                                 MPPTitle.visible = false;
                                              CSUEUEmployeesSection.visible = true;
                                               CSUEUTitle.visible = true;
                                            }
                                          	AdminName.value = myresponse[n].MANAGE_EMP_NAME;
                                            getAdministratorData(EmplId.value,EmplUnionCode.value,EmplDept.value);
                                            rButtonStatus = true;
                                            break;
                                            }else{
                    gifModal.style.display = "none";
                    modal.style.display = "none";
                                              submit1600234699256.enabled = false;
                                             showErrorModal("Alert!","You currently do not have permission to access this AEM Form. Please contact <a href='hr@fullerton.edu'>hr@fullerton.edu</a> if you have any questions.");
                  }
                                        }
                                    }
                                    if (rButtonStatus === false) {
                                        if(EmplUnionCode.value !== null){
                                        showErrorModal("Alert!", "Please select the department");
                                        modal.style.display = "block";
                                        }else{
                                          gifModal.style.display = "none";
                                        modal.style.display = "none";
                                        }
                                    } else {                                        	
										gifModal.style.display = "none";
                                        modal.style.display = "none";

                                    }
                                };
                    footerModal.appendChild(okButton);
                  }else{
                    gifModal.style.display = "none";
                    EmplName.value = "";
                    EmplId.value = "";
                    EmplUserId.value =  "";
                    EmplEmail.value = "";
                    EmployeeName.value = "";
                    AdminName.value = "";
                    showErrorModal("Alert!","No matching records found");
                  }
                }
   });
}
function getAdministratorData(emplId,union_cd,deptId){
  $.ajax({
            /*type: 'GET',
            url: "/bin/getEvaluationFormData",
            data: {
                deptID: deptId,
                cwid: emplId,
              	union_cd:union_cd,
              action:"SPE_MANAGER_DETAILS"
            },*/
            url: window.location.origin + "/bin/fullertonProxy",
            type: 'GET',
            data: {
                path: "getEvaluationFormData",
                deptID: deptId,
                cwid: emplId,
              	union_cd:union_cd,
              action:"SPE_MANAGER_DETAILS"
            },
            dataType: 'json',
            success: function(myresponse) {

                var modal = document.getElementById('myModal');
                var span = document.getElementsByClassName("close")[0];

                if (myresponse.length === 1) {
                    Department.value = myresponse[0].MANAGER_DEPTNAME;
                    AdminUserId.value = myresponse[0].MANAGER_EMP_USERID;
                    AdminEmail.value = myresponse[0].MANAGER_EMAIL_ID;   
                    //AdminEmail.value = "yjayaram@fullerton.edu";
                }  
              // added below method on 01112024
              else if(myresponse.length > 1){
                  var count = 0;
                  var managerEmailID = myresponse[0].MANAGER_EMAIL_ID;
                  var managerUserID =  myresponse[0].MANAGER_EMP_USERID;
                  for(var l=1; l<myresponse.length; l++){
                    if((managerEmailID.toLowerCase() == (myresponse[l].MANAGER_EMAIL_ID).toLowerCase())&&(managerUserID.toLowerCase() == (myresponse[l].MANAGER_EMP_USERID).toLowerCase())){
                    }else{
                      count = count+1;
                    } 
                  }
                  if(count === 0){
                    AdminUserId.value = myresponse[0].MANAGER_EMP_USERID;
                    AdminEmail.value = myresponse[0].MANAGER_EMAIL_ID; 
                  }
                }
              
              
              
            }
        });
  
}
        }
	}
}
/**
 * @function telecommuting_forms_telecommuting_agreement.generated_guideRootPanel_init1
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
telecommuting_forms_telecommuting_agreement.generated_guideRootPanel_init1 = function (scope) {
    with(this) {
        with(scope) {
            if(StageIndicator.value === null){
  SignatureACK.visible = true;
  EmpSignaturePanel.visible = true;
  AdminSignPanel.visible = false;
  HRSSignPanel.visible = false;
  AVPSignPanel.visible = false;
}

if(StageIndicator.value == "ToAdmin"){
  AgreementInformation.enabled = false;
  Instructions.enabled = false;
  HomeSafetyChecklist.enabled = false;
  SupDocPanel.visible = false;
  SignatureACK.visible = true;
  EmpSignaturePanel.enabled = false;
  AdminSignPanel.visible = true;
  if(HRSCB.value == 1){
    HRSSignPanel.visible = true;
    HRSSignPanel.enabled = false;
  }else{
    HRSSignPanel.visible = false;
  }
  AVPSignPanel.visible = false;
}
if(StageIndicator.value == "ToHR"){
  AgreementInformation.enabled = false;
  Instructions.enabled = false;
  HomeSafetyChecklist.enabled = false;
  SupDocPanel.visible = false;
  SignatureACK.visible = true;
  EmpSignaturePanel.enabled = false;
  HRSSignPanel.visible = true;
  HRSSignPanel.enabled = true;
  if(AdminCB.value == 1){
    AdminSignPanel.visible = true;
    AdminSignPanel.enabled = false;
  }else{
    AdminSignPanel.visible = false;
  }
  AVPSignPanel.visible = false;
}
if(StageIndicator.value == "ToAVP"){
  AgreementInformation.enabled = false;
  Instructions.enabled = false;
  HomeSafetyChecklist.enabled = false;
  SupDocPanel.visible = false;
  SignatureACK.visible = true;
  EmpSignaturePanel.enabled = false;
  HRSSignPanel.visible = true;
  HRSSignPanel.enabled = false;
  AdminSignPanel.visible = true;
  AdminSignPanel.enabled = false;  
  AVPSignPanel.visible = true;
}
if(StageIndicator.value == "ToRequestor"){
  AgreementInformation.enabled = true;
  Instructions.enabled = false;
  HomeSafetyChecklist.enabled = true;
  SupDocPanel.visible = false;
  SignatureACK.visible = true;
  SignatureACK.enabled = true;
  if(HRSCB.value == 1){
    HRSSignPanel.visible = true;
    HRSSignPanel.enabled = false;
  }else{
    HRSSignPanel.visible = false;
  }
  if(AdminCB.value == 1){
    AdminSignPanel.visible = true;
    AdminSignPanel.enabled = false;
  }else{
    AdminSignPanel.visible = false;
  }
  AVPSignPanel.visible = false;
}
        }
	}
}
/**
 * @function telecommuting_forms_telecommuting_agreement.generated_guideRootPanel_init2
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
telecommuting_forms_telecommuting_agreement.generated_guideRootPanel_init2 = function (scope) {
    with(this) {
        with(scope) {
            guideBridge.on("validationComplete" , function(event, payload) {
    guideBridge.on("elementButtonClicked" , function(event, payload) {
     var component = payload.target; // Button which wass clicked
     console.log("Button which was clicked " + component.name);
});
 debugger;

 
//setFundSourceOptions();  
});

        }
	}
}
/**
 * @function telecommuting_forms_telecommuting_agreement.generated_textdraw1575095828043_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
telecommuting_forms_telecommuting_agreement.generated_textdraw1575095828043_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.visible= false;
        }
	}
}
/**
 * @function telecommuting_forms_telecommuting_agreement.generated_CSUEUTitle_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
telecommuting_forms_telecommuting_agreement.generated_CSUEUTitle_init0 = function (scope) {
    with(this) {
        with(scope) {
            if(StageIndicator.value === null){
  this.visible = false;
}else{
  if(EmplUnionCode.value == "M80" || EmplUnionCode.value == "R04" || EmplUnionCode.value == "C99" ||(EmplUserId.value).toLowerCase().startsWith("zz")){
    CSUMPPEmployeesSection.visible = true;
    MPPTitle.visible = true;
    CSUEUEmployeesSection.visible = false;
    CSUEUTitle.visible = false;
  }else{
    CSUMPPEmployeesSection.visible = false;
    MPPTitle.visible = false;
    CSUEUEmployeesSection.visible = true;
    CSUEUTitle.visible = true;
}
}
        }
	}
}
/**
 * @function telecommuting_forms_telecommuting_agreement.generated_MPPTitle_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
telecommuting_forms_telecommuting_agreement.generated_MPPTitle_init0 = function (scope) {
    with(this) {
        with(scope) {
            if(StageIndicator.value === null){
  this.visible = false;
}else{
  if(EmplUnionCode.value == "M80" || EmplUnionCode.value == "R04" || EmplUnionCode.value == "C99" ||  (EmplUserId.value).toLowerCase().startsWith("zz")){
    CSUMPPEmployeesSection.visible = true;
    MPPTitle.visible = true;
    CSUEUEmployeesSection.visible = false;
    CSUEUTitle.visible = false;
  }else{
    CSUMPPEmployeesSection.visible = false;
    MPPTitle.visible = false;
    CSUEUEmployeesSection.visible = true;
    CSUEUTitle.visible = true;
}
}
        }
	}
}
/**
 * @function telecommuting_forms_telecommuting_agreement.generated_AgreementInformation_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
telecommuting_forms_telecommuting_agreement.generated_AgreementInformation_init0 = function (scope) {
    with(this) {
        with(scope) {
            if (StageIndicator.value === null) {

    (function() {
        "use strict";

        var AI_FORM_URL_SERVLET = "/bin/getAISmartFormsDetails";
        var AI_FORM_TOKEN_SERVLET = "/bin/forms/registerSession";
        var AI_FORM_ID = "FO000002";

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
 * @function telecommuting_forms_telecommuting_agreement.generated_OfficialWorkLocation_valueCommit0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
telecommuting_forms_telecommuting_agreement.generated_OfficialWorkLocation_valueCommit0 = function (scope) {
    with(this) {
        with(scope) {
            if(StageIndicator.value === null || StageIndicator.value == "ToRequestor"){
  if(this.value == "Other"){
    OtherLocation.enabled = true;
    OtherLocation.visible = true;
    OtherLocation.mandatory = true;
  }else{
    OtherLocation.enabled = false;
    OtherLocation.visible = false;
    OtherLocation.mandatory = false;
    OtherLocation.value = "";
  }
}
        }
	}
}
/**
 * @function telecommuting_forms_telecommuting_agreement.generated_TelecommutingLocation_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
telecommuting_forms_telecommuting_agreement.generated_TelecommutingLocation_init0 = function (scope) {
    with(this) {
        with(scope) {
            $.ajax({
            /*type: 'GET',
            url: "/bin/getTelecommuteAgreementData",
            data: {                
              action:"CALFORNIA_CITIES"
            },*/
            url: window.location.origin + "/bin/fullertonProxy",
            type: 'GET',
            data: {
              path: "getTelecommuteAgreementData",
              action:"CALFORNIA_CITIES"
            },
            dataType: 'json',
            success: function(myresponse) {
 			var result = [];
                if (myresponse.length !== 0) {
                for (var i = 0; i < myresponse.length; i++) {
                var item = myresponse[i].CITY_NAME;
                result.push(item);
            }

            TelecommutingLocation.items = result;               
                }                 
            }
        });
        }
	}
}
/**
 * @function telecommuting_forms_telecommuting_agreement.generated_TelecommutingLocation_valueCommit0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
telecommuting_forms_telecommuting_agreement.generated_TelecommutingLocation_valueCommit0 = function (scope) {
    with(this) {
        with(scope) {
            TelecommutingFromCity.value = this.value;
        }
	}
}
/**
 * @function telecommuting_forms_telecommuting_agreement.generated_HiddenPanel_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
telecommuting_forms_telecommuting_agreement.generated_HiddenPanel_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.visible = false;
        }
	}
}
/**
 * @function telecommuting_forms_telecommuting_agreement.generated_workflow_initiator_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
telecommuting_forms_telecommuting_agreement.generated_workflow_initiator_init0 = function (scope) {
    with(this) {
        with(scope) {
            if(StageIndicator.value === null){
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
 * @function telecommuting_forms_telecommuting_agreement.generated_Division_valueCommit0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
telecommuting_forms_telecommuting_agreement.generated_Division_valueCommit0 = function (scope) {
    with(this) {
        with(scope) {
            
if(StageIndicator.value === null){
  var divisionVal = this.value;
  
$.ajax({

/*type: 'GET', 


url:"/bin/getTelecommuteAgreementData",
  data: {
                division: divisionVal,
    			action:"HR_DIV_REVIEWER"
                
            },*/
url: window.location.origin + "/bin/fullertonProxy",
type: 'GET',
data: {
                path: "getTelecommuteAgreementData",
                division: divisionVal,
    			action:"HR_DIV_REVIEWER"
                
            },
dataType: 'json',
success: function(myresopnse){
  
   DivisionAppUserID.value =myresopnse[0].USERID;
   var fname =myresopnse[0].FIRSTNAME;
   var lname =myresopnse[0].LASTNAME;
   DivisionAppEmail.value =myresopnse[0].EMAIL;
  
  DivisionAppName.value = (fname).concat(" "+lname);
  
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
 * @function telecommuting_forms_telecommuting_agreement.generated_Instructions_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
telecommuting_forms_telecommuting_agreement.generated_Instructions_init0 = function (scope) {
    with(this) {
        with(scope) {
            if(StageIndicator.value !== null){  debugger;
if(EmplUnionCode.value == "M80" || EmplUnionCode.value == "R04" || EmplUnionCode.value == "C99" ||  (EmplUserId.value).toLowerCase().startsWith("zz")){
                      CSUMPPEmployeesSection.visible = true;
                      CSUEUEmployeesSection.visible = false;
                    }else{
                      CSUMPPEmployeesSection.visible = false;
                      CSUEUEmployeesSection.visible = true;
                    }
}
        }
	}
}
/**
 * @function telecommuting_forms_telecommuting_agreement.generated_TelecommuterCB_valueCommit0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
telecommuting_forms_telecommuting_agreement.generated_TelecommuterCB_valueCommit0 = function (scope) {
    with(this) {
        with(scope) {
            if (this.value == 1) {
    if (StageIndicator.value === null || StageIndicator.value == "ToRequestor") {
        if (TelecommuterSignDate.value === null) {
            

            TelecommuterSignDate.enabled = false;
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
                    TelecommuterName.value = userValue;
                  TelecommuterSignature.value = userValue;
                  TelecommuterSignDate.value = myresopnse[0].SERVER_DATE;
                },
                error: function(error) {
                    alert("error block=" + error);
                }
            });          

        } 
    }
} else {
    TelecommuterName.value = "";
    TelecommuterSignDate.value = "";
    TelecommuterSignature.value = "";
}
        }
	}
}
/**
 * @function telecommuting_forms_telecommuting_agreement.generated_TelecommuterName_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
telecommuting_forms_telecommuting_agreement.generated_TelecommuterName_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.enabled = false;
        }
	}
}
/**
 * @function telecommuting_forms_telecommuting_agreement.generated_TelecommuterSignature_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
telecommuting_forms_telecommuting_agreement.generated_TelecommuterSignature_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.enabled = false;
        }
	}
}
/**
 * @function telecommuting_forms_telecommuting_agreement.generated_TelecommuterSignDate_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
telecommuting_forms_telecommuting_agreement.generated_TelecommuterSignDate_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.enabled = false;
        }
	}
}
/**
 * @function telecommuting_forms_telecommuting_agreement.generated_supportDoc1_valueCommit0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
telecommuting_forms_telecommuting_agreement.generated_supportDoc1_valueCommit0 = function (scope) {
    with(this) {
        with(scope) {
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
/**
 * @function telecommuting_forms_telecommuting_agreement.generated_supportDoc2_valueCommit0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
telecommuting_forms_telecommuting_agreement.generated_supportDoc2_valueCommit0 = function (scope) {
    with(this) {
        with(scope) {
            var filePath = supportDoc2.fileAttachment.value;
//alert("filePath: " + filePath);
var flag = 0;
if(flag === 0){
if(checkSupDocMimeType(filePath) === true){
  showErrorModal("Älert!","Only PDF, JPEG, PNG, JPG, TIF, TIFF files are allowed");
  supportDoc2.fileAttachment.value = null; 
  flag = 1;
}else{
  flag = 0;
}
}
if(flag === 0){
var fname = replaceSplCharInFileName(filePath);
if(fname !== false){
  supportDoc2.fileAttachment.value = fname;
}
}
        }
	}
}
/**
 * @function telecommuting_forms_telecommuting_agreement.generated_EmplCB_valueCommit0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
telecommuting_forms_telecommuting_agreement.generated_EmplCB_valueCommit0 = function (scope) {
    with(this) {
        with(scope) {
            if (this.value == 1) {
    if (StageIndicator.value === null || StageIndicator.value == "ToRequestor") {
        if (EmpSignDate.value === null) {
            

            EmpSignDate.enabled = false;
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
                    //var title = myresopnse[0].DESCR;
                    var title = "";
                  if(EmployeeTitle.value !== null){
                    title = EmployeeTitle.value;
                  }
                    EmpPrintName.value = userValue+" - "+title;
                  	EmpSignature.value = userValue;
                  	EmpSignDate.value = myresopnse[0].SERVER_DATE;
                },
                error: function(error) {
                    alert("error block=" + error);
                }
            });          

        } 
    }
} else {
    EmpSignature.value = "";
    EmpSignDate.value = "";
    EmpPrintName.value = "";
}
        }
	}
}
/**
 * @function telecommuting_forms_telecommuting_agreement.generated_EmpSignature_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
telecommuting_forms_telecommuting_agreement.generated_EmpSignature_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.enabled = false;
        }
	}
}
/**
 * @function telecommuting_forms_telecommuting_agreement.generated_EmpSignDate_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
telecommuting_forms_telecommuting_agreement.generated_EmpSignDate_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.enabled = false;
        }
	}
}
/**
 * @function telecommuting_forms_telecommuting_agreement.generated_AdminCB_valueCommit0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
telecommuting_forms_telecommuting_agreement.generated_AdminCB_valueCommit0 = function (scope) {
    with(this) {
        with(scope) {
            if (this.value == 1) {
    if (StageIndicator.value == "ToAdmin") {
        if (AdminSignDate.value === null) {
            

            AdminSignDate.enabled = false;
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
                  if(myresopnse.length == 1){
                  var userValue = myresopnse[0].EMP_NAME;
                  var title = myresopnse[0].DESCR;
                  AdminPrintName.value = userValue+" - "+title;                   
                  AdministratorSignature.value = userValue;
                  AdminSignDate.value = myresopnse[0].SERVER_DATE;
                    AdminDivisionName.value = myresopnse[0].DIVISION_NAME;
                  }else if(myresopnse.length > 1){
                     debugger;
                    
                                for (var k = 0; k < myresopnse.length; k++) {                                    
                                    if (myresopnse[k].UNION_CD == "M80" || myresopnse[k].UNION_CD == "M98") {
                                        var userValue = myresopnse[k].EMP_NAME;
                                        var title = myresopnse[k].DESCR;
                                        AdminPrintName.value = userValue+" - "+title;                   
                                        AdministratorSignature.value = userValue;
                                       if(myresopnse[k].EMP_USERID == "migrace"){
                                         //AdminSignDate.value = myresopnse[k-1].SERVER_DATE; commented on 09112023
                                          AdminSignDate.value = myresopnse[k].SERVER_DATE;
                                       }else{
                                        AdminSignDate.value = myresopnse[k].SERVER_DATE;
                                       }
                                      
                                        AdminDivisionName.value = myresopnse[k].DIVISION_NAME;
                                      break;
                                    }
                                }
                }
                },
                error: function(error) {
                    alert("error block=" + error);
                }
            });          

        } 
    }
} else {
    AdministratorSignature.value = "";
    AdminSignDate.value = "";
    AdminPrintName.value = "";
  AdminDivisionName.value = "";
}
        }
	}
}
/**
 * @function telecommuting_forms_telecommuting_agreement.generated_AdminDivisionName_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
telecommuting_forms_telecommuting_agreement.generated_AdminDivisionName_init0 = function (scope) {
    with(this) {
        with(scope) {
            if(StageIndicator.value == "ToAdmin"){
  this.mandatory = true;
}else{
  this.mandatory = false;
}
        }
	}
}
/**
 * @function telecommuting_forms_telecommuting_agreement.generated_AdministratorSignature_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
telecommuting_forms_telecommuting_agreement.generated_AdministratorSignature_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.enabled = false;
        }
	}
}
/**
 * @function telecommuting_forms_telecommuting_agreement.generated_AdminSignDate_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
telecommuting_forms_telecommuting_agreement.generated_AdminSignDate_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.enabled = false;
        }
	}
}
/**
 * @function telecommuting_forms_telecommuting_agreement.generated_AdminDecision_valueCommit0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
telecommuting_forms_telecommuting_agreement.generated_AdminDecision_valueCommit0 = function (scope) {
    with(this) {
        with(scope) {
            if(StageIndicator.value == "ToAdmin"){
  if(this.value == 2){
  AdminJustification.mandatory = true;
  AdminJustification.visible = true;
  }if(this.value == 1){
    AdminJustification.mandatory = false;
    AdminJustification.visible = false;
    AdminJustification.value = "";
  }
}
        }
	}
}
/**
 * @function telecommuting_forms_telecommuting_agreement.generated_AdminJustification_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
telecommuting_forms_telecommuting_agreement.generated_AdminJustification_init0 = function (scope) {
    with(this) {
        with(scope) {
            if(StageIndicator.value === "ToAdmin"){
  if(AdminDecision.value == 1 || AdminDecision.value === null){
    this.visible = false;
  }else{
    this.visible = true;
  }
}else{
  if(AdminDecision.value == 1 || AdminDecision.value === null){
    this.visible = false;
  }else{
    this.visible = true;
  }
}
        }
	}
}
/**
 * @function telecommuting_forms_telecommuting_agreement.generated_HRSCB_valueCommit0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
telecommuting_forms_telecommuting_agreement.generated_HRSCB_valueCommit0 = function (scope) {
    with(this) {
        with(scope) {
            if (this.value == 1) {
    if (StageIndicator.value == "ToHR") {
        if (HRDISignDate.value === null) {
            

            HRDISignDate.enabled = false;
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
                    HRDIPrintName.value = userValue;
                  HRDISignature.value = userValue;
                  HRDISignDate.value = myresopnse[0].SERVER_DATE;
                },
                error: function(error) {
                    alert("error block=" + error);
                }
            });          

        } 
    }
} else {
    HRDIPrintName.value = "";
    HRDISignDate.value = "";
    HRDISignature.value = "";
}
        }
	}
}
/**
 * @function telecommuting_forms_telecommuting_agreement.generated_AVPCB_valueCommit0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
telecommuting_forms_telecommuting_agreement.generated_AVPCB_valueCommit0 = function (scope) {
    with(this) {
        with(scope) {
            if (this.value == 1) {
    if (StageIndicator.value == "ToAVP") {
        if (AVPSignDate.value === null) {
            

            AVPSignDate.enabled = false;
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
                    AVPSignature.value = userValue;
                  AVPPrintName.value = userValue;
                  AVPSignDate.value = myresopnse[0].SERVER_DATE;
                },
                error: function(error) {
                    alert("error block=" + error);
                }
            });          

        } 
    }
} else {
    AVPSignature.value = "";
    AVPSignDate.value = "";
    AVPPrintName.value = "";
}
        }
	}
}
/**
 * @function telecommuting_forms_telecommuting_agreement.generated_AVPDecision_valueCommit0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
telecommuting_forms_telecommuting_agreement.generated_AVPDecision_valueCommit0 = function (scope) {
    with(this) {
        with(scope) {
            if(StageIndicator.value == "ToAVP"){
  if(this.value == 2){
       AVPJustification.visible = true;
  AVPJustification.mandatory = true;
  }if(this.value == 1){
    AVPJustification.mandatory = false;
    AVPJustification.visible = false;
    AVPJustification.value = "";
  }
}
        }
	}
}
/**
 * @function telecommuting_forms_telecommuting_agreement.generated_AVPJustification_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
telecommuting_forms_telecommuting_agreement.generated_AVPJustification_init0 = function (scope) {
    with(this) {
        with(scope) {
            if(StageIndicator.value === "ToAdmin"){
  if(AVPDecision.value == 1 || AVPDecision.value === null){
    this.visible = false;
  }else{
    this.visible = true;
  }
}else{
  if(AVPDecision.value == 1 || AVPDecision.value === null){
    this.visible = false;
  }else{
    this.visible = true;
  }
}
        }
	}
}
/**
 * @function telecommuting_forms_telecommuting_agreement.generated_generateDOR_click0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
telecommuting_forms_telecommuting_agreement.generated_generateDOR_click0 = function (scope) {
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
            jsonData.append('formPath', '/content/forms/af/telecommuting-forms/telecommuting-agreement');
            //jsonData.append('fileName', FirstName.value + "_" + LastName.value + "(" + EmplId.value + ")" + "_" + Date.now());
            jsonData.append('fileName', EmplName.value + "(" + EmplId.value + ")" + "_" + Date.now());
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
 * @function telecommuting_forms_telecommuting_agreement.generated_saveguidedraft1629881233615_click0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
telecommuting_forms_telecommuting_agreement.generated_saveguidedraft1629881233615_click0 = function (scope) {
    with(this) {
        with(scope) {
            if(EmplId.value !== null){
 aftiaDescCWID.value = EmplName.value + " "+ EmplId.value ;
}
handleDraftSave(this);


        }
	}
}
/**
 * @function telecommuting_forms_telecommuting_agreement.generated_submit1600234699256_click0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
telecommuting_forms_telecommuting_agreement.generated_submit1600234699256_click0 = function (scope) {
    with(this) {
        with(scope) {
            if(EmplId.value !== null){
 aftiaDescCWID.value = EmplName.value + " "+ EmplId.value ;
}
/*EmplEmail.value = "telecommuteagreement@fullerton.edu";
AdminEmail.value = "telecommuteagreement@fullerton.edu";*/

EmailSubject.value = "Telecommuting Agreement - " + EmplName.value;
var flag = 0;
if(flag === 0 ){
guideBridge.submit();
}

        }
	}
}
