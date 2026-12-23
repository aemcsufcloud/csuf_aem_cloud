/**
 * @function hr_covid_19_self_certification_hr_covid_19_self_certification.generated_guideRootPanel_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
hr_covid_19_self_certification_hr_covid_19_self_certification.generated_guideRootPanel_init0 = function (scope) {
    with(this) {
        with(scope) {
            
if(StageIndicator.value === null){
$.ajax({
          type: 'GET',
          url:"/bin/getLoggedUserDetails",
          //data: {action: "EMP_DETAILS"},
          dataType: 'json',
          success: function(myresopnse) {
            var userValue = myresopnse[0].EMP_NAME;
            RequestorName.value = userValue;
            
            RequestorUserID.value = myresopnse[0].EMPUSERID;
            RequestorEmail.value = myresopnse[0].EMAILID;
            //InitiatorUserName.value = userValue;
            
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
 * @function hr_covid_19_self_certification_hr_covid_19_self_certification.generated_guideRootPanel_init1
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
hr_covid_19_self_certification_hr_covid_19_self_certification.generated_guideRootPanel_init1 = function (scope) {
    with(this) {
        with(scope) {
            //New code
debugger;
if (StageIndicator.value === null) {
    $.ajax({

        type: 'GET',

        url: "/bin/getLoggedUserId",
        dataType: 'json',
        success: function(myresponse) {
            var userValue = myresponse.userId;
            logUser.value = userValue;
            workflow_initiator.value = userValue;

            //if (CWID.value !== null) {

            var gifModal = document.getElementById('gifModal');
            gifModal.style.display = "block";

            $.ajax({
                /*type: 'GET',
                url: "/bin/getHRCovidVaccinationFormData",
                data: {
                    userId: userValue,
                    action: "HR_EMP_DATA"
                },*/
                url: window.location.origin + "/bin/fullertonProxy",
                type: 'GET',
                data: {
                    path: "getHRCovidVaccinationFormData",
                    userId: userValue,
                    action: "HR_EMP_DATA"
                },
                dataType: 'json',
                success: function(myresponse) {

                    var modal = document.getElementById('myModal');
                    var span = document.getElementsByClassName("close")[0];

                    if (myresponse.length !== 0) {
                      if(myresponse[0].MANAGER !== undefined){
                       var name = (myresponse[0].EMAIL).toLowerCase();
                              if(name.lastIndexOf("exchange.")!= -1){
                              name = name.replace("exchange.","");
                              }
                        CWID.value = myresponse[0].EMPLID;
                        CampusEmail.value = name;
                        FirstName.value = myresponse[0].FIRST_NAME;
                        LastName.value = myresponse[0].LAST_NAME;
                        DepartmentID.value = myresponse[0].DEPTID;
                        DepartmentName.value = myresponse[0].DEPTNAME;
                        Division.value = myresponse[0].FUL_DIVISION_NAME;
                        Title.value = myresponse[0].DESCR;                        
                        var myArr = (myresponse[0].MANAGER).split("|");
                        ManagerUserID.value = myArr[1];
                        ManagerName.value = myArr[0];
                        AppropriateAdministrator.value = myArr[0];
                        RequestorUserID.value = userValue;
                        RequestorName.value = FirstName.value + " " + LastName.value;
                        EmployeeUserID.value = myresponse[0].USERID;
                        EmployeeName.value = FirstName.value + " " + LastName.value;
                        var empType = myresponse[0].EMP_TYPE.toLowerCase();
                        if (empType == "permanent") {
                            EmploymentType.value = "1";
                        } if (empType == "temp") {
                            EmploymentType.value = "2";
                        }


                        var empPosition = myresponse[0].POSITION.toLowerCase();
                        if (empPosition == "faculty") {
                            EmploymentCatagory.value = "1";
                        } else if (empPosition == "staff") {
                            EmploymentCatagory.value = "2";
                        } else if (empPosition == "management") {
                            EmploymentCatagory.value = "3";
                        } 
                        
                        EmployeeEmail.value = myresponse[0].EMAIL;
                        RequestorEmail.value = myresponse[0].EMAIL;
                        ManagerEmail.value = myresponse[0].MANAGER_EMAIL_ID;
                      }else{
                       
                        CWID.value = myresponse[0].CWID;
                        CampusEmail.value = myresponse[0].EMAIL;
                        FirstName.value = myresponse[0].FIRST_NAME;
                        LastName.value = myresponse[0].LAST_NAME;
                        DepartmentID.value = myresponse[0].DEPT_ID;
                        DepartmentName.value = myresponse[0].DEPT_NAME;
                        Division.value = myresponse[0].DIVISION;
                        Title.value = myresponse[0].TITLE;                        
                        
                        AppropriateAdministrator.value = myresponse[0].ADMINISTRATOR;
                        RequestorUserID.value = userValue;
                        RequestorName.value = FirstName.value + " " + LastName.value;
                        EmployeeUserID.value = userValue;
                        EmployeeName.value = FirstName.value + " " + LastName.value;
                        


                        var empPosition = myresponse[0].POSITION.toLowerCase();
                        if (empPosition == "faculty") {
                            EmploymentCatagory.value = "1";
                        } else if (empPosition == "staff") {
                            EmploymentCatagory.value = "2";
                        } else if (empPosition == "management") {
                            EmploymentCatagory.value = "3";
                        } 
                        
                        EmployeeEmail.value = myresponse[0].EMAIL;
                        RequestorName.value = FirstName.value + " " + LastName.value;            
           				RequestorEmail.value = myresponse[0].EMAIL;
                      }
                        gifModal.style.display = "none";
                        modal.style.display = "none";

                    }  else {
                        gifModal.style.display = "none";
                        showErrorModal("Alert!", "No matching records found");
                        CampusEmail.value = "";
                        FirstName.value = "";
                        LastName.value = "";
                        DepartmentID.value = "";
                        DepartmentName.value = "";
                        Division.value = "";
                        // DivisionID.value = "";
                        Title.value = "";
                      //  CampusExtension.value = "";
                        AppropriateAdministrator.value = "";
                        ManagerUserID.value = "";
                        ManagerName.value = "";
                        EmployeeUserID.value = "";
                       // AppointmentEndDate.value = "";
                        EmploymentCatagory.value = "";
                        EmployeeEmail.value = "";
                        ManagerEmail.value = "";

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
 * @function hr_covid_19_self_certification_hr_covid_19_self_certification.generated_CWID_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
hr_covid_19_self_certification_hr_covid_19_self_certification.generated_CWID_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.enabled=false;
        }
	}
}
/**
 * @function hr_covid_19_self_certification_hr_covid_19_self_certification.generated_CampusEmail_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
hr_covid_19_self_certification_hr_covid_19_self_certification.generated_CampusEmail_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.enabled=false;
        }
	}
}
/**
 * @function hr_covid_19_self_certification_hr_covid_19_self_certification.generated_FirstName_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
hr_covid_19_self_certification_hr_covid_19_self_certification.generated_FirstName_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.enabled=false;
        }
	}
}
/**
 * @function hr_covid_19_self_certification_hr_covid_19_self_certification.generated_LastName_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
hr_covid_19_self_certification_hr_covid_19_self_certification.generated_LastName_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.enabled=false;
        }
	}
}
/**
 * @function hr_covid_19_self_certification_hr_covid_19_self_certification.generated_DepartmentName_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
hr_covid_19_self_certification_hr_covid_19_self_certification.generated_DepartmentName_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.enabled=false;
        }
	}
}
/**
 * @function hr_covid_19_self_certification_hr_covid_19_self_certification.generated_DepartmentID_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
hr_covid_19_self_certification_hr_covid_19_self_certification.generated_DepartmentID_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.enabled=false;
        }
	}
}
/**
 * @function hr_covid_19_self_certification_hr_covid_19_self_certification.generated_Title_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
hr_covid_19_self_certification_hr_covid_19_self_certification.generated_Title_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.enabled=false;
        }
	}
}
/**
 * @function hr_covid_19_self_certification_hr_covid_19_self_certification.generated_Division_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
hr_covid_19_self_certification_hr_covid_19_self_certification.generated_Division_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.enabled=false;
        }
	}
}
/**
 * @function hr_covid_19_self_certification_hr_covid_19_self_certification.generated_AppropriateAdministrator_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
hr_covid_19_self_certification_hr_covid_19_self_certification.generated_AppropriateAdministrator_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.enabled=false;
        }
	}
}
/**
 * @function hr_covid_19_self_certification_hr_covid_19_self_certification.generated_EmploymentType_valueCommit0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
hr_covid_19_self_certification_hr_covid_19_self_certification.generated_EmploymentType_valueCommit0 = function (scope) {
    with(this) {
        with(scope) {
            if(StageIndicator.value === null){
  if(this.value == 2){
   // TempEndDate.enabled = true;
    TempEndDate.mandatory = true;
  }else{
    // TempEndDate.enabled = false;
     TempEndDate.value = "";
     TempEndDate.mandatory = false;
  }
}
        }
	}
}
/**
 * @function hr_covid_19_self_certification_hr_covid_19_self_certification.generated_EmploymentCatagory_valueCommit0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
hr_covid_19_self_certification_hr_covid_19_self_certification.generated_EmploymentCatagory_valueCommit0 = function (scope) {
    with(this) {
        with(scope) {
            if(StageIndicator.value === null){
  if(this.value == 5){
    OthersValue.enabled = true;
  }else{
    OthersValue.value = "";
    OthersValue.enabled = false;
  }
}
        }
	}
}
/**
 * @function hr_covid_19_self_certification_hr_covid_19_self_certification.generated_EmploymentCatagory_valueCommit1
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
hr_covid_19_self_certification_hr_covid_19_self_certification.generated_EmploymentCatagory_valueCommit1 = function (scope) {
    with(this) {
        with(scope) {
            this.enabled=true;
        }
	}
}
/**
 * @function hr_covid_19_self_certification_hr_covid_19_self_certification.generated_supportDoc1_valueCommit0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
hr_covid_19_self_certification_hr_covid_19_self_certification.generated_supportDoc1_valueCommit0 = function (scope) {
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
 * @function hr_covid_19_self_certification_hr_covid_19_self_certification.generated_supportDoc1_valueCommit1
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
hr_covid_19_self_certification_hr_covid_19_self_certification.generated_supportDoc1_valueCommit1 = function (scope) {
    with(this) {
        with(scope) {
            debugger;
if(StageIndicator.value === null){
  var filePath = supportDoc1.fileAttachment.value;
	var extension = filePath.substring(filePath.lastIndexOf(".")+1,filePath.length);

	extension = extension.toLowerCase();
	  
	
	var format = /[`~*+:’'?<>-|.,&{}#!@$%^=;\[\]\s()]/;

	if(format.test(supportDoc1.fileAttachment.value) === true){
		var doc2NewName = ((filePath.replace(/[.](?=.*[.])/g, "_")).replace(/\s+/g, '_')).replace(/`|’|~|\*|\+|\:|'|\?|<|>|\,|#|\(|\)|-|&|!|@|{|}|\$|%|\^|\;|\[|\]|=/g,'_');
		supportDoc1.fileAttachment.value = doc2NewName;

	}
  if(extension !== "pdf"){
	 
       supportDoc1.fileAttachment.value = null;
	   showErrorModal("Alert !","Please upload a supported file");

	}

	if(this.value !== null){
	  nonMedSupDocMessage.visible = false;	  
	}
}
        }
	}
}
/**
 * @function hr_covid_19_self_certification_hr_covid_19_self_certification.generated_InitiatorCB_valueCommit0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
hr_covid_19_self_certification_hr_covid_19_self_certification.generated_InitiatorCB_valueCommit0 = function (scope) {
    with(this) {
        with(scope) {
            if (StageIndicator.value === null) {
if (this.value == 1) {
var userValue;
        if (InitiatorSignatureDate.value === null) {
            

            InitiatorSignatureDate.enabled = false;
            $.ajax({

                type: 'GET',

                url:"/bin/getLoggedUserDetails",
				//data: {action: "EMP_DETAILS"},
                dataType: 'json',
                success: function(myresopnse) {
                    //var userValue = myresopnse[0].EMP_NAME;  
                
                 InitiatorSignature.value = FirstName.value + " "+LastName.value;
                 InitiatorSignatureDate.value = myresopnse.SERVER_DATE;
                  //Initiator1PrintName.value = userValue;
                },
                error: function(error) {
                    alert("error block=" + error);
                }
            });          

        } 
    }else {
    InitiatorSignature.value = "";
    InitiatorSignatureDate.value = "";
   // Initiator1PrintName.value = "";
}
} 
        }
	}
}
/**
 * @function hr_covid_19_self_certification_hr_covid_19_self_certification.generated_InitiatorSignature_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
hr_covid_19_self_certification_hr_covid_19_self_certification.generated_InitiatorSignature_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.enabled=false;
        }
	}
}
/**
 * @function hr_covid_19_self_certification_hr_covid_19_self_certification.generated_InitiatorSignatureDate_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
hr_covid_19_self_certification_hr_covid_19_self_certification.generated_InitiatorSignatureDate_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.enabled = false;
        }
	}
}
/**
 * @function hr_covid_19_self_certification_hr_covid_19_self_certification.generated_HiddenPanel_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
hr_covid_19_self_certification_hr_covid_19_self_certification.generated_HiddenPanel_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.visible = false;
        }
	}
}
/**
 * @function hr_covid_19_self_certification_hr_covid_19_self_certification.generated_workflow_initiator_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
hr_covid_19_self_certification_hr_covid_19_self_certification.generated_workflow_initiator_init0 = function (scope) {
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
 * @function hr_covid_19_self_certification_hr_covid_19_self_certification.generated_ExpiryFlag_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
hr_covid_19_self_certification_hr_covid_19_self_certification.generated_ExpiryFlag_init0 = function (scope) {
    with(this) {
        with(scope) {
            if(StageIndicator.value == "ToSecurityAdminFromTimer"){
 ExpiryMessage.visible = true;
}else{
   ExpiryMessage.visible = false;
}
        }
	}
}
/**
 * @function hr_covid_19_self_certification_hr_covid_19_self_certification.generated_generateDOR_click0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
hr_covid_19_self_certification_hr_covid_19_self_certification.generated_generateDOR_click0 = function (scope) {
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
            jsonData.append('formPath', '/content/forms/af/hr-covid-19-self-certification/hr-covid-19-self-certification');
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
 * @function hr_covid_19_self_certification_hr_covid_19_self_certification.generated_reset1600234675625_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
hr_covid_19_self_certification_hr_covid_19_self_certification.generated_reset1600234675625_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.visible=false;
        }
	}
}
/**
 * @function hr_covid_19_self_certification_hr_covid_19_self_certification.generated_saveguidedraft1629881233615_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
hr_covid_19_self_certification_hr_covid_19_self_certification.generated_saveguidedraft1629881233615_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.visible=false;
        }
	}
}
/**
 * @function hr_covid_19_self_certification_hr_covid_19_self_certification.generated_saveguidedraft1629881233615_click0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
hr_covid_19_self_certification_hr_covid_19_self_certification.generated_saveguidedraft1629881233615_click0 = function (scope) {
    with(this) {
        with(scope) {
            debugger;
if(CWID.value !== null){
 aftiaDescCWID.value = FirstName.value + " " + LastName.value + " "+CWID.value ;
}
handleDraftSave(this);


        }
	}
}
/**
 * @function hr_covid_19_self_certification_hr_covid_19_self_certification.generated_submit1600234699256_click0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
hr_covid_19_self_certification_hr_covid_19_self_certification.generated_submit1600234699256_click0 = function (scope) {
    with(this) {
        with(scope) {
            if(CWID.value !== null){
 aftiaDescCWID.value = FirstName.value + " " + LastName.value + " "+CWID.value ;
}
EmailSubject.value = "COVID-19 Vaccination/Exemption and Self Certification - "+FirstName.value+" "+LastName.value;

/*EmployeeEmail.value = "yjayaram@fullerton.edu";
ManagerEmail.value = "yjayaram@fullerton.edu";
RequestorEmail.value = "yjayaram@fullerton.edu";*/



var flag = 0;
if(flag === 0 ){
guideBridge.submit();
}

        }
	}
}
