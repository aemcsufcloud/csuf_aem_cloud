/**
 * @function dock_notice_dock_notice.generated_guideRootPanel_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
dock_notice_dock_notice.generated_guideRootPanel_init0 = function (scope) {
    with(this) {
        with(scope) {
            if(StageIndicator.value === null && formSavedStatus.value !== "1"){
var gifModal = document.getElementById('gifModal');
gifModal.style.display = "block";


$.ajax({
type: 'GET',
url:"/bin/getLoggedUserId",
dataType: 'json',
success: function(myresponse){
   
if(myresponse.Status == "Success"){
var userValue=myresponse.userId;
//alert("userValue="+userValue);
logUser.value = userValue;
  //userValue ='nvadlakunta';
    $.ajax({
        /*type: 'GET',
        url: "/bin/getDockNoticeUserServlet",
        data: {
            
            userID: userValue
        },*/
        url: window.location.origin + "/bin/fullertonProxy",
        type: 'GET',
        data: {
            path: "getDockNoticeUserServlet",
            userID: userValue
        },
        dataType: 'json',
        success: function(myresopnse) {
         
            var modal = document.getElementById('myModal');
            var span = document.getElementsByClassName("close")[0];
            
            if (myresopnse.length === 1) {
               
                PositionNumber.value = myresopnse[0].SCO_POSITION_NUM;
             	SSN.value =myresopnse[0].NATIONAL_ID;              	
                
                var numbers = SSN.value;
                SSN.value = "XXX-XX-"+numbers.substr(5, 4);
                maskSSN.value = numbers.substr(0, 3)+"-"+numbers.substr(3, 2)+"-"+numbers.substr(5, 4);    
                /*var str = myresopnse[0].NATIONAL_ID;
              	//SSN.value =  str.substring(0, 3)+"-"+str.substring(3, 2)+"-"+str.substring(5, 4);
             	//alert(SSN.value);
              	//SSNHidden.value = SSN.value;
              	SSN.value = 'XXX-' + 'XX-' + str.substr(5, 4);
              	//maskSSN.value = SSN.value;
              	maskSSN.value = str.substring(0, 3)+"-"+str.substring(3, 2)+"-"+str.substring(5, 4);*/
                
              /*var substr = str.substring(str.length-4, str.length);
                var ssn1 = "XXX-XX-";
                var resultVal = ssn1.concat(substr);
                SSN.value = resultVal;*/
             	//maskSSN.value = str.substr(0,3)+"-"+str.substr(3,2)+"-"+str.substr(5,4);
             	//maskSSN.value = str.substring(0,3)+"-"+str.substring(3,2)+"-"+str.substring(5,4);
               
                //maskSSN.value = str.substr(0,3)+"-"+str.substr(3,2)+"-"+str.substr(5,4);
                
                DeptName.value = myresopnse[0].DEPTNAME;
                EmplRCD.value = myresopnse[0].EMPL_RCD;
                MiddleName.value = myresopnse[0].MIDDLE_NAME;
              	DeptID.value= myresopnse[0].DEPTID;
              	Cbid.value = myresopnse[0].UNION_CD;
              	//alert(Cbid.value);
                LastName.value = myresopnse[0].LAST_NAME;
                FirstName.value = myresopnse[0].FIRST_NAME;
                EmplID.value = myresopnse[0].EMPLID;
              	EmpEmailID.value = myresopnse[0].EMP_EMAIL_ID;
                Unit.value =myresopnse[0].CSU_UNIT;
              	Division.value=myresopnse[0].FUL_DIVISION;
                HiddenCWIDFlag.value = EmplID.value;
              //Start
             /* var cbidVal = Cbid.value;
                    var deptIdVal = DeptID.value;
                    var empIdVal = EmplID.value;
               
                    $.ajax({

                        type: 'GET',

                        url: "/bin/getManagerDetails",
                        data: {
                            deptid: deptIdVal,
                            cwid: empIdVal,
                            union_cd: cbidVal

                        },
                        dataType: 'json',
                        success: function(managerDetails) {
                            ManagerUserID.value = managerDetails[0].MANAGER_EMP_USERID; //MANAGER_EMP_USERID                          
                            ManagerEmailID.value = managerDetails[0].MANAGER_EMAIL_ID;                          	
                          	managerName.value = managerDetails[0].MANAGER_NAME;                          	
                            ManagerEmailID.value = "pushpa.kawadi@thoughtfocus.com";

                        },
                        error: function(error) {
                            alert("error block=" + error);
                        }
                    });  */
              //End
              
              
                gifModal.style.display = "none";
                modal.style.display = "none";
               
            } else if (myresopnse.length > 1) {
                
                gifModal.style.display = "none";
                modal.style.display = "block";
                //populate Hidden Fields
                
                var col = [];
                col.push("EMPLID");
                col.push("FIRST_NAME");
                col.push("LAST_NAME");
                //col.push("MIDDLE_NAME");
              	col.push("EMPL_RCD");
                col.push("DEPTID");
                col.push("DEPTNAME");
                
                var table = document.createElement("table");
                table.id = "tb";
                var tr = table.insertRow(-1);
                var headings = ["", "Empl_ID","First_Name", "Last_Name","EMPL_RCD", "Department ID", "Department Name"];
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
                        
                        deptHidden.value = event.currentTarget.parentNode.parentElement.childNodes[4].innerText;
                        DeptNameHidden.value = event.currentTarget.parentNode.parentElement.childNodes[5].innerText;
                        EmpIdHidden.value = event.currentTarget.parentNode.parentElement.childNodes[1].innerText;
                       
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
              for(n=0;n<rButtons.length;n++){
                if(rButtons[n].checked === false){
                  rButtonStatus = false;
                }else{
                  
                PosNumHidden.value = myresopnse[n].SCO_POSITION_NUM;
                SSN.value =myresopnse[0].NATIONAL_ID;
                var numbers = SSN.value;
                SSN.value = "XXX-XX-"+numbers.substr(5, 4);
                maskSSN.value = numbers.substr(0, 3)+"-"+numbers.substr(3, 2)+"-"+numbers.substr(5, 4);   
                /*var str = myresopnse[0].NATIONAL_ID;
                SSN.value = 'XXX-' + 'XX-' + str.substr(5, 4);  
                //maskSSN.value = str.substr(0,3)+"-"+str.substr(3,2)+"-"+str.substr(5,4);  
               	//console.log("Second from User Lookup= "+ maskSSN.value); 
               	 maskSSN.value = str.substring(0,3)+"-"+str.substring(3,2)+"-"+str.substring(5,4);  */          	
                DeptNameHidden.value = myresopnse[n].DEPTNAME;
                MiddleNameHidden.value = myresopnse[n].MIDDLE_NAME;
                lnameHidden.value = myresopnse[n].LAST_NAME;
                fnameHidden.value = myresopnse[n].FIRST_NAME;
                //EmpIdHidden.value = myresopnse[n].EMPLID;
                EmplRCDHidden.value =  myresopnse[n].EMPL_RCD;
                deptHidden.value= myresopnse[n].DEPTID;      
                EmpIdHidden.value = myresopnse[n].EMPLID; 
                EmpEmailID.value = myresopnse[n].EMP_EMAIL_ID;
                Cbid.value = myresopnse[n].UNION_CD;
                SSNHidden.value  = myresopnse[n].NATIONAL_ID;
                 Unit.value =myresopnse[n].CSU_UNIT;
                Division.value=myresopnse[n].FUL_DIVISION;
                HiddenCWIDFlag.value = EmpIdHidden.value;
                rButtonStatus = true;
                break;
                }
              }
              if(rButtonStatus === false){
                alert("Please select the department");
                modal.style.display = "block";
              }else {
                
               PositionNumber.value = PosNumHidden.value;
               // SSN.value = SSNHidden.value;
               
                /*var str1 = SSN.value;
                var substr = str1.substring(str1.length-4, str1.length);
                var ssn1 = "XXX-XX-";
                var resultVal = ssn1.concat(substr);
                //maskSSN.value = str.substring(0,3)+"-"+str.substring(3,2)+"-"+str.substring(5,4);
                maskSSN.value = str1.substring(0,3)+"-"+str1.substring(3,2)+"-"+str1.substring(5,4);  
                SSN.value = resultVal;*/
                
                
                /*var str1 = SSN.value;
                var substr = str1.substring(str1.length-4, str1.length);
                var ssn1 = "XXX-XX-";
                var resultVal = ssn1.concat(substr);
                SSN.value = resultVal;*/
                SSN.value =myresopnse[0].NATIONAL_ID;
                var ssnNumber = SSN.value;
                SSN.value = "XXX-XX-"+ssnNumber.substr(5, 4);
                maskSSN.value = ssnNumber.substr(0, 3)+"-"+ssnNumber.substr(3, 2)+"-"+ssnNumber.substr(5, 4); 
                /*var strVal = myresopnse[0].NATIONAL_ID;
                SSN.value = 'XXX-' + 'XX-' + strVal.substr(5, 4);
             	//maskSSN.value = str.substr(0,3)+"-"+str.substr(3,2)+"-"+str.substr(5,4);
             	maskSSN.value = str1.substring(0,3)+"-"+str1.substring(3,2)+"-"+str1.substring(5,4);
              */
                DeptName.value = DeptNameHidden.value;
                EmplRCD.value = EmplRCDHidden.value;
                MiddleName.value = MiddleNameHidden.value;
                DeptID.value = deptHidden.value;
                LastName.value = lnameHidden.value;
                FirstName.value = fnameHidden.value;
                EmplID.value = EmpIdHidden.value;
                HiddenCWIDFlag.value = EmpIdHidden.value;  
                
                /*var cbidVal = Cbid.value;
                    var deptIdVal = DeptID.value;
                    var empIdVal = EmplID.value;
               
                    $.ajax({

                        type: 'GET',

                        url: "/bin/getManagerDetails",
                        data: {
                            deptid: deptIdVal,
                            cwid: empIdVal,
                            union_cd: cbidVal

                        },
                        dataType: 'json',
                        success: function(managerDetails) {
                            ManagerUserID.value = managerDetails[0].MANAGER_EMP_USERID; //MANAGER_EMP_USERID                          
                            ManagerEmailID.value = managerDetails[0].MANAGER_EMAIL_ID;                          	
                          	managerName.value = managerDetails[0].MANAGER_NAME;                          	
                            ManagerEmailID.value = "pushpa.kawadi@thoughtfocus.com";

                        },
                        error: function(error) {
                            alert("error block=" + error);
                        }
                    }); */
                // gifModal.style.display = "none";
                modal.style.display = "none";

                    }
                };
                
                footerModal.appendChild(okButton);
               
            } else {
                //alert("Invalid Employee ID");
              
              showErrorModal("Alert !","No matching records found");
                        PositionNumber.value = null;
                        SSN.value = null;
                        DeptName.value = null;
                        DeptID.value = null;
                        EmplRCD.value = null;
                        MiddleName.value = null;
                        FirstName.value = null;
                        LastName.value = null;
                        EmplID.value = null;
                       
                     
              PosNumHidden.value = null;
              SSNHidden.value = null;
              deptHidden.value = null;
              DeptNameHidden.value = null;
              EmpIdHidden.value = null;
              MiddleNameHidden.value = null;
              fnameHidden.value = null;
               lnameHidden.value = null;
              EmpIdHidden.value= null;
                gifModal.style.display = "none";
            }
           
             span.onclick = function() {
            
              var n;
              var rButtonStatus;
             
              var rButtons = document.getElementsByClassName("rb");
              for(n=0;n<rButtons.length;n++){
                if(rButtons[n].checked === false){
                  rButtonStatus = false;
                }else{
                  rButtonStatus = true;
                  break;
                }
              }
              if(rButtonStatus === false){
                alert("Please select the department");
                modal.style.display = "block";
              }else{
                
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
error: function(error){
alert("error block="+error);
  loadingText.visible = false; 
}
});
  
}

        }
	}
}
/**
 * @function dock_notice_dock_notice.generated_guideRootPanel_init1
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
dock_notice_dock_notice.generated_guideRootPanel_init1 = function (scope) {
    with(this) {
        with(scope) {
            if(StageIndicator.value === null){
  
//signatureReview.visible =true;
  //HRSection.visible = true;
  SupPanel.visible = false;
  PayrollPanel.visible = false;
}

if(StageIndicator.value === "ToSupervisor"){
  
  basicInformation.enabled = false;
  
  var rowCount = AbsentDetails.instanceManager.instanceCount;
  AbsentDetails.enabled = false;
  for (i = 0; i < rowCount; i++) {
    AbsentDetails.instanceManager.instances[i].DateAbsent.enabled = false;
     AbsentDetails.instanceManager.instances[i].HourAbsent.enabled = false;
  }
  /*AbsentDetails.enabled =false;
  AbsentDetails.DateAbsent.enabled =false;
  AbsentDetails.HourAbsent.enabled =false;*/
  SupPanel.visible = true;
  SupPanel.enabled =  true;
  PayrollPanel.visible = false;
  
}
if(StageIndicator.value === "ToPayroll"){
  basicInformation.enabled = false;
  SSN.value = maskSSN.value;
  DateAbsent.enabled = false;  
  HourAbsent.enabled = false;
  SupPanel.visible = true;
  SupPanel.enabled = false;
  PayrollPanel.visible = true;
  PayrollPanel.enabled = true;
}

        }
	}
}
/**
 * @function dock_notice_dock_notice.generated_guideRootPanel_init2
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
dock_notice_dock_notice.generated_guideRootPanel_init2 = function (scope) {
    with(this) {
        with(scope) {
            if (StageIndicator.value === null && formSavedStatus.value !== "1") {
    var gifModal = document.getElementById('gifModal');
    gifModal.style.display = "block";


    $.ajax({
        type: 'GET',
        url: "/bin/getLoggedUserId",
        dataType: 'json',
        success: function(myresponse) {

            if (myresponse.Status == "Success") {
                var userValue = myresponse.userId;
                //alert("userValue="+userValue);
                logUser.value = userValue;
                //userValue ='nvadlakunta';
                $.ajax({
                    type: 'GET',
                    url: "/bin/chrsIDUpdateServlet",
                    data: {
                        action: "DOCK_NOTICE_USER",
                        userId: userValue
                    },
                    dataType: 'json',
                    success: function(myresopnse) {

                        var modal = document.getElementById('myModal');
                        var span = document.getElementsByClassName("close")[0];

                        if (myresopnse.length === 1) {

                            PositionNumber.value = myresopnse[0].SCO_POSITION_NUM;
                            SSN.value = myresopnse[0].NATIONAL_ID;

                            var numbers = SSN.value;
                            SSN.value = "XXX-XX-" + numbers.substr(5, 4);
                            maskSSN.value = numbers.substr(0, 3) + "-" + numbers.substr(3, 2) + "-" + numbers.substr(5, 4);
                            /*var str = myresopnse[0].NATIONAL_ID;
              	//SSN.value =  str.substring(0, 3)+"-"+str.substring(3, 2)+"-"+str.substring(5, 4);
             	//alert(SSN.value);
              	//SSNHidden.value = SSN.value;
              	SSN.value = 'XXX-' + 'XX-' + str.substr(5, 4);
              	//maskSSN.value = SSN.value;
              	maskSSN.value = str.substring(0, 3)+"-"+str.substring(3, 2)+"-"+str.substring(5, 4);*/

                            /*var substr = str.substring(str.length-4, str.length);
                              var ssn1 = "XXX-XX-";
                              var resultVal = ssn1.concat(substr);
                              SSN.value = resultVal;*/
                            //maskSSN.value = str.substr(0,3)+"-"+str.substr(3,2)+"-"+str.substr(5,4);
                            //maskSSN.value = str.substring(0,3)+"-"+str.substring(3,2)+"-"+str.substring(5,4);

                            //maskSSN.value = str.substr(0,3)+"-"+str.substr(3,2)+"-"+str.substr(5,4);

                            DeptName.value = myresopnse[0].DEPTNAME;
                            EmplRCD.value = myresopnse[0].EMPL_RCD;
                            MiddleName.value = myresopnse[0].MIDDLE_NAME;
                            DeptID.value = myresopnse[0].DEPTID;
                            Cbid.value = myresopnse[0].UNION_CD;
                            //alert(Cbid.value);
                            LastName.value = myresopnse[0].LAST_NAME;
                            FirstName.value = myresopnse[0].FIRST_NAME;
                            EmplID.value = myresopnse[0].EMPLID;
                            CHRSID.value = myresopnse[0].CSU_CHRS_ID;
                            EmpEmailID.value = myresopnse[0].EMP_EMAIL_ID;
                            Unit.value = myresopnse[0].CSU_UNIT;
                            Division.value = myresopnse[0].FUL_DIVISION;
                            HiddenCWIDFlag.value = EmplID.value;
                            HiddenCHRSIDFlag.value = CHRSID.value;
                            //Start
                            /* var cbidVal = Cbid.value;
                                   var deptIdVal = DeptID.value;
                                   var empIdVal = EmplID.value;
                              
                                   $.ajax({

                                       type: 'GET',

                                       url: "/bin/getManagerDetails",
                                       data: {
                                           deptid: deptIdVal,
                                           cwid: empIdVal,
                                           union_cd: cbidVal

                                       },
                                       dataType: 'json',
                                       success: function(managerDetails) {
                                           ManagerUserID.value = managerDetails[0].MANAGER_EMP_USERID; //MANAGER_EMP_USERID                          
                                           ManagerEmailID.value = managerDetails[0].MANAGER_EMAIL_ID;                          	
                                         	managerName.value = managerDetails[0].MANAGER_NAME;                          	
                                           ManagerEmailID.value = "pushpa.kawadi@thoughtfocus.com";

                                       },
                                       error: function(error) {
                                           alert("error block=" + error);
                                       }
                                   });  */
                            //End


                            gifModal.style.display = "none";
                            modal.style.display = "none";

                        } else if (myresopnse.length > 1) {

                            gifModal.style.display = "none";
                            modal.style.display = "block";
                            //populate Hidden Fields

                            var col = [];
                            col.push("EMPLID");
                            col.push("CSU_CHRS_ID");
                            col.push("FIRST_NAME");
                            col.push("LAST_NAME");
                            //col.push("MIDDLE_NAME");
                            col.push("EMPL_RCD");
                            col.push("DEPTID");
                            col.push("DEPTNAME");

                            var table = document.createElement("table");
                            table.id = "tb";
                            var tr = table.insertRow(-1);
                            var headings = ["", "CWID", "Empl_ID", "First_Name", "Last_Name", "EMPL_RCD", "Department ID", "Department Name"];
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

                                    deptHidden.value = event.currentTarget.parentNode.parentElement.childNodes[4].innerText;
                                    DeptNameHidden.value = event.currentTarget.parentNode.parentElement.childNodes[5].innerText;
                                    EmpIdHidden.value = event.currentTarget.parentNode.parentElement.childNodes[1].innerText;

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

                                        PosNumHidden.value = myresopnse[n].SCO_POSITION_NUM;
                                        SSN.value = myresopnse[0].NATIONAL_ID;
                                        var numbers = SSN.value;
                                        SSN.value = "XXX-XX-" + numbers.substr(5, 4);
                                        maskSSN.value = numbers.substr(0, 3) + "-" + numbers.substr(3, 2) + "-" + numbers.substr(5, 4);
                                        /*var str = myresopnse[0].NATIONAL_ID;
                SSN.value = 'XXX-' + 'XX-' + str.substr(5, 4);  
                //maskSSN.value = str.substr(0,3)+"-"+str.substr(3,2)+"-"+str.substr(5,4);  
               	//console.log("Second from User Lookup= "+ maskSSN.value); 
               	 maskSSN.value = str.substring(0,3)+"-"+str.substring(3,2)+"-"+str.substring(5,4);  */
                                        DeptNameHidden.value = myresopnse[n].DEPTNAME;
                                        MiddleNameHidden.value = myresopnse[n].MIDDLE_NAME;
                                        lnameHidden.value = myresopnse[n].LAST_NAME;
                                        fnameHidden.value = myresopnse[n].FIRST_NAME;
                                        EmpIdHidden.value = myresopnse[n].EMPLID;
                                        CHRSIDHidden.value = myresopnse[n].CSU_CHRS_ID;
                                        EmplRCDHidden.value = myresopnse[n].EMPL_RCD;
                                        deptHidden.value = myresopnse[n].DEPTID;
                                        EmpIdHidden.value = myresopnse[n].EMPLID;
                                        CHRSIDHidden.value = myresopnse[n].CSU_CHRS_ID;
                                        EmpEmailID.value = myresopnse[n].EMP_EMAIL_ID;
                                        Cbid.value = myresopnse[n].UNION_CD;
                                        SSNHidden.value = myresopnse[n].NATIONAL_ID;
                                        Unit.value = myresopnse[n].CSU_UNIT;
                                        Division.value = myresopnse[n].FUL_DIVISION;
                                        HiddenCWIDFlag.value = EmpIdHidden.value;
                                        rButtonStatus = true;
                                        break;
                                    }
                                }
                                if (rButtonStatus === false) {
                                    alert("Please select the department");
                                    modal.style.display = "block";
                                } else {

                                    PositionNumber.value = PosNumHidden.value;
                                    // SSN.value = SSNHidden.value;

                                    /*var str1 = SSN.value;
                                    var substr = str1.substring(str1.length-4, str1.length);
                                    var ssn1 = "XXX-XX-";
                                    var resultVal = ssn1.concat(substr);
                                    //maskSSN.value = str.substring(0,3)+"-"+str.substring(3,2)+"-"+str.substring(5,4);
                                    maskSSN.value = str1.substring(0,3)+"-"+str1.substring(3,2)+"-"+str1.substring(5,4);  
                                    SSN.value = resultVal;*/


                                    /*var str1 = SSN.value;
                                    var substr = str1.substring(str1.length-4, str1.length);
                                    var ssn1 = "XXX-XX-";
                                    var resultVal = ssn1.concat(substr);
                                    SSN.value = resultVal;*/
                                    SSN.value = myresopnse[0].NATIONAL_ID;
                                    var ssnNumber = SSN.value;
                                    SSN.value = "XXX-XX-" + ssnNumber.substr(5, 4);
                                    maskSSN.value = ssnNumber.substr(0, 3) + "-" + ssnNumber.substr(3, 2) + "-" + ssnNumber.substr(5, 4);
                                    /*var strVal = myresopnse[0].NATIONAL_ID;
                SSN.value = 'XXX-' + 'XX-' + strVal.substr(5, 4);
             	//maskSSN.value = str.substr(0,3)+"-"+str.substr(3,2)+"-"+str.substr(5,4);
             	maskSSN.value = str1.substring(0,3)+"-"+str1.substring(3,2)+"-"+str1.substring(5,4);
              */
                                    DeptName.value = DeptNameHidden.value;
                                    EmplRCD.value = EmplRCDHidden.value;
                                    MiddleName.value = MiddleNameHidden.value;
                                    DeptID.value = deptHidden.value;
                                    LastName.value = lnameHidden.value;
                                    FirstName.value = fnameHidden.value;
                                    EmplID.value = EmpIdHidden.value;
                                    CHRSID.value = CHRSIDHidden.value;
                                    HiddenCWIDFlag.value = EmpIdHidden.value;
                                    HiddenCHRSIDFlag.value = CHRSIDHidden.value;

                                    /*var cbidVal = Cbid.value;
                    var deptIdVal = DeptID.value;
                    var empIdVal = EmplID.value;
               
                    $.ajax({

                        type: 'GET',

                        url: "/bin/getManagerDetails",
                        data: {
                            deptid: deptIdVal,
                            cwid: empIdVal,
                            union_cd: cbidVal

                        },
                        dataType: 'json',
                        success: function(managerDetails) {
                            ManagerUserID.value = managerDetails[0].MANAGER_EMP_USERID; //MANAGER_EMP_USERID                          
                            ManagerEmailID.value = managerDetails[0].MANAGER_EMAIL_ID;                          	
                          	managerName.value = managerDetails[0].MANAGER_NAME;                          	
                            ManagerEmailID.value = "pushpa.kawadi@thoughtfocus.com";

                        },
                        error: function(error) {
                            alert("error block=" + error);
                        }
                    }); */
                                    // gifModal.style.display = "none";
                                    modal.style.display = "none";

                                }
                            };

                            footerModal.appendChild(okButton);

                        } else {
                            //alert("Invalid Employee ID");

                            showErrorModal("Alert !", "No matching records found");
                            PositionNumber.value = null;
                            SSN.value = null;
                            DeptName.value = null;
                            DeptID.value = null;
                            EmplRCD.value = null;
                            MiddleName.value = null;
                            FirstName.value = null;
                            LastName.value = null;
                            EmplID.value = null;
                            CHRSID.value = null;


                            PosNumHidden.value = null;
                            SSNHidden.value = null;
                            deptHidden.value = null;
                            DeptNameHidden.value = null;
                            EmpIdHidden.value = null;
                            MiddleNameHidden.value = null;
                            fnameHidden.value = null;
                            lnameHidden.value = null;
                            EmpIdHidden.value = null;
                            CHRSIDHidden.value = null;
                            gifModal.style.display = "none";
                        }

                        span.onclick = function() {

                            var n;
                            var rButtonStatus;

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
        }
	}
}
/**
 * @function dock_notice_dock_notice.generated_basicInformation_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
dock_notice_dock_notice.generated_basicInformation_init0 = function (scope) {
    with(this) {
        with(scope) {
            if (StageIndicator.value === null) {

    (function() {
        "use strict";

        var AI_FORM_URL_SERVLET = "/bin/getAISmartFormsDetails";
        var AI_FORM_TOKEN_SERVLET = "/bin/forms/registerSession";
        var AI_FORM_ID = "FO000009";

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
 * @function dock_notice_dock_notice.generated_DeptID_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
dock_notice_dock_notice.generated_DeptID_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.enabled = false;
        }
	}
}
/**
 * @function dock_notice_dock_notice.generated_DeptName_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
dock_notice_dock_notice.generated_DeptName_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.enabled = false;
        }
	}
}
/**
 * @function dock_notice_dock_notice.generated_TimeKeeper_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
dock_notice_dock_notice.generated_TimeKeeper_init0 = function (scope) {
    with(this) {
        with(scope) {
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
   
    TimeKeeper.value = userValue;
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
 * @function dock_notice_dock_notice.generated_textdraw1575095828043_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
dock_notice_dock_notice.generated_textdraw1575095828043_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.visible= false;
        }
	}
}
/**
 * @function dock_notice_dock_notice.generated_CHRSID_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
dock_notice_dock_notice.generated_CHRSID_init0 = function (scope) {
    with(this) {
        with(scope) {
            if (StageIndicator.value === null && this.value === null) {
  this.mandatory=true;
}
        }
	}
}
/**
 * @function dock_notice_dock_notice.generated_CHRSID_valueCommit0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
dock_notice_dock_notice.generated_CHRSID_valueCommit0 = function (scope) {
    with(this) {
        with(scope) {
            debugger;
var chrsId = this.value;
var userID = logUser.value;
//alert("here");
if(StageIndicator.value === null && formSavedStatus.value !== "1"){
if(HiddenCHRSIDFlag.value !== chrsId){
       // alert("userID="+userID);
        $.ajax({
            type: 'GET',
            url: "/bin/chrsIDUpdateServlet",
            data: {
                action:"DOCK_NOTICE_CHRSID",
                chrsId: chrsId,
              	userId : userID
            },
            dataType: 'json',

            success: function(myresopnse) {
                //alert("myresopnse.length="+myresopnse);
                var modal = document.getElementById('myModal');
                var span = document.getElementsByClassName("close")[0];
                var gifModal = document.getElementById('gifModal');
             	 gifModal.style.display = "block";
                if (myresopnse.length === 1) {

                PositionNumber.value = myresopnse[0].SCO_POSITION_NUM;
             	SSN.value =myresopnse[0].NATIONAL_ID;                  
                /*var str = myresopnse[0].NATIONAL_ID;
                var substr = str.substring(str.length-4, str.length);
                var ssn1 = "XXX-XX-";
                var resultVal = ssn1.concat(substr);
                SSN.value = resultVal;
                maskSSN.value = str.substring(0,3)+"-"+str.substring(3,2)+"-"+str.substring(5,4);*/
               // console.log("SSN from EMPLID= "+ maskSSN.value);
               	var numbers = SSN.value;
                SSN.value = "XXX-XX-"+numbers.substr(5, 4);
                maskSSN.value = numbers.substr(0, 3)+"-"+numbers.substr(3, 2)+"-"+numbers.substr(5, 4); 
                DeptName.value = myresopnse[0].DEPTNAME;
                EmplRCD.value = myresopnse[0].EMPL_RCD;
                MiddleName.value = myresopnse[0].MIDDLE_NAME;
              	DeptID.value= myresopnse[0].DEPTID;      
                LastName.value = myresopnse[0].LAST_NAME;
                FirstName.value = myresopnse[0].FIRST_NAME;
                EmplID.value = myresopnse[0].EMPLID;
                CHRSID.value = myresopnse[0].CSU_CHRS_ID;
                Cbid.value = myresopnse[0].UNION_CD;
                EmpEmailID.value = myresopnse[0].EMP_EMAIL_ID;
                Unit.value =myresopnse[0].CSU_UNIT;
                Division.value=myresopnse[0].FUL_DIVISION;
				/*var cbidVal = Cbid.value;
                  var deptIdVal = DeptID.value;
                  var empIdVal = EmplID.value;
               
                    $.ajax({

                        type: 'GET',

                        url: "/bin/getManagerDetails",
                        data: {
                            deptid: deptIdVal,
                            cwid: empIdVal,
                            union_cd: cbidVal

                        },
                        dataType: 'json',
                        success: function(managerDetails) {
                            ManagerUserID.value = managerDetails[0].MANAGER_EMP_USERID; //MANAGER_EMP_USERID                          
                            ManagerEmailID.value = managerDetails[0].MANAGER_EMAIL_ID;                          	
                          	managerName.value = managerDetails[0].MANAGER_NAME;                          	
                            ManagerEmailID.value = "pushpa.kawadi@thoughtfocus.com";

                        },
                        error: function(error) {
                            alert("error block=" + error);
                        }
                    });  */
                        
                    
                  

                gifModal.style.display = "none";

                } else if (myresopnse.length > 1) {

                    gifModal.style.display = "none";
                    modal.style.display = "block";

                    var col = [];

                     col.push("EMPLID");
                    col.push("CSU_CHRS_ID");
                	col.push("FIRST_NAME");
               	 	col.push("LAST_NAME");
                	//col.push("MIDDLE_NAME");
              		col.push("EMPL_RCD");
                	col.push("DEPTID");
                	col.push("DEPTNAME");

                    var table = document.createElement("table");
                    table.id = "tb";
                    var tr = table.insertRow(-1);
                    var headings = ["","CWID", "Empl ID", "First_Name", "Last_Name","EMPL_RCD", "Department ID", "Department Name"];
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
                    
                    //footerModal.appendChild(cancelButton);*/
                    //if(table.rows[1].cells[0].childNodes[0].checked){alert("hi");}else{alert("hello");}
                    var footerModal = document.getElementById("modal_footer");
                    var okButton = document.createElement("input");
                    okButton.type = "button";
                    okButton.setAttribute("class", "okBtn");
                    //okButton.id = "okBtn";
                    okButton.value = "Ok";
                    okButton.onclick = function(event) {
                        /*if (cbidHidden.value === null) {
                            alert("Please select any one of the Staff");
                            modal.style.display = "block";
                        }*/
                        var n;
                        var rButtonStatus;
                        //var rButtonStatusFalse;
                        var rButtons = document.getElementsByClassName("rb");
                        for (n = 0; n < rButtons.length; n++) {
                            if (rButtons[n].checked === false) {

                                rButtonStatus = false;
                            } else {

                               	PositionNumber.value = myresopnse[n].SCO_POSITION_NUM;
								SSN.value = myresopnse[n].NATIONAL_ID;
                              	var numbers = SSN.value;
                                SSN.value = "XXX-XX-"+numbers.substr(5, 4);
                                maskSSN.value = numbers.substr(0, 3)+"-"+numbers.substr(3, 2)+"-"+numbers.substr(5, 4); 
                               	/*var str = myresopnse[n].NATIONAL_ID;
                                var substr = str.substring(str.length-4, str.length);
                                var ssn1 = "XXX-XX-";
                                var resultVal = ssn1.concat(substr);
                                SSN.value = resultVal;
                              	maskSSN.value = str.substring(0,3)+"-"+str.substring(3,2)+"-"+str.substring(5,4);*/
                				//console.log("SSN from EMPLID= "+ maskSSN.value);
								DeptName.value = myresopnse[n].DEPTNAME;
								MiddleName.value = myresopnse[n].MIDDLE_NAME;
								LastName.value = myresopnse[n].LAST_NAME;
								FirstName.value = myresopnse[n].FIRST_NAME;
								EmplID.value = myresopnse[n].EMPLID;
                                CHRSID.value = myresopnse[n].CSU_CHRS_ID;
								EmplRCD.value =  myresopnse[n].EMPL_RCD;
                                DeptID.value= myresopnse[n].DEPTID; 
                                Cbid.value = myresopnse[n].UNION_CD;
                              	EmpEmailID.value = myresopnse[n].EMP_EMAIL_ID;
                              	Unit.value =myresopnse[n].CSU_UNIT;
                              	Division.value=myresopnse[n].FUL_DIVISION;
                                rButtonStatus = true;
                              	modal.style.display = "none";
                                break;
                            }
                        }
                        if (rButtonStatus === false) {
                           //alert("Please select the department");
                          showErrorModal("Alert!", "Please select the department");
                            modal.style.display = "block";
                        } 
                      else {
                        
                       /* var cbidVal = Cbid.value;
                        var deptIdVal = DeptID.value;
                        var empIdVal = EmplID.value;

                        $.ajax({

                            type: 'GET',

                            url: "/bin/getManagerDetails",
                            data: {
                                deptid: deptIdVal,
                                cwid: empIdVal,
                                union_cd: cbidVal

                            },
                        dataType: 'json',
                        success: function(managerDetails) {
                            ManagerUserID.value = managerDetails[0].MANAGER_EMP_USERID; //MANAGER_EMP_USERID                          
                            ManagerEmailID.value = managerDetails[0].MANAGER_EMAIL_ID;                          	
                          	managerName.value = managerDetails[0].MANAGER_NAME;                          	
                            ManagerEmailID.value = "pushpa.kawadi@thoughtfocus.com";

                        },
                        error: function(error) {
                            alert("error block=" + error);
                        }
                    });  */
                        
                        modal.style.display = "none";
                    }
                    };
                    var footerModal = document.getElementById("modal_footer");

                    footerModal.appendChild(okButton);

                } 
              else {
                    //alert("invalid");
                   	gifModal.style.display = "none";
                	showErrorModal("Alert!", "No matching records found");
                
                PositionNumber.value = "";
             	SSN.value ="";
                  
              
                
                DeptName.value = "";
                EmplRCD.value = "";
                MiddleName.value = "";
              	DeptID.value= "";      
                LastName.value = "";
                FirstName.value = "";
                EmplID.value = "";

                }
                
                span.onclick = function() {

                    modal.style.display = "none";
                };

            }
        });
}
}
 
        }
	}
}
/**
 * @function dock_notice_dock_notice.generated_EmplID_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
dock_notice_dock_notice.generated_EmplID_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.enabled=false;
        }
	}
}
/**
 * @function dock_notice_dock_notice.generated_EmplID_valueCommit0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
dock_notice_dock_notice.generated_EmplID_valueCommit0 = function (scope) {
    with(this) {
        with(scope) {
            var cwid = this.value;
var userID = logUser.value;
//alert("here");
if(StageIndicator.value === null && formSavedStatus.value !== "1"){
if(HiddenCWIDFlag.value !== cwid){
       // alert("userID="+userID);
        $.ajax({
            /*type: 'GET',
            url: "/bin/getDockNoticeEmpServlet",
            data: {
                cwid: cwid,
              	userID : userID
            },*/
            url: window.location.origin + "/bin/fullertonProxy",
            type: 'GET',
            data: {
                path: "getDockNoticeEmpServlet",
                cwid: cwid,
              	userID : userID
            },
            dataType: 'json',

            success: function(myresopnse) {
                //alert("myresopnse.length="+myresopnse);
                var modal = document.getElementById('myModal');
                var span = document.getElementsByClassName("close")[0];
                var gifModal = document.getElementById('gifModal');
             	 gifModal.style.display = "block";
                if (myresopnse.length === 1) {

                PositionNumber.value = myresopnse[0].SCO_POSITION_NUM;
             	SSN.value =myresopnse[0].NATIONAL_ID;                  
                /*var str = myresopnse[0].NATIONAL_ID;
                var substr = str.substring(str.length-4, str.length);
                var ssn1 = "XXX-XX-";
                var resultVal = ssn1.concat(substr);
                SSN.value = resultVal;
                maskSSN.value = str.substring(0,3)+"-"+str.substring(3,2)+"-"+str.substring(5,4);*/
               // console.log("SSN from EMPLID= "+ maskSSN.value);
               	var numbers = SSN.value;
                SSN.value = "XXX-XX-"+numbers.substr(5, 4);
                maskSSN.value = numbers.substr(0, 3)+"-"+numbers.substr(3, 2)+"-"+numbers.substr(5, 4); 
                DeptName.value = myresopnse[0].DEPTNAME;
                EmplRCD.value = myresopnse[0].EMPL_RCD;
                MiddleName.value = myresopnse[0].MIDDLE_NAME;
              	DeptID.value= myresopnse[0].DEPTID;      
                LastName.value = myresopnse[0].LAST_NAME;
                FirstName.value = myresopnse[0].FIRST_NAME;
                EmplID.value = myresopnse[0].EMPLID;
                Cbid.value = myresopnse[0].UNION_CD;
                EmpEmailID.value = myresopnse[0].EMP_EMAIL_ID;
                Unit.value =myresopnse[0].CSU_UNIT;
                Division.value=myresopnse[0].FUL_DIVISION;
				/*var cbidVal = Cbid.value;
                  var deptIdVal = DeptID.value;
                  var empIdVal = EmplID.value;
               
                    $.ajax({

                        type: 'GET',

                        url: "/bin/getManagerDetails",
                        data: {
                            deptid: deptIdVal,
                            cwid: empIdVal,
                            union_cd: cbidVal

                        },
                        dataType: 'json',
                        success: function(managerDetails) {
                            ManagerUserID.value = managerDetails[0].MANAGER_EMP_USERID; //MANAGER_EMP_USERID                          
                            ManagerEmailID.value = managerDetails[0].MANAGER_EMAIL_ID;                          	
                          	managerName.value = managerDetails[0].MANAGER_NAME;                          	
                            ManagerEmailID.value = "pushpa.kawadi@thoughtfocus.com";

                        },
                        error: function(error) {
                            alert("error block=" + error);
                        }
                    });  */
                        
                    
                  

                gifModal.style.display = "none";

                } else if (myresopnse.length > 1) {

                    gifModal.style.display = "none";
                    modal.style.display = "block";

                    var col = [];

                     col.push("EMPLID");
                	col.push("FIRST_NAME");
               	 	col.push("LAST_NAME");
                	//col.push("MIDDLE_NAME");
              		col.push("EMPL_RCD");
                	col.push("DEPTID");
                	col.push("DEPTNAME");

                    var table = document.createElement("table");
                    table.id = "tb";
                    var tr = table.insertRow(-1);
                    var headings = ["","Empl ID", "First_Name", "Last_Name","EMPL_RCD", "Department ID", "Department Name"];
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
                    
                    //footerModal.appendChild(cancelButton);*/
                    //if(table.rows[1].cells[0].childNodes[0].checked){alert("hi");}else{alert("hello");}
                    var footerModal = document.getElementById("modal_footer");
                    var okButton = document.createElement("input");
                    okButton.type = "button";
                    okButton.setAttribute("class", "okBtn");
                    //okButton.id = "okBtn";
                    okButton.value = "Ok";
                    okButton.onclick = function(event) {
                        /*if (cbidHidden.value === null) {
                            alert("Please select any one of the Staff");
                            modal.style.display = "block";
                        }*/
                        var n;
                        var rButtonStatus;
                        //var rButtonStatusFalse;
                        var rButtons = document.getElementsByClassName("rb");
                        for (n = 0; n < rButtons.length; n++) {
                            if (rButtons[n].checked === false) {

                                rButtonStatus = false;
                            } else {

                               	PositionNumber.value = myresopnse[n].SCO_POSITION_NUM;
								SSN.value = myresopnse[n].NATIONAL_ID;
                              	var numbers = SSN.value;
                                SSN.value = "XXX-XX-"+numbers.substr(5, 4);
                                maskSSN.value = numbers.substr(0, 3)+"-"+numbers.substr(3, 2)+"-"+numbers.substr(5, 4); 
                               	/*var str = myresopnse[n].NATIONAL_ID;
                                var substr = str.substring(str.length-4, str.length);
                                var ssn1 = "XXX-XX-";
                                var resultVal = ssn1.concat(substr);
                                SSN.value = resultVal;
                              	maskSSN.value = str.substring(0,3)+"-"+str.substring(3,2)+"-"+str.substring(5,4);*/
                				//console.log("SSN from EMPLID= "+ maskSSN.value);
								DeptName.value = myresopnse[n].DEPTNAME;
								MiddleName.value = myresopnse[n].MIDDLE_NAME;
								LastName.value = myresopnse[n].LAST_NAME;
								FirstName.value = myresopnse[n].FIRST_NAME;
								//this.value = myresopnse[n].EMPLID;
								EmplRCD.value =  myresopnse[n].EMPL_RCD;
                                DeptID.value= myresopnse[n].DEPTID; 
                                Cbid.value = myresopnse[n].UNION_CD;
                              	EmpEmailID.value = myresopnse[n].EMP_EMAIL_ID;
                              	Unit.value =myresopnse[n].CSU_UNIT;
                              	Division.value=myresopnse[n].FUL_DIVISION;
                                rButtonStatus = true;
                              	modal.style.display = "none";
                                break;
                            }
                        }
                        if (rButtonStatus === false) {
                           //alert("Please select the department");
                          showErrorModal("Alert!", "Please select the department");
                            modal.style.display = "block";
                        } 
                      else {
                        
                       /* var cbidVal = Cbid.value;
                        var deptIdVal = DeptID.value;
                        var empIdVal = EmplID.value;

                        $.ajax({

                            type: 'GET',

                            url: "/bin/getManagerDetails",
                            data: {
                                deptid: deptIdVal,
                                cwid: empIdVal,
                                union_cd: cbidVal

                            },
                        dataType: 'json',
                        success: function(managerDetails) {
                            ManagerUserID.value = managerDetails[0].MANAGER_EMP_USERID; //MANAGER_EMP_USERID                          
                            ManagerEmailID.value = managerDetails[0].MANAGER_EMAIL_ID;                          	
                          	managerName.value = managerDetails[0].MANAGER_NAME;                          	
                            ManagerEmailID.value = "pushpa.kawadi@thoughtfocus.com";

                        },
                        error: function(error) {
                            alert("error block=" + error);
                        }
                    });  */
                        
                        modal.style.display = "none";
                    }
                    };
                    var footerModal = document.getElementById("modal_footer");

                    footerModal.appendChild(okButton);

                } 
              else {
                    //alert("invalid");
                   	gifModal.style.display = "none";
                	showErrorModal("Alert!", "No matching records found");
                
                PositionNumber.value = "";
             	SSN.value ="";
                  
              
                
                DeptName.value = "";
                EmplRCD.value = "";
                MiddleName.value = "";
              	DeptID.value= "";      
                LastName.value = "";
                FirstName.value = "";
                //EmplID.value = "";

                }
                
                span.onclick = function() {

                    modal.style.display = "none";
                };

            }
        });
}
}
 
        }
	}
}
/**
 * @function dock_notice_dock_notice.generated_LastName_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
dock_notice_dock_notice.generated_LastName_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.enabled = false;
        }
	}
}
/**
 * @function dock_notice_dock_notice.generated_FirstName_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
dock_notice_dock_notice.generated_FirstName_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.enabled = false;
        }
	}
}
/**
 * @function dock_notice_dock_notice.generated_MiddleName_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
dock_notice_dock_notice.generated_MiddleName_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.enabled = false;
        }
	}
}
/**
 * @function dock_notice_dock_notice.generated_SSN_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
dock_notice_dock_notice.generated_SSN_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.enabled = false;
        }
	}
}
/**
 * @function dock_notice_dock_notice.generated_PositionNumber_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
dock_notice_dock_notice.generated_PositionNumber_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.enabled = false;
        }
	}
}
/**
 * @function dock_notice_dock_notice.generated_EmplRCD_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
dock_notice_dock_notice.generated_EmplRCD_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.enabled = false;
        }
	}
}
/**
 * @function dock_notice_dock_notice.generated_button1576479132172_click0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
dock_notice_dock_notice.generated_button1576479132172_click0 = function (scope) {
    with(this) {
        with(scope) {
            AbsentDetails.instanceManager.addInstance();
        }
	}
}
/**
 * @function dock_notice_dock_notice.generated_button_2187229461576568857245_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
dock_notice_dock_notice.generated_button_2187229461576568857245_init0 = function (scope) {
    with(this) {
        with(scope) {
            var icon = new Coral.Icon().set({
  icon: "add",
  size: "M"
});
        }
	}
}
/**
 * @function dock_notice_dock_notice.generated_button_2187229461576568857245_click0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
dock_notice_dock_notice.generated_button_2187229461576568857245_click0 = function (scope) {
    with(this) {
        with(scope) {
            //AbsentDetails.instanceManager.removeInstance();

AbsentDetails.instanceManager.removeInstance(AbsentDetails.instanceIndex);

//AbsentDetails.instanceManager.addInstance();
        }
	}
}
/**
 * @function dock_notice_dock_notice.generated_checkbox1605078540600_valueCommit0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
dock_notice_dock_notice.generated_checkbox1605078540600_valueCommit0 = function (scope) {
    with(this) {
        with(scope) {
            if (this.value == "0") {
    //if (StageIndicator.value == "ToHRCoo") {
        if (SupervisorSignature.value === null) {
          /*  var dateString = new Date().toLocaleString("en-US", {
                timeZone: (Intl.DateTimeFormat().resolvedOptions().timeZone)
            }).replace(/[^ -~]/g, ' ');
            var dateObject = new Date(dateString);
            var curyear = dateObject.getFullYear();
            var curyearMonth = dateObject.getMonth() + 1;
            var curyearDay = dateObject.getDate();
            var d = (curyear + "-" + curyearMonth + "-" + curyearDay);*/
            SupervisorDate.value = getDateforAdaptiveForm();

            SupervisorDate.enabled = false;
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
                    SupervisorSignature.value = userValue;
                  //HiringDeptName.value = userValue;
                },
                error: function(error) {
                    alert("error block=" + error);
                }
            });

           SupervisorSignature.enabled = false;
           // HRCooName.value = (HrCoordFname.value).concat(' ').concat(HrCoordLname.value);

        } 
    //}
} else {
    SupervisorSignature.value = "";
    SupervisorDate.value = "";
}
        }
	}
}
/**
 * @function dock_notice_dock_notice.generated_checkbox1598940697462_valueCommit0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
dock_notice_dock_notice.generated_checkbox1598940697462_valueCommit0 = function (scope) {
    with(this) {
        with(scope) {
            if (this.value == "0") {
    //if (StageIndicator.value == "ToHRCoo") {
        if (PayrollSignature.value === null) {
        /*    var dateString = new Date().toLocaleString("en-US", {
                timeZone: (Intl.DateTimeFormat().resolvedOptions().timeZone)
            }).replace(/[^ -~]/g, ' ');
            var dateObject = new Date(dateString);
            var curyear = dateObject.getFullYear();
            var curyearMonth = dateObject.getMonth() + 1;
            var curyearDay = dateObject.getDate();
            var d = (curyear + "-" + curyearMonth + "-" + curyearDay);*/
            PayrollDate.value = getDateforAdaptiveForm();

            PayrollDate.enabled = false;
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
                    PayrollSignature.value = userValue;
                  //HiringDeptName.value = userValue;
                },
                error: function(error) {
                    alert("error block=" + error);
                }
            });

           PayrollSignature.enabled = false;
           // HRCooName.value = (HrCoordFname.value).concat(' ').concat(HrCoordLname.value);

        } 
    //}
} else {
    PayrollSignature.value = "";
    PayrollDate.value = "";
}
        }
	}
}
/**
 * @function dock_notice_dock_notice.generated_hiddenPanel_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
dock_notice_dock_notice.generated_hiddenPanel_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.visible= false;
        }
	}
}
/**
 * @function dock_notice_dock_notice.generated_workflow_initiator_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
dock_notice_dock_notice.generated_workflow_initiator_init0 = function (scope) {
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
 * @function dock_notice_dock_notice.generated_TimekeeperFieldVal_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
dock_notice_dock_notice.generated_TimekeeperFieldVal_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.value ="EMP_AP_OFF";
        }
	}
}
/**
 * @function dock_notice_dock_notice.generated__click0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
dock_notice_dock_notice.generated__click0 = function (scope) {
    with(this) {
        with(scope) {
            var submitFlag = 0;
var i=0;
alert(AbsentDetails.instanceIndex);
for (i=0; i<=AbsentDetails.instanceIndex; i++){
  alert("here");
  if(AbsentDetails.instanceManager.instances[i].DateAbsent.value !== null && AbsentDetails.instanceManager.instances[i].DateAbsent.value !== ""){
  if(AbsentDetails.instanceManager.instances[i].HourAbsent.value === null){
    	alert("Please enter hour absent");
       //alert(guide[0].guide1[0].guideRootPanel[0].basicInformation[0].AbsentDetails[i].HourAbsent[0]);
        guideBridge.setFocus(guide[0].guide1[0].guideRootPanel[0].basicInformation[0].AbsentDetails[i].HourAbsent[0]);
        submitFlag=1;
  }else{
     submitFlag=0;
  }
  
}
  
}



/*if(AbsentDetails.instanceManager.instances[1].DateAbsent.value !== null && AbsentDetails.instanceManager.instances[1].DateAbsent.value !== ""){
  if(AbsentDetails.instanceManager.instances[1].HourAbsent.value === null){
    	alert("Please enter hour absent");    
        guideBridge.setFocus("guide[0].guide1[0].guideRootPanel[0].basicInformation[0].AbsentDetails[1].HourAbsent[0]");
        submitFlag=1;
  }else{
     submitFlag=0;
  }
  
}*/

