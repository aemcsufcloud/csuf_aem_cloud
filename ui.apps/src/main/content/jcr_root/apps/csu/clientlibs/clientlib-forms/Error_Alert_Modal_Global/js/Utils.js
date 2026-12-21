
function showErrorModal(errorHeading,errorMsg){

		var modal= document.getElementById("errorPopup");

    	var modalHeaderMsg = document.getElementById("modal-text");
    	modalHeaderMsg.innerHTML = "";
    	modalHeaderMsg.innerHTML = errorHeading;


		//Body
		var para = document.getElementById("para");
		para.innerHTML = "";
		para.innerHTML = errorMsg;


		var footerModal = document.getElementById("errorPopup-footer");
		var okButton = document.createElement("input");
		okButton.type = "button";
		okButton.setAttribute("class", "okBtn");
		//okButton.id = "okBtn";
		okButton.value = "OK";
		okButton.onclick = function(event) {
		modal.style.display = "none";                                  
		};
		footerModal.appendChild(okButton);
		modal.style.display = "block";
}
function getAlternativeDean(deanId) {
    var deanData = [{"DEAN_USERID":"jzhang","DEAN_NAME":"Jenny Zhang","DEAN_EMAIL":"jzhang@fullerton.edu","DEAN_CWID":"892248220"}];
    if(deanId == "dmazzey"){
    return deanData;
    }else{
    return null;
    }
}
/*function checkSupDocMimeType(filePath){
    debugger;
 var extension = filePath.substring(filePath.lastIndexOf(".")+1,filePath.length);
 extension = extension.toLowerCase();
 if(extension !== "pdf" && extension !== "jpeg" && extension !== "jpg" && extension !== "png" && extension !== "tif" && extension !== "tiff"){ 
 supportDoc1.fileAttachment.value = null;  
 showErrorModal("Älert!","Only PDF, JPEG, PNG, JPG, TIF, TIFF files are allowed");
}
}*/

function checkSupDocMimeType(filePath){
  
 var extension = filePath.substring(filePath.lastIndexOf(".")+1,filePath.length);
 extension = extension.toLowerCase();
 if(extension !== "pdf" && extension !== "jpeg" && extension !== "jpg" && extension !== "png" && extension !== "tif" && extension !== "tiff"){ 
 //SupportingDoc1.fileAttachment.value = null;  
 return true;
 }else{
     return false;
}
}
function replaceSplCharInFileName(filePath){
//filePath = toUTF8Array(filePath);
 var format = /[`~*+:’'?<>-|.,&{}#!@$%^=;\[\]\s()]/;
 if(format.test(filePath) === true){
   var doc1NewName = ((filePath.replace(/[.](?=.*[.])/g, "_")).replace(/\s+/g, '_')).replace(/`|’|~|\*|\+|\:|'|\?|<|>|\,|#|\(|\)|-|&|!|@|{|}|\$|%|\^|\;|\[|\]|=/g,'_'); 
 return doc1NewName;
 }else{
     return false;
}
}
function toUTF8Array(str) {

    var utf8 = [];

    for (var i = 0; i < str.length; i++) {

        var charcode = str.charCodeAt(i);

        if (charcode < 0x80) utf8.push(charcode);

        else if (charcode < 0x800) {

            utf8.push(0xc0 | (charcode >> 6),

                0x80 | (charcode & 0x3f));

        } else if (charcode < 0xd800 || charcode >= 0xe000) {

            utf8.push(0xe0 | (charcode >> 12),

                0x80 | ((charcode >> 6) & 0x3f),

                0x80 | (charcode & 0x3f));

        }

        // surrogate pair 
        else {

            i++;

            charcode = ((charcode & 0x3ff) << 10) | (str.charCodeAt(i) & 0x3ff)

            utf8.push(0xf0 | (charcode >> 18),

                0x80 | ((charcode >> 12) & 0x3f),

                0x80 | ((charcode >> 6) & 0x3f),

                0x80 | (charcode & 0x3f));

        }

    }

    return utf8;

}
function getFinancialAidTaxYear(financialAidYearVal){

	var taxYearVal = financialAidYearVal.split("-");  	
    var taxYear = taxYearVal[0];  	
    var taxFilingYear = taxYear-2; 

    return taxFilingYear;
}


/* Function to disable Cut Copy Paste Functionality - Used in Parent Tax Filing Statement F0CTXP/F1CTXP */
function disabledCutCopyPasteFunctionality(){
	$(document).ready(function(){
        $('.disableCopyPaste').bind("cut copy paste",function(e) {
            e.preventDefault();
        });
	});
}


/* To read the URL Parameters. (Used in all Financial Aid Forms) */
function getUrlParameters(formParam){  	
	var formUrl = window.location.search;
	var urlParams = new URLSearchParams(formUrl);	
	var paramValue;

	if(urlParams.has(formParam)){
		paramValue = urlParams.get(formParam);
	}	
	return paramValue;
}

window.onload = function execute() {
var element = document.getElementById('FooterText');
     var dateString = new Date().toLocaleString("en-US", {
            timeZone: (Intl.DateTimeFormat().resolvedOptions().timeZone)
        }).replace(/[^ -~]/g, ' ');
        var dateObject = new Date(dateString);
        var curyear = dateObject.getFullYear();

    if(element !== null){
        var footerText = "© ".concat(curyear).concat(" CSUF | All rights reserved");
        document.getElementById('FooterText').innerHTML = footerText;
    }
     var element1 = document.getElementById('scwFooter');
     if(element1 !== null){
      var footerText = "© ".concat(curyear).concat(" CSUF | All rights reserved | Please contact the IT Help Desk if you have any technical issue at 657-278-7777 or helpdesk@fullerton.edu");
	  document.getElementById('scwFooter').innerHTML = footerText;
     }

    var element2 = document.getElementById('DPFooterText');
     if(element2 !== null){
      var footerText = "© ".concat(curyear).concat(" CSUF | All rights reserved | To report problems, please contact DL-TotalWellness@FULLERTON.EDU");
	  document.getElementById('DPFooterText').innerHTML = footerText;
     }

    var element3 = document.getElementById('payrollFooterText');
     if(element3 !== null){
      var footerText = "© ".concat(curyear).concat(" CSUF | All rights reserved | To report problems, please contact payroll@FULLERTON.EDU");
	  document.getElementById('payrollFooterText').innerHTML = footerText;
     }

    var element4 = document.getElementById('FWFooterText');
     if(element4 !== null){
      var footerText = "© ".concat(curyear).concat(" CSUF | All rights reserved | To report problems, please contact DL-FeeWaiver@fullerton.edu");
	  document.getElementById('FWFooterText').innerHTML = footerText;
     }

};

function getDateforAdaptiveForm(){
 var dateString = new Date().toLocaleString("en-US", {

            timeZone: (Intl.DateTimeFormat().resolvedOptions().timeZone)
        }).replace(/[^ -~]/g, '');
        var dateObject = new Date(dateString);
        var curyear = dateObject.getFullYear();
		var curyearMonth = (dateObject.getMonth() + 1 < 10 ? '0' : '') + (dateObject.getMonth() + 1);
        var curyearDay = (dateObject.getDate() < 10 ? '0' : '') + dateObject.getDate();
      /*  var curyearMonth = padDate(dateObject.getMonth() + 1);
		var curyearDay = padDate(dateObject.getDate());*/
        var d = (curyear + "-" + curyearMonth + "-" + curyearDay);
        return d;
}