if(submitFlag === 0){
  guideBridge.submit();
}


        }
	}
}
/**
 * @function dock_notice_dock_notice.generated_generateDOR_click0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
dock_notice_dock_notice.generated_generateDOR_click0 = function (scope) {
    with(this) {
        with(scope) {
            var submitFlag = 0;


if (FirstName.value !== null && LastName.value !== null && EmplID.value !== null && SSN.value !== null && DeptID.value !== null){
  submitFlag=0;
      
 } else{
   
   showErrorModal("Alert !","Please enter Department ID,SSN,Empl ID,Last Name,First Name");
   submitFlag=1;
    
 }


if(submitFlag === 0){
if(PayPeriodMonth.value === null || PayPeriodYear.value === null){
  submitFlag = 1;
  showErrorModal("Alert!","Please enter Pay Period Year and Pay Period Month");
}else{
  submitFlag = 0;
}
}



if( submitFlag === 0){
  getPdf();
}

  

function getPdf() {
    console.log("in view pdf");
    window.guideBridge.getDataXML({
        success: function(result) {
            var jsonData = new FormData();
            jsonData.append('data', result.data.replace(/&amp;/g, 'and'));
            jsonData.append('formPath', '/content/forms/af/dock-notice/dock-notice');
            jsonData.append('fileName', FirstName.value + "_" + LastName.value + "(" + EmplID.value + ")" + "_" + Date.now());          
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
 * @function dock_notice_dock_notice.generated_saveguidedraft1596107650672_click0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
dock_notice_dock_notice.generated_saveguidedraft1596107650672_click0 = function (scope) {
    with(this) {
        with(scope) {
            //handleDraftSave(this);

//handleDraftSave(this);

if(EmplID.value !== null){
  
  aftiaDescCWID.value = FirstName.value + " " + LastName.value + " " + EmplID.value;
  
  formSavedStatus.value = "1";
  handleDraftSave(this);
}else{
    handleDraftSave(this);
}


        }
	}
}
/**
 * @function dock_notice_dock_notice.generated_submit_13966870281576568571969_click0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
dock_notice_dock_notice.generated_submit_13966870281576568571969_click0 = function (scope) {
    with(this) {
        with(scope) {
            /*ManagerEmailID.value = "ram.singh@thoughtfocus.com";
EmpEmailID.value = "ram.singh@thoughtfocus.com";*/

/*ManagerEmailID.value = "ajeet.chhonkar@thoughtfocus.com";
EmpEmailID.value = "ajeet.chhonkar@thoughtfocus.com";
*/
/*ManagerEmailID.value = "yjayaram@fullerton.edu";
EmpEmailID.value = "yjayaram@fullerton.edu";*/
/*
ManagerEmailID.value = "pushpa.kawadi@thoughtfocus.com";
EmpEmailID.value = "pushpa.kawadi@thoughtfocus.com";
*/
EmailSubject.value = "Dock Notice Request - "+ LastName.value + ", " + FirstName.value + "("+EmplID.value+")";
EmailSubjectFinal.value = "Dock Notice - Completed ({"+ EmplID.value + "}, Unit: {" + Unit.value + "})";

var submitFlag =0;
var i=0;

for(i=0; i<= AbsentDetails.instanceIndex; i++){
  
  if(AbsentDetails.instanceManager.instances[i].DateAbsent.value !== "" && AbsentDetails.instanceManager.instances[i].DateAbsent.value !== null){
  
  if(AbsentDetails.instanceManager.instances[i].HourAbsent.value === null){
 
    showErrorModal("Alert !","Please enter Hour Absent");
        

  var str1 = "guide[0].guide1[0].guideRootPanel[0].basicInformation[0].AbsentDetails[";
  var str2 = i;
  var str3="].HourAbsent[0]";
  var res = str1.concat(str2).concat(str3);
     guideBridge.setFocus(res);
    submitFlag = 1;
    break;
  }  else{
    submitFlag = 0;
  }
}
  
}

aftiaDescCWID.value = (FirstName.value + " " + LastName.value + " " + EmplID.value);


if(submitFlag === 0){
  //alert(EmplID.value);
  guideBridge.submit();
}


        }
	}
}
