/**
 * @function major_minor_change_major_minor_change.generated_guideRootPanel_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
major_minor_change_major_minor_change.generated_guideRootPanel_init0 = function (scope) {
    with(this) {
        with(scope) {
            
var boldTextCHK = document.querySelectorAll(".boldText label");  // To make the checkbox labels bold
for(var i=0;i<boldTextCHK.length;i++){
  	boldTextCHK[i].style.fontWeight = 'bold';
}


var gifModal = document.getElementById('gifModal');
gifModal.style.display = "none"; 


if (StageIndicator.value === null){  	
	ChangeCurrentMajorToNewMajorSignaturePanel.visible = false; 
  	AddSecondMajorSignaturePanel.visible = false;
  	DropMajorRecordsSignaturePanel.visible = false;
  	RecordsOfficeUseOnlyPanel.visible = false;
  	SignatureCertificatePanel.visible = false;
  	FirstMinorSignaturePanel.visible = false;
  	SecondMinorSignaturePanel.visible = false;
}
else if(StageIndicator.value == "ToChairNewMajor"){
	StudentInformationPanel.enabled = false;
  	StudentCWID.enabled = false;
  	StudentSignaturePanel.enabled = false;  	
  	ChangeCurrentMajorToNewMajorPanel.visible = false;  	
  	DoubleMajors.visible = false;  	
  	MinorPanel.visible = false;  	
  	CertificatePanel.visible = false;
  	RecordsOfficeUseOnlyPanel.visible = false;
  
  
  	if(CurrentMajorToNewMajorCHK.value !== null){
      	ChangeCurrentMajorToNewMajorPanel.visible = true;
      	ChangeCurrentMajorToNewMajorSignaturePanel.enabled = true;
      	CurrentMajorToNewMajorPanel.enabled = false; 
      
    }  // end of the script for Tab A (New Additional Major/Concentration)
  

  	if(AddSecondMajorCHK.value !== null || ChangeAdditionalMajorCHK.value !== null || DropSecondMajorCHK.value !== null){
      	DoubleMajors.visible = true;
      	
      	if(AddSecondMajorCHK.value !== null){
          	AddSecondMajorPanel.enabled = false;
          	ChangeAdditionalMajorPanel.visible = false;
        }else{
          	AddSecondMajorPanel.visible = false;
        }
      	
      	if(ChangeAdditionalMajorCHK.value !== null){
          	ChangeAdditionalMajorPanel.enabled = false;
          	AddSecondMajorPanel.visible = false;
        }else{
          	ChangeAdditionalMajorPanel.visible = false;
        }
      
      	if(DropSecondMajorCHK.value !== null){
          	DropSecondMajorPanel.enabled = false;
        }else{
          	DropSecondMajorPanel.visible = false;
          	DropMajorRecordsSignaturePanel.visible = false;
        }
      
      	if(AddSecondMajorCHK.value === null && ChangeAdditionalMajorCHK.value === null){
          	AddSecondMajorSignaturePanel.visible = false;
          
        }
      	
      AddSecondMajorSignaturePanel.visible = false;
      DropMajorRecordsSignaturePanel.visible = false;
      FirstMinorSignaturePanel.visible = false;
      SignatureCertificatePanel.visible = false;
    }  // end of the script for Tab B (Add Additional Major/Concentration)
  
  
  	if(DeclareMinorCHK.value !== null || AddSecondOrThirdMinorCHK.value !== null || DropMinorCHK.value !== null || ChangeMinorCHK.value !== null){
      	MinorPanel.visible = true; 
      	SecondMinorSignaturePanel.visible = false;
      	FirstMinorSignaturePanel.visible = false;
      
      	if(DeclareMinorCHK.value !== null){
          	DeclareMinorPanel.enabled = false;
          	AddSecondOrThirdMinorPanel.visible = false;
            DropMinorPanel.visible = false;
          	ChangeCurrentMinorPanel.visible = false;          	
        }
      
      	if(AddSecondOrThirdMinorCHK.value !== null){
          	AddSecondOrThirdMinorPanel.enabled = false;
          	DeclareMinorPanel.visible = false;
          	DropMinorPanel.visible = false;
          	ChangeCurrentMinorPanel.visible = false;
          	
        }
      
     	if(DropMinorCHK.value !== null){
          	DropMinorPanel.enabled = false;
          	DeclareMinorPanel.visible = false;
          	AddSecondOrThirdMinorPanel.visible = false;
          	         	
        } 
      
      	if(ChangeMinorCHK.value !== null){
          	ChangeCurrentMinorPanel.enabled = false;
          	DeclareMinorPanel.visible = false;
          	AddSecondOrThirdMinorPanel.visible = false;
          	DropMinorPanel.visible = false;             	
        }else{
          	ChangeCurrentMinorPanel.visible = false;
        }
    }  // end of the script for Tab C (Minor)
  
  	if(DeclareCertificateCHK.value !== null || DropCertificateCHK.value !== null){
      	CertificatePanel.visible = true;
      	SignatureCertificatePanel.visible = false;
      	if(DeclareCertificateCHK.value !== null){
          	DeclareCertificatePanel.enabled = false;
          	DropCertificatePanel.visible = false;
        }else{
          	DeclareCertificatePanel.visible = false;
        }
      	
      if(DropCertificateCHK.value !== null){
          	DropCertificatePanel.visible = true;
          	DropCertificatePanel.enabled = false;
        }else{
          	DropCertificatePanel.visible = false;
        }
    }
}else if(StageIndicator.value == "ToChairSecondMajor"){
  	StudentInformationPanel.enabled = false;
  	StudentCWID.enabled = false;
  	StudentSignaturePanel.enabled = false;  	
  	ChangeCurrentMajorToNewMajorPanel.visible = false;  	
  	DoubleMajors.visible = false;  	
  	MinorPanel.visible = false;  	
  	CertificatePanel.visible = false;
  	RecordsOfficeUseOnlyPanel.visible = false;
  
  
  	if(CurrentMajorToNewMajorCHK.value !== null){
      	ChangeCurrentMajorToNewMajorPanel.visible = true;
      	ChangeCurrentMajorToNewMajorSignaturePanel.enabled = false;
      	CurrentMajorToNewMajorPanel.enabled = false; 
      
    }  // end of the script for Tab A (New Additional Major/Concentration)
  

  	if(AddSecondMajorCHK.value !== null || ChangeAdditionalMajorCHK.value !== null || DropSecondMajorCHK.value !== null){
      	DoubleMajors.visible = true;
      	
      	if(AddSecondMajorCHK.value !== null){
          	AddSecondMajorPanel.enabled = false;
          	ChangeAdditionalMajorPanel.visible = false;
          	AddSecondMajorSignaturePanel.visible = true;
        }else{
          	AddSecondMajorPanel.visible = false;
        }
      	
      	if(ChangeAdditionalMajorCHK.value !== null){
          	ChangeAdditionalMajorPanel.enabled = false;
          	AddSecondMajorPanel.visible = false;
          	AddSecondMajorSignaturePanel.visible = true;
        }else{
          	ChangeAdditionalMajorPanel.visible = false;
        }
      
      	if(DropSecondMajorCHK.value !== null){
          	DropSecondMajorPanel.enabled = false;
          	
        }else{
          	DropSecondMajorPanel.visible = false;          	
        }
      if(AddSecondMajorCHK.value === null && ChangeAdditionalMajorCHK.value === null){
          	AddSecondMajorSignaturePanel.visible = false;
          
        }
      
      DropMajorRecordsSignaturePanel.visible = false;
      FirstMinorSignaturePanel.visible = false;
      SignatureCertificatePanel.visible = false; 
    }  // end of the script for Tab B (Add Additional Major/Concentration)
  

  	if(DeclareMinorCHK.value !== null || AddSecondOrThirdMinorCHK.value !== null || DropMinorCHK.value !== null || ChangeMinorCHK.value !== null){
      	MinorPanel.visible = true; 
      	SecondMinorSignaturePanel.visible = false;
      	FirstMinorSignaturePanel.visible = false; 
      
      	if(DeclareMinorCHK.value !== null){
          	DeclareMinorPanel.enabled = false;
          	AddSecondOrThirdMinorPanel.visible = false;
            DropMinorPanel.visible = false;
          	ChangeCurrentMinorPanel.visible = false;          	
          	
        }else{
          	DeclareMinorPanel.visible = false;
        } 
      
      	if(AddSecondOrThirdMinorCHK.value !== null){
          	AddSecondOrThirdMinorPanel.enabled = false;
          	DeclareMinorPanel.visible = false;
          	DropMinorPanel.visible = false;
          	ChangeCurrentMinorPanel.visible = false;          	
          	
        }else{
          	AddSecondOrThirdMinorPanel.visible = false;
        }
      
      	if(DropMinorCHK.value !== null){
          	DropMinorPanel.enabled = false;
          	DeclareMinorPanel.visible = false;
          	AddSecondOrThirdMinorPanel.visible = false;
          	DropMinorPanel.visible = false;
          	ChangeCurrentMinorPanel.visible = false;          	
        }else{
          	DropMinorPanel.visible = false;
        }
      
     	if(ChangeMinorCHK.value !== null){
          	ChangeCurrentMinorPanel.enabled = false;
          	DeclareMinorPanel.visible = false;
          	AddSecondOrThirdMinorPanel.visible = false;
          	DropMinorPanel.visible = false;   
          	FirstMinorSignaturePanel.visible = false;          	
        }else{
          	ChangeCurrentMinorPanel.visible = false;
        }
    }  // end of the script for Tab C (Minor)
  
  	if(DeclareCertificateCHK.value !== null || DropCertificateCHK.value !== null){
      	CertificatePanel.visible = true;
      	SignatureCertificatePanel.visible = false;
      	if(DeclareCertificateCHK.value !== null){
          	DeclareCertificatePanel.enabled = false;
          	DropCertificatePanel.visible = false;
        }else{
          	DeclareCertificatePanel.visible = false;
        }
      	
      if(DropCertificateCHK.value !== null){
          	DropCertificatePanel.visible = true;
          	DropCertificatePanel.enabled = false;
        }else{
          	DropCertificatePanel.visible = false;
        }
    }
} 
else if(StageIndicator.value == "ToChairMinor"){
  	StudentInformationPanel.enabled = false;
  	StudentCWID.enabled = false;
  	StudentSignaturePanel.enabled = false;  	
  	ChangeCurrentMajorToNewMajorPanel.visible = false;  	
  	DoubleMajors.visible = false;  	
  	MinorPanel.visible = false;  	
  	CertificatePanel.visible = false;
  	RecordsOfficeUseOnlyPanel.visible = false;
  
  
  	if(CurrentMajorToNewMajorCHK.value !== null){
      	ChangeCurrentMajorToNewMajorPanel.visible = true;
      	ChangeCurrentMajorToNewMajorSignaturePanel.enabled = false;
      	CurrentMajorToNewMajorPanel.enabled = false; 
      
    }  // end of the script for Tab A (New Additional Major/Concentration)
  

  	if(AddSecondMajorCHK.value !== null || ChangeAdditionalMajorCHK.value !== null || DropSecondMajorCHK.value !== null){
      	DoubleMajors.visible = true;
      	
      	if(AddSecondMajorCHK.value !== null){
          	AddSecondMajorPanel.enabled = false;
          	ChangeAdditionalMajorPanel.visible = false;
          	AddSecondMajorSignaturePanel.visible = true;
          	AddSecondMajorSignaturePanel.enabled = false;
        }else{
          	AddSecondMajorPanel.visible = false;
        }
      	
      	if(ChangeAdditionalMajorCHK.value !== null){
          	ChangeAdditionalMajorPanel.enabled = false;
          	AddSecondMajorPanel.visible = false;
          	AddSecondMajorSignaturePanel.visible = true;
          	AddSecondMajorSignaturePanel.enabled = false;
        }else{
          	ChangeAdditionalMajorPanel.visible = false;
        }
      
      	if(DropSecondMajorCHK.value !== null){
          	DropSecondMajorPanel.enabled = false;
          	
        }else{
          	DropSecondMajorPanel.visible = false;          	
        }
      
      	if(AddSecondMajorCHK.value === null && ChangeAdditionalMajorCHK.value === null){
          	AddSecondMajorSignaturePanel.visible = false;
          
        }
      
      DropMajorRecordsSignaturePanel.visible = false;
      FirstMinorSignaturePanel.visible = false;
      SignatureCertificatePanel.visible = false;
    }  // end of the script for Tab B (Add Additional Major/Concentration)
  
  
  	if(DeclareMinorCHK.value !== null || AddSecondOrThirdMinorCHK.value !== null || DropMinorCHK.value !== null || ChangeMinorCHK.value !== null){
      	MinorPanel.visible = true; 
      	FirstMinorSignaturePanel.visible = false;
        SecondMinorSignaturePanel.visible = false;
      	if(DeclareMinorCHK.value !== null){
          	DeclareMinorPanel.enabled = false;
          	AddSecondOrThirdMinorPanel.visible = false;
            DropMinorPanel.visible = false;
          	ChangeCurrentMinorPanel.visible = false;
          	FirstMinorSignaturePanel.visible = true;
        }
      
      	if(AddSecondOrThirdMinorCHK.value !== null){
          	AddSecondOrThirdMinorPanel.enabled = false;
          	DeclareMinorPanel.visible = false;
          	DropMinorPanel.visible = false;
          	ChangeCurrentMinorPanel.visible = false;
          	SecondMinorSignaturePanel.visible = true;
          	
        }
      
      	if(DropMinorCHK.value !== null){
          	DropMinorPanel.enabled = false;
          	DeclareMinorPanel.visible = false;
          	AddSecondOrThirdMinorPanel.visible = false;
          	DropMinorPanel.visible = false;
          	ChangeCurrentMinorPanel.visible = false;
          	
        }
      
      	if(ChangeMinorCHK.value !== null){
          	ChangeCurrentMinorPanel.enabled = false;
          	DeclareMinorPanel.visible = false;
          	AddSecondOrThirdMinorPanel.visible = false;
          	DropMinorPanel.visible = false;   
          	SecondMinorSignaturePanel.visible = true;
        }
    }  // end of the script for Tab C (Minor)
  
  	if(DeclareCertificateCHK.value !== null || DropCertificateCHK.value !== null){
      	CertificatePanel.visible = true;
      	SignatureCertificatePanel.visible = false;
      	if(DeclareCertificateCHK.value !== null){
          	DeclareCertificatePanel.enabled = false;
          	DropCertificatePanel.visible = false;
        }else{
          	DeclareCertificatePanel.visible = false;
        }
      	
      if(DropCertificateCHK.value !== null){
          	DropCertificatePanel.visible = true;
          	DropCertificatePanel.enabled = false;
        }else{
          	DropCertificatePanel.visible = false;
        }
    }
} 
else if(StageIndicator.value == "ToChairCertificate"){
  	StudentInformationPanel.enabled = false;
  	StudentCWID.enabled = false;
  	StudentSignaturePanel.enabled = false;  	
  	ChangeCurrentMajorToNewMajorPanel.visible = false;  	
  	DoubleMajors.visible = false;  	
  	MinorPanel.visible = false;  	
  	CertificatePanel.visible = false;
  	RecordsOfficeUseOnlyPanel.visible = false;
  
  
  	if(CurrentMajorToNewMajorCHK.value !== null){
      	ChangeCurrentMajorToNewMajorPanel.visible = true;
      	ChangeCurrentMajorToNewMajorSignaturePanel.enabled = false;
      	CurrentMajorToNewMajorPanel.enabled = false; 
      
    }  // end of the script for Tab A (New Additional Major/Concentration)
  

  	if(AddSecondMajorCHK.value !== null || ChangeAdditionalMajorCHK.value !== null || DropSecondMajorCHK.value !== null){
      	DoubleMajors.visible = true;
      	
      	if(AddSecondMajorCHK.value !== null){
          	AddSecondMajorPanel.enabled = false;
          	ChangeAdditionalMajorPanel.visible = false;
          	AddSecondMajorSignaturePanel.visible = true;
          	AddSecondMajorSignaturePanel.enabled = false;
        }else{
          	AddSecondMajorPanel.visible = false;
        }
      	
      	if(ChangeAdditionalMajorCHK.value !== null){
          	ChangeAdditionalMajorPanel.enabled = false;
          	AddSecondMajorPanel.visible = false;
          	AddSecondMajorSignaturePanel.visible = true;
          	AddSecondMajorSignaturePanel.enabled = false;
        }else{
          	ChangeAdditionalMajorPanel.visible = false;
        }
      
      	if(DropSecondMajorCHK.value !== null){
          	DropSecondMajorPanel.enabled = false;
          	
        }else{
          	DropSecondMajorPanel.visible = false;          	
        }
      	
      	if(AddSecondMajorCHK.value === null && ChangeAdditionalMajorCHK.value === null){
          	AddSecondMajorSignaturePanel.visible = false;
          
        }
      
      DropMajorRecordsSignaturePanel.visible = false;
      FirstMinorSignaturePanel.visible = false;
      SignatureCertificatePanel.visible = false;
    }  // end of the script for Tab B (Add Additional Major/Concentration)
  
  
  	if(DeclareMinorCHK.value !== null || AddSecondOrThirdMinorCHK.value !== null || DropMinorCHK.value !== null || ChangeMinorCHK.value !== null){
      	MinorPanel.visible = true; 
      	FirstMinorSignaturePanel.visible = false;  
        SecondMinorSignaturePanel.visible = false;
      
      	if(DeclareMinorCHK.value !== null){
          	DeclareMinorPanel.enabled = false;
          	AddSecondOrThirdMinorPanel.visible = false;
            DropMinorPanel.visible = false;
          	ChangeCurrentMinorPanel.visible = false;
          	FirstMinorSignaturePanel.visible = true;
          	FirstMinorSignaturePanel.enabled = false;
        }
      
    	if(AddSecondOrThirdMinorCHK.value !== null){
          	AddSecondOrThirdMinorPanel.enabled = false;
          	DeclareMinorPanel.visible = false;
          	DropMinorPanel.visible = false;
          	ChangeCurrentMinorPanel.visible = false;
          	SecondMinorSignaturePanel.visible = true;
          	SecondMinorSignaturePanel.enabled = false;
        }
      
      	if(DropMinorCHK.value !== null){
          	DropMinorPanel.enabled = false;
          	DeclareMinorPanel.visible = false;
          	AddSecondOrThirdMinorPanel.visible = false;
          	//DropMinorPanel.visible = true;
          	ChangeCurrentMinorPanel.visible = false;
          	
        }
      
      	if(ChangeMinorCHK.value !== null){
          	ChangeCurrentMinorPanel.enabled = false;
          	DeclareMinorPanel.visible = false;
          	AddSecondOrThirdMinorPanel.visible = false;
          	DropMinorPanel.visible = false;   
          	SecondMinorSignaturePanel.visible = true;
          	SecondMinorSignaturePanel.enabled = false;
          	
        }
    }  // end of the script for Tab C (Minor)
  
  	if(DeclareCertificateCHK.value !== null || DropCertificateCHK.value !== null){
      	CertificatePanel.visible = true;
      
      	if(DeclareCertificateCHK.value !== null){
          	DeclareCertificatePanel.enabled = false;
          	DropCertificatePanel.visible = false;
          	SignatureCertificatePanel.visible = true;
        }else{
          	DeclareCertificatePanel.visible = false;
        }
      	
      if(DropCertificateCHK.value !== null){
          	DropCertificatePanel.visible = true;
          	DropCertificatePanel.enabled = false;
        }else{
          	DropCertificatePanel.visible = false;
        }
    }
} 
else if(StageIndicator.value == "ToRecords"){
  	StudentInformationPanel.enabled = false;
  	StudentCWID.enabled = false;
  	StudentSignaturePanel.enabled = false;  	
  	ChangeCurrentMajorToNewMajorPanel.visible = false;  	
  	DoubleMajors.visible = false;  	
  	MinorPanel.visible = false;  	
  	CertificatePanel.visible = false;
  	//RecordsOfficeUseOnlyPanel.visible = false;
  	DropMajorRecordsSignaturePanel.visible = false;
  	DropMinorRecordsSignaturePanel.visible = false;
  	DropCertificateRecordsSignaturePanel.visible = false;
  
  	if(CurrentMajorToNewMajorCHK.value !== null){
      	ChangeCurrentMajorToNewMajorPanel.visible = true;
      	ChangeCurrentMajorToNewMajorSignaturePanel.enabled = false;
      	CurrentMajorToNewMajorPanel.enabled = false; 
      
    }  // end of the script for Tab A (New Additional Major/Concentration)
  

  	if(AddSecondMajorCHK.value !== null || ChangeAdditionalMajorCHK.value !== null || DropSecondMajorCHK.value !== null){
      	DoubleMajors.visible = true;      	
      
      	if(AddSecondMajorCHK.value === null && ChangeAdditionalMajorCHK.value === null){
          	AddSecondMajorSignaturePanel.visible = false;
          	
        }else{
          	AddSecondMajorSignaturePanel.visible = true;
          	
        }
     
      	if(AddSecondMajorCHK.value !== null){
          	AddSecondMajorPanel.enabled = false;
          	ChangeAdditionalMajorPanel.visible = false;
          	AddSecondMajorSignaturePanel.visible = true;
          	AddSecondMajorSignaturePanel.enabled = false;
        }else{
          	AddSecondMajorPanel.visible = false;
        }
      	
      	if(ChangeAdditionalMajorCHK.value !== null){
          	ChangeAdditionalMajorPanel.enabled = false;
          	AddSecondMajorPanel.visible = false;
          	AddSecondMajorSignaturePanel.visible = true;
          	AddSecondMajorSignaturePanel.enabled = false;
			
        }else{
          	ChangeAdditionalMajorPanel.visible = false;
        }
      
      	if(DropSecondMajorCHK.value !== null){
          	DropSecondMajorPanel.enabled = false;         	
          	DropMajorRecordsSignaturePanel.visible = true;
          	//MajorRecordsOfficeUseOnly.visible = false;
        }else{
          	DropSecondMajorPanel.visible = false;
          	DropMajorRecordsSignaturePanel.visible = false;
        }
     
      FirstMinorSignaturePanel.visible = false;
      SignatureCertificatePanel.visible = false;
    }  // end of the script for Tab B (Add Additional Major/Concentration)
  
  
  	if(DeclareMinorCHK.value !== null || AddSecondOrThirdMinorCHK.value !== null || DropMinorCHK.value !== null || ChangeMinorCHK.value !== null){
      	MinorPanel.visible = true; 
      	FirstCode.visible = false;
      	SecondCode.visible = false;
      
      	if(DeclareMinorCHK.value !== null){
          	DeclareMinorPanel.enabled = false;
          	AddSecondOrThirdMinorPanel.visible = false;
            DropMinorPanel.visible = false;
          	ChangeCurrentMinorPanel.visible = false;
          	FirstMinorSignaturePanel.visible = true;
          	FirstMinorSignaturePanel.enabled = false;
          	SecondMinorSignaturePanel.visible = false;
          	FirstCode.visible = true;
        } else{
          	DeclareMinorPanel.visible = false;
        }
      
     	if(AddSecondOrThirdMinorCHK.value !== null){
          	AddSecondOrThirdMinorPanel.enabled = false;
          	DeclareMinorPanel.visible = false;
          	DropMinorPanel.visible = false;
          	ChangeCurrentMinorPanel.visible = false;
          	SecondMinorSignaturePanel.visible = true;
          	SecondMinorSignaturePanel.enabled = false;
          	FirstMinorSignaturePanel.visible = false;
          	SecondCode.visible = true;
        } 
      
      	if(DropMinorCHK.value !== null){
          	DropMinorPanel.enabled = false;
          	DeclareMinorPanel.visible = false;          	
          	AddSecondOrThirdMinorPanel.visible = false;          	
          	ChangeCurrentMinorPanel.visible = false;
          	FirstMinorSignaturePanel.visible = false;
          	SecondMinorSignaturePanel.visible = false;
          	FirstCode.visible = false;
      		SecondCode.visible = true;
          	DropMinorRecordsSignaturePanel.visible = true;
          
        }else{
          	DropMinorPanel.visible = false;
          	DropMinorRecordsSignaturePanel.visible = false;
          	
        } 
      
      	if(ChangeMinorCHK.value !== null){
          	ChangeCurrentMinorPanel.enabled = false;
          	DeclareMinorPanel.visible = false;
          	AddSecondOrThirdMinorPanel.visible = false;
          	DropMinorPanel.visible = false;   
          	FirstMinorSignaturePanel.visible = false;  
          	SecondMinorSignaturePanel.enabled = false;
          	SecondCode.visible = true;
        } 
    }  // end of the script for Tab C (Minor)
  
  	if(DeclareCertificateCHK.value !== null || DropCertificateCHK.value !== null){
      	CertificatePanel.visible = true;
      	
      	if(DeclareCertificateCHK.value !== null){
          	DeclareCertificatePanel.enabled = false;
          	DropCertificatePanel.visible = false;
          	SignatureCertificatePanel.visible = true;
          	SignatureCertificatePanel.enabled = false; 
          	DropCertificateRecordsSignaturePanel.visible = false;
        }else{
          	DeclareCertificatePanel.visible = false;
          	SignatureCertificatePanel.visible = false;
          	CertificateRecordsUseOnlyPanel.visible = false;
        }
      
      	if(DropCertificateCHK.value !== null){
          	DropCertificatePanel.visible = true;
          	DropCertificatePanel.enabled = false;
          	DropCertificateRecordsSignaturePanel.visible = true;
          	CertificateRecordsUseOnlyPanel.visible = false;
        }else{
          	DropCertificateRecordsSignaturePanel.visible = false;
        }
             
    }else{
      		CertificateRecordsUseOnlyPanel.visible = false;
    }  
	  
	if(CurrentMajorToNewMajorCHK.value == "1"){
		AdditionalMajorRecordsSignaturePanel.visible = false;
	}
	
	if(CurrentMajorToNewMajorCHK.value !== "1" && (AddSecondMajorCHK.value == "1" || ChangeAdditionalMajorCHK.value == "1")){
		MajorRecordsOfficeUseOnly.visible = false;
		AdditionalMajorRecordsSignaturePanel.visible = true;
	}
	
	if(CurrentMajorToNewMajorCHK.value == "1" && (AddSecondMajorCHK.value == "1" || ChangeAdditionalMajorCHK.value == "1")){
		MajorRecordsOfficeUseOnly.visible = true;
		AdditionalMajorRecordsSignaturePanel.visible = true;
	}
	
	if(CurrentMajorToNewMajorCHK.value !== "1" && AddSecondMajorCHK.value !== "1" && ChangeAdditionalMajorCHK.value !== "1"){
		MajorRecordsOfficeUseOnly.visible = false;
		AdditionalMajorRecordsSignaturePanel.visible = false;
	}
		
  MinorRecordsUseOnlyPanel.visible = false;  	
  
  if(DeclareMinorCHK.value !== null || AddSecondOrThirdMinorCHK.value !== null || ChangeMinorCHK.value !== null){
		MinorRecordsUseOnlyPanel.visible = true;
  }
      
} 
  
    
if(StageIndicator.value === null) {
  ISSOfficePanel.visible = false;
}

if(StageIndicator.value == "ToISS"){
  StudentInformationPanel.enabled = false;
  	StudentCWID.enabled = false;
  	StudentSignaturePanel.enabled = false;  	 
    ChangeCurrentMajorToNewMajorPanel.visible = false;  	
  	DoubleMajors.visible = false;  	
  	MinorPanel.visible = false;  	
  	CertificatePanel.visible = false;
  	RecordsOfficeUseOnlyPanel.visible = false;
  
  
  	if(CurrentMajorToNewMajorCHK.value !== null){
      	ChangeCurrentMajorToNewMajorPanel.visible = true;
      	ChangeCurrentMajorToNewMajorSignaturePanel.enabled = false;
      	CurrentMajorToNewMajorPanel.enabled = false; 
      ChangeCurrentMajorToNewMajorSignaturePanel.visible = false;
      
    } // end of the script for Tab A (New Additional Major/Concentration)
  

  	if(AddSecondMajorCHK.value !== null || ChangeAdditionalMajorCHK.value !== null || DropSecondMajorCHK.value !== null){
      	DoubleMajors.visible = true;
      	
      	if(AddSecondMajorCHK.value !== null){
          	AddSecondMajorPanel.enabled = false;
          	ChangeAdditionalMajorPanel.visible = false;
        }else{
          	AddSecondMajorPanel.visible = false;
        }
      	
      	if(ChangeAdditionalMajorCHK.value !== null){
          	ChangeAdditionalMajorPanel.enabled = false;
          	AddSecondMajorPanel.visible = false;
        }else{
          	ChangeAdditionalMajorPanel.visible = false;
        }
      
      	if(DropSecondMajorCHK.value !== null){
          	DropSecondMajorPanel.enabled = false;
        }else{
          	DropSecondMajorPanel.visible = false;
          	DropMajorRecordsSignaturePanel.visible = false;
        }
      
      	if(AddSecondMajorCHK.value === null && ChangeAdditionalMajorCHK.value === null){
          	AddSecondMajorSignaturePanel.visible = false;
          
        }
      	
      AddSecondMajorSignaturePanel.visible = false;
      DropMajorRecordsSignaturePanel.visible = false;
      FirstMinorSignaturePanel.visible = false;
      SignatureCertificatePanel.visible = false;
    }  // end of the script for Tab B (Add Additional Major/Concentration)
  
  
  	if(DeclareMinorCHK.value !== null || AddSecondOrThirdMinorCHK.value !== null || DropMinorCHK.value !== null || ChangeMinorCHK.value !== null){
      	MinorPanel.visible = true; 
      	SecondMinorSignaturePanel.visible = false;
      	FirstMinorSignaturePanel.visible = false;
      
      	if(DeclareMinorCHK.value !== null){
          	DeclareMinorPanel.enabled = false;
          	AddSecondOrThirdMinorPanel.visible = false;
            DropMinorPanel.visible = false;
          	ChangeCurrentMinorPanel.visible = false;          	
        }
      
      	if(AddSecondOrThirdMinorCHK.value !== null){
          	AddSecondOrThirdMinorPanel.enabled = false;
          	DeclareMinorPanel.visible = false;
          	DropMinorPanel.visible = false;
          	ChangeCurrentMinorPanel.visible = false;
          	
        }
      
     	if(DropMinorCHK.value !== null){
          	DropMinorPanel.enabled = false;
          	DeclareMinorPanel.visible = false;
          	AddSecondOrThirdMinorPanel.visible = false;
          	         	
        } 
      
      	if(ChangeMinorCHK.value !== null){
          	ChangeCurrentMinorPanel.enabled = false;
          	DeclareMinorPanel.visible = false;
          	AddSecondOrThirdMinorPanel.visible = false;
          	DropMinorPanel.visible = false;             	
        }else{
          	ChangeCurrentMinorPanel.visible = false;
        }
    }  // end of the script for Tab C (Minor)
  
  	if(DeclareCertificateCHK.value !== null || DropCertificateCHK.value !== null){
      	CertificatePanel.visible = true;
      	SignatureCertificatePanel.visible = false;
      	if(DeclareCertificateCHK.value !== null){
          	DeclareCertificatePanel.enabled = false;
          	DropCertificatePanel.visible = false;
        }else{
          	DeclareCertificatePanel.visible = false;
        }
    }
 }

if(StageIndicator.value !== "ToISS" && StageIndicator.value !== null){
  if(ISSReviewSignature.value === null){
    ISSOfficePanel.visible = false;
  } else{
    ISSOfficePanel.enabled = false;
  }
}
  
  
  
 
        }
	}
}
/**
 * @function major_minor_change_major_minor_change.generated_guideRootPanel_init1
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
major_minor_change_major_minor_change.generated_guideRootPanel_init1 = function (scope) {
    with(this) {
        with(scope) {
            
if(StageIndicator.value === null){
   var gifModal = document.getElementById('gifModal');
gifModal.style.display = "block";
  
    if(ChangeCurrentMajorToNewMajorSignaturePanel.visible === false){
  
			var valueExclusionArr = []; // to be populated for various subject values later

			CurrentMajorToNewMajorCHK.value = null;
			AddSecondMajorCHK.value = null;
			ChangeAdditionalMajorCHK.value = null;
			DropSecondMajorCHK.value = null;

			var rowcountRemoveAll = Row1.instanceManager.instanceCount;
			for(i=0; i<=rowcountRemoveAll;i++){
			//alert("button");
				Row1.instanceManager.removeInstance(Row1.instanceIndex);                
			}
			
			$.ajax({

				type: 'GET', 

				url:"/bin/getLoggedUserId",
				dataType: 'json',
				success: function(myresponse){
				  var userValue = myresponse.userId;
                  //var userValue = 'sachin_k';
				  LogUser.value = userValue;
                  if(StageIndicator.value === null){
                    workflow_initiator.value = userValue;
                  }
				  
					$.ajax({

						/*type: 'GET', 

						url:"/bin/getStudentPeronalInformationWithUserID",

						data:  {
							 userID: userValue
						},*/
						url: window.location.origin + "/bin/fullertonProxy",
						type: 'GET',
						data: {
							 path: "getStudentPeronalInformationWithUserID",
							 userID: userValue
						},

						dataType: 'json',

						success: function(myresponse){
							if(myresponse.length >= 1){
                              
                               var count = 0;
                            if (myresponse.length > 1) {
                              
                              var instance = null;
                                for (var i = 0; i < myresponse.length; i++) {
                                    if (myresponse[i].ACAD_PROG && myresponse[i].ACAD_PROG === "EECR") {
                                      count = count + 1;
                                    /*    gifModal.style.display = "none";
                                        showErrorModal("Alert!", "Students enrolled in the EECR Academic Program are not eligible to submit this form.");
                                        this.enabled = false;
                                        submit1589890835750.visible = false;
                                        return;*/
                                    } 
                                }
                              if(count == myresponse.length){
                                gifModal.style.display = "none";
                                        showErrorModal("Alert!", "Students enrolled in the EECR Academic Program are not eligible to submit this form.");
                                        this.enabled = false;
                                        submit1589890835750.visible = false;
                                        return;
                              }
                            } else if (myresponse.length == 1) {
                                if (myresponse[0].ACAD_PROG && myresponse[0].ACAD_PROG === "EECR") {
                                    gifModal.style.display = "none";
                                    showErrorModal("Alert!", "Students enrolled in the EECR Academic Program are not eligible to submit this form.");
                                    this.enabled = false;
                                    submit1589890835750.visible = false;
                                    return;
                                }
                            }
                              
                            /*  if (myresponse[0].ACAD_PROG && myresponse[0].ACAD_PROG === "EECR") {
                                  gifModal.style.display = "none";
                                  showErrorModal("Alert!", "Students enrolled in the EECR Academic Program are not eligible to submit this form.");
                                  submit1589890835750.visible = false;
                                  return;
                                  }*/
                              
								 /*if(myresponse[0].ADMIT_TERM == "2217"){
                                      showErrorModal("Alert !","Newly admitted freshmen and transfers must wait until the first day of the term to add or change majors or minors.");
                                      gifModal.style.display = "none";
                                  } 
                                  else{
                                      StudentLastName.value = myresponse[0].student_LName;
                                      StudentFirstName.value = myresponse[0].student_FName;                        
                                      HiddenUserID.value = myresponse[0].student_UserID;
                                      StudentCWID.value = myresponse[0].student_ID;
                                      StudentCWID.enabled = false;
                                      StudentPhone.value = myresponse[0].student_Phone;                                         
                                      StudentEmail.value = myresponse[0].student_Email;
                                      CatalogYear.value = myresponse[0].term_descr;
                                      HiddenInternationalFlag.value = myresponse[0].INTERNATIONAL_FLAG;
                                  }*/
                                  
								  var acadPlanVal = myresponse[0].ACAD_PLAN;	
                                  
                          //      if(myresponse[0].ADMIT_TERM == "2223" && myresponse[0].FUL_COLLEGE == "10039" && acadPlanVal.startsWith("42") && myresponse[0].LOA_FLAG == 'Y'){
                          //        if(myresponse[0].ADMIT_TERM == "2267" && myresponse[0].FUL_COLLEGE == "10039" && acadPlanVal.startsWith("42") && myresponse[0].LOA_FLAG == 'Y'){
                                      
                                      StudentLastName.value = myresponse[0].student_LName;
                                      StudentFirstName.value = myresponse[0].student_FName;                        
                                      HiddenUserID.value = myresponse[0].student_UserID;
                                      StudentCWID.value = myresponse[0].student_ID;
                                      StudentCWID.enabled = false;
                                      StudentPhone.value = myresponse[0].student_Phone;                                         
                                      StudentEmail.value = myresponse[0].student_Email;
                                      if(count !== 0){
                              for(var j = 0; j < myresponse.length; j++){
                                if(myresponse[j].ACAD_PROG && myresponse[j].ACAD_PROG != "EECR"){
                                  CatalogYear.value = myresponse[j].term_descr;
                                }
                              }
                            } else{
                              CatalogYear.value = myresponse[0].term_descr;
                            }
                                      HiddenInternationalFlag.value = myresponse[0].INTERNATIONAL_FLAG;
                            /*      } //commented to enable newly freshmen on 08212023
                                  else if(myresponse[0].ADMIT_TERM == "2267"){
                                      showErrorModal("Alert !","Newly admitted freshmen and transfers must wait until the first day of the term to add or change majors or minors.");
                                      gifModal.style.display = "none";
                                  }                                 
                                  else{                                                                        
                                      StudentLastName.value = myresponse[0].student_LName;
                                      StudentFirstName.value = myresponse[0].student_FName;                        
                                      HiddenUserID.value = myresponse[0].student_UserID;
                                      StudentCWID.value = myresponse[0].student_ID;
                                      StudentCWID.enabled = false;
                                      StudentPhone.value = myresponse[0].student_Phone;                                         
                                      StudentEmail.value = myresponse[0].student_Email;
                                      CatalogYear.value = myresponse[0].term_descr;
                                      HiddenInternationalFlag.value = myresponse[0].INTERNATIONAL_FLAG;
                                  }*/
									gifModal.style.display = "none";
							}else{
									showErrorModal("Alert !","No matching records found");
									gifModal.style.display = "none";
							}
							
							
							$.ajax({

								/*type: 'GET', 

								url:"/bin/getCurrentMajor",

							   data:  {
										 userID: HiddenUserID.value         		 
								  },*/
								url: window.location.origin + "/bin/fullertonProxy",
								type: 'GET',
								data: {
										 path: "getCurrentMajor",
										 userID: HiddenUserID.value         		 
								  },

								dataType: 'json',

								success: function(myresponse){

										if(myresponse.length >= 1){
												HiddenCurrentMajor.value = myresponse[0].CURRENT_MAJOR;
												StudentInformationTabCurrentMajor.value = myresponse[0].CURRENT_MAJOR;                                        
												HiddenCurrentMajorAcadCode.value = myresponse[0].ACAD_PLAN;
												valueExclusionArr.push(myresponse[0].ACAD_PLAN+"-maj");  
										
										}
										
										$.ajax({

										  /*type: 'GET', 

										  url:"/bin/getCurrentAdditionalMajor",

										  data:  {
											userID: HiddenUserID.value 

										  },*/
										  url: window.location.origin + "/bin/fullertonProxy",
										  type: 'GET',
										  data: {
											path: "getCurrentAdditionalMajor",
											userID: HiddenUserID.value 

										  },

											dataType: 'json',

											success: function(myresponse){

												gifModal.style.display = "none";
												
												var currentAdditionalMajors = document.querySelector(".HiddenCurrentAdditionalMajorList1 select");

											 /*   var length = currentAdditionalMajors.options.length;					
												for (i = length; i > 0; i--) {
												  currentAdditionalMajors.options[i] = null;
												} */
												for(var i=0; i < myresponse.length; i++){
												  var opt = document.createElement("option");
												  var currentAdditionalMajorsAcadPlan = myresponse[i].ACAD_PLAN;
												  valueExclusionArr.push(myresponse[i].ACAD_PLAN+"-add");                                                 																			
												  var firstSixCharofAdditionalCurrentMajorsAcadPlanAcadPlan = currentAdditionalMajorsAcadPlan.slice(0, -4);
												  opt.value = firstSixCharofAdditionalCurrentMajorsAcadPlanAcadPlan;
												  opt.innerHTML = firstSixCharofAdditionalCurrentMajorsAcadPlanAcadPlan; 
												  currentAdditionalMajors.appendChild(opt);
												}
												

												if(myresponse.length >= 1){
													for(i=0;i<myresponse.length;i++){                		
														  Row1.instanceManager.addInstance();
														  Row1.instanceManager.instances[i].CurrentMajorConcentrationColumn.enabled = false;
														  Row1.instanceManager.instances[i].CurrentMajorConcentrationColumn.value = myresponse[i].CURRENT_MAJOR;
												   } 
													var rowcount = Row1.instanceManager.instanceCount;
													Row1.instanceManager.removeInstance(rowcount - 1);
													gifModal.style.display = "none";
												}else if(myresponse.length === 0){
														  CurrentMajorConcentrationColumn.value = "No data available";
												}										
													$.ajax({

														   /*type: 'GET', 

														   url:"/bin/getCurrentMinors",
														  
														   data:  {
																	 userID: HiddenUserID.value                       
															  },*/
														   url: window.location.origin + "/bin/fullertonProxy",
														   type: 'GET',
														   data: {
																	 path: "getCurrentMinors",
																	 userID: HiddenUserID.value                       
															  },

														   dataType: 'json',

														   success: function(myresponse){

																	gifModal.style.display = "none";
																	var HiddenExclusionArr = document.querySelector(".checkMinorToMajor select");

																	if(myresponse.length >= 1){               

																		for (var m = 0;m<myresponse.length;m++){
																				valueExclusionArr.push(myresponse[m].Acad_Plan+"-min");
																		}
																			
																		gifModal.style.display = "none";
																	}
																	//console.log("lenght   ",valueExclusionArr.length);
																	for (var o in valueExclusionArr  ) {																	
																		console.log("abcbc ",valueExclusionArr[o]);                                                                     	
																		var opt1 = document.createElement("option");                                                                       								          
																		var minorAcadPlan = valueExclusionArr[o];
																		opt1.value = valueExclusionArr[o];                                                                        
																		opt1.innerHTML = valueExclusionArr[o]; 
																		HiddenExclusionArr.appendChild(opt1);
																	}
																
															}
													});
											}			

										});
								}
							});

						}
					}); // end 1st ajax  
				}
			});
	}
	
}
        }
	}
}
/**
 * @function major_minor_change_major_minor_change.generated_guideRootPanel_init2
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
major_minor_change_major_minor_change.generated_guideRootPanel_init2 = function (scope) {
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
 * @function major_minor_change_major_minor_change.generated_caseId_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
major_minor_change_major_minor_change.generated_caseId_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.enabled = false;
        }
	}
}
/**
 * @function major_minor_change_major_minor_change.generated_StudentInformationPanel_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
major_minor_change_major_minor_change.generated_StudentInformationPanel_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.enabled = false
        }
	}
}
/**
 * @function major_minor_change_major_minor_change.generated_StudentInformationPanel_init1
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
major_minor_change_major_minor_change.generated_StudentInformationPanel_init1 = function (scope) {
    with(this) {
        with(scope) {
            if(StageIndicator.value === null){
(function() {

    if (document.getElementById("bpPopup")) {
        return;
    }
    var blendedProgramsURL =
        "https://myforms.fullerton.edu/content/dam/formsanddocuments/blended-program/blended-program/jcr:content?wcmmode=disabled";

    var originalBodyOverflow =
        document.body.style.overflow;

    var originalHtmlOverflow =
        document.documentElement.style.overflow;

    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";

    var html = `
        <div id="bpPopup" class="bp-overlay">
            <div class="bp-card"
                 role="dialog"
                 aria-modal="true"
                 aria-labelledby="bpTitle">

                <!-- Close -->
                <button
                    type="button"
                    id="bpClose"
                    class="bp-close"
                    aria-label="Close">
                    ×
                </button>

                <!-- Decorative liquid glass -->
                <div class="bp-orb bp-orb-orange"></div>
                <div class="bp-orb bp-orb-blue"></div>

                <div class="bp-content">
                    <!-- Icon -->
                    <div class="bp-top-icon">
                        <span>✦</span>
                    </div>

                    <!-- Eyebrow -->
                    <div class="bp-eyebrow">
                        New Options for Students
                    </div>

                    <!-- Heading -->
                    <h2 id="bpTitle">
                        Considering a Change of Major?
                    </h2>

                    <!-- Description -->
                    <p class="bp-description">
                        We now have a new
                        <strong>Blended Programs</strong>
                        form designed for undergraduate students who wish
                        to change to a blended program (bachelor's + master's program).
                        Review the
                        <strong style="color: #f78520 !important;">
                            <u>
                                <a
                                    href="https://www.fullerton.edu/graduate/prospective/blended.html"
                                    rel="noopener noreferrer"
                                    class="url-text"
                                    target="_blank">
                                    Blended Programs Website
                                </a>
                            </u>
                        </strong>
                        for more information.
                    </p>


                    <!-- =================================================
                         TILE 1
                         ================================================= -->

                    <button
                        type="button"
                        id="bpMajorMinor"
                        class="bp-option bp-option-button">

                        <div class="bp-option-icon">
                            📝
                        </div>

                        <div class="bp-option-text">

                            <div class="bp-option-title">
                                Major Minor Change
                            </div>

                            <div class="bp-option-description">
                                Continue with this form if you are
                                requesting a major or minor change.
                            </div>

                        </div>

                        <div class="bp-option-arrow">
                            →
                        </div>

                    </button>


                    <!-- =================================================
                         TILE 2
                         ================================================= -->

                    <a
                        href="${blendedProgramsURL}"
                        rel="noopener noreferrer"
                        class="bp-option">

                        <div class="bp-option-icon">
                            🎓
                        </div>

                        <div class="bp-option-text">

                            <div class="bp-option-title">
                                Blended Programs
                            </div>

                            <div class="bp-option-description">
                                A new form for eligible
                                undergraduate students who want to change to a blended program.
                            </div>

                        </div>

                        <div class="bp-option-arrow">
                            →
                        </div>

                    </a>

                    <!-- Footer -->
                    <p class="bp-footer">
                        Select the option that best matches your request.
                    </p>

                </div>

            </div>

        </div>
    `;

    var css = `
        <style id="bpStyles">

#bpPopup,
#bpPopup * {
    box-sizing: border-box;
}


#bpPopup {

    position: fixed;

    inset: 0;

    width: 100vw;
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

    animation:
        bpOverlayIn
        .3s
        ease
        forwards;

    /*
     * Hide scrollbar while keeping scrolling.
     */
    scrollbar-width: none;
    -ms-overflow-style: none;
}

#bpPopup::-webkit-scrollbar {
    display: none;
}


#bpPopup .bp-card {

    position: relative;

    width: 100%;

    max-width: 560px;

    max-height: calc(100dvh - 32px);

    /*
     * Still allows scrolling at extreme zoom,
     * but scrollbar is hidden.
     */
    overflow-y: auto;
    overflow-x: hidden;

    scrollbar-width: none;
    -ms-overflow-style: none;

    border-radius: 22px;

    border: 1px solid
        rgba(255,255,255,.75);

    background:
        linear-gradient(
            135deg,
            rgba(255,255,255,.97),
            rgba(247,250,253,.94)
        );

    box-shadow:

        0 25px 65px
        rgba(0,0,0,.30),

        0 10px 25px
        rgba(0,48,135,.12),

        inset 0 1px 0
        rgba(255,255,255,.95);

    backdrop-filter: blur(30px);
    -webkit-backdrop-filter: blur(30px);

    animation:
        bpCardIn
        .42s
        cubic-bezier(.2,.8,.2,1)
        forwards;
}


#bpPopup .bp-card::-webkit-scrollbar {
    display: none;
}


#bpPopup .bp-card::before {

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


#bpPopup .bp-content {

    position: relative;

    z-index: 5;

    padding: 30px;
}


#bpPopup .bp-close {

    position: absolute;

    top: 14px;
    right: 14px;

    z-index: 20;

    width: 36px;
    height: 36px;

    padding: 0;

    border: none;

    border-radius: 8px;

    background: #003b5c;

    color: #ffffff;

    font-family: Arial, sans-serif;

    font-size: 22px;

    line-height: 36px;

    text-align: center;

    cursor: pointer;

    transition:
        background .2s ease,
        transform .2s ease;
}


#bpPopup .bp-close:hover {

    background: #f58220;

    transform: rotate(90deg);
}

#bpPopup .bp-top-icon {

    width: 54px;
    height: 54px;

    display: flex;

    align-items: center;
    justify-content: center;

    margin-bottom: 18px;

    border-radius: 15px;

    background:
        linear-gradient(
            135deg,
            #ff951f,
            #f58220
        );

    color: #ffffff;

    font-size: 26px;

    box-shadow:
        0 8px 20px
        rgba(245,130,32,.25);
}

#bpPopup .bp-eyebrow {

    margin-bottom: 6px;

    color: #003b78;

    font-family:
        Arial,
        Helvetica,
        sans-serif;

    font-size: 11px;

    font-weight: 800;

    letter-spacing: 1.3px;
}

#bpPopup #bpTitle {

    margin: 0 45px 13px 0;

    color: #14243b;

    font-family:
        Arial,
        Helvetica,
        sans-serif;

    font-size: clamp(26px, 4vw, 34px);

    font-weight: 750;

    line-height: 1.08;

    letter-spacing: -.6px;
}


/* =====================================================
   DESCRIPTION
   ===================================================== */

#bpPopup .bp-description {

    margin: 0 0 17px;

    color: #596675;

    font-family:
        Arial,
        Helvetica,
        sans-serif;

    font-size: 14px;

    line-height: 1.48;
}


#bpPopup .bp-description strong {

    color: #003b78;

    font-weight: 750;
}


/* =====================================================
   OPTION TILES
   ===================================================== */

#bpPopup .bp-option {

    position: relative;

    display: flex;

    align-items: center;

    width: 100%;

    min-height: 78px;

    margin-bottom: 9px;

    padding: 12px 14px;

    gap: 12px;

    border: 1px solid
        rgba(0,48,135,.13);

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


/* Button reset */

#bpPopup button.bp-option {

    appearance: none;
    -webkit-appearance: none;

    font-family:
        Arial,
        Helvetica,
        sans-serif;

    font-size: inherit;

    line-height: normal;
}


/* =====================================================
   TILE HOVER
   ===================================================== */

#bpPopup .bp-option:hover {

    transform: translateY(-2px);

    border-color:
        rgba(245,130,32,.45);

    background:
        linear-gradient(
            135deg,
            rgba(255,255,255,.98),
            rgba(255,248,241,.94)
        );

    box-shadow:

        0 8px 20px
        rgba(0,48,135,.10),

        0 4px 12px
        rgba(245,130,32,.08);
}


/* =====================================================
   TILE ICON
   ===================================================== */

#bpPopup .bp-option-icon {

    flex: 0 0 auto;

    width: 42px;
    height: 42px;

    display: flex;

    align-items: center;
    justify-content: center;

    border-radius: 11px;

    background: #ffffff;

    font-size: 20px;

    box-shadow:
        0 3px 9px
        rgba(0,0,0,.07);

    transition:
        transform .2s ease;
}


#bpPopup .bp-option:hover
.bp-option-icon {

    transform: scale(1.05);
}


/* =====================================================
   TILE TEXT
   ===================================================== */

#bpPopup .bp-option-text {

    flex: 1;

    min-width: 0;
}


#bpPopup .bp-option-title {

    margin-bottom: 3px;

    color: #003b78;

    font-family:
        Arial,
        Helvetica,
        sans-serif;

    font-size: 14px;

    font-weight: 750;

    line-height: 1.2;
}


#bpPopup .bp-option-description {

    color: #657384;

    font-family:
        Arial,
        Helvetica,
        sans-serif;

    font-size: 11.5px;

    line-height: 1.35;
}


/* =====================================================
   ARROW
   ===================================================== */

#bpPopup .bp-option-arrow {

    flex: 0 0 auto;

    width: 32px;
    height: 32px;

    display: flex;

    align-items: center;
    justify-content: center;

    border-radius: 50%;

    background: #003b5c;

    color: #ffffff;

    font-size: 18px;

    line-height: 1;

    transition:
        background .2s ease,
        transform .2s ease;
}


#bpPopup .bp-option:hover
.bp-option-arrow {

    background: #f58220;

    transform: translateX(3px);
}


/* =====================================================
   FOOTER
   ===================================================== */

#bpPopup .bp-footer {

    margin: 12px 5px 0;

    color: #8b96a5;

    font-family:
        Arial,
        Helvetica,
        sans-serif;

    font-size: 10px;

    line-height: 1.4;

    text-align: center;
}


/* =====================================================
   LIQUID GLASS ORBS
   ===================================================== */

#bpPopup .bp-orb {

    position: absolute;

    width: 160px;
    height: 160px;

    border-radius: 50%;

    filter: blur(40px);

    opacity: .15;

    pointer-events: none;
}


#bpPopup .bp-orb-orange {

    top: -100px;
    right: -60px;

    background: #f58220;
}


#bpPopup .bp-orb-blue {

    bottom: -100px;
    left: -65px;

    background: #003087;
}


/* =====================================================
   ANIMATIONS
   ===================================================== */

@keyframes bpOverlayIn {

    from {
        opacity: 0;
    }

    to {
        opacity: 1;
    }
}


@keyframes bpCardIn {

    from {

        opacity: 0;

        transform:
            translateY(20px)
            scale(.97);
    }

    to {

        opacity: 1;

        transform:
            translateY(0)
            scale(1);
    }
}


/* =====================================================
   MOBILE
   ===================================================== */

@media (max-width: 600px) {

    #bpPopup {

        padding: 10px;
    }


    #bpPopup .bp-card {

        max-width: 100%;

        max-height:
            calc(100dvh - 20px);

        border-radius: 19px;
    }


    #bpPopup .bp-content {

        padding: 25px 20px 18px;
    }


    #bpPopup .bp-top-icon {

        width: 48px;
        height: 48px;

        margin-bottom: 15px;

        border-radius: 13px;

        font-size: 23px;
    }


    #bpPopup #bpTitle {

        margin-right: 38px;

        font-size: 26px;

        margin-bottom: 11px;
    }


    #bpPopup .bp-description {

        font-size: 13px;

        line-height: 1.45;

        margin-bottom: 15px;
    }


    #bpPopup .bp-option {

        min-height: 70px;

        padding: 10px 11px;

        gap: 9px;

        margin-bottom: 8px;

        border-radius: 13px;
    }


    #bpPopup .bp-option-icon {

        width: 38px;
        height: 38px;

        border-radius: 10px;

        font-size: 18px;
    }


    #bpPopup .bp-option-title {

        font-size: 13px;

        margin-bottom: 2px;
    }


    #bpPopup .bp-option-description {

        font-size: 10.5px;

        line-height: 1.3;
    }


    #bpPopup .bp-option-arrow {

        width: 29px;
        height: 29px;

        font-size: 16px;
    }


    #bpPopup .bp-footer {

        margin-top: 9px;

        font-size: 9.5px;
    }


    #bpPopup .bp-close {

        top: 12px;
        right: 12px;

        width: 34px;
        height: 34px;

        line-height: 34px;

        font-size: 20px;
    }
}


/* =====================================================
   REDUCED MOTION
   ===================================================== */

@media (prefers-reduced-motion: reduce) {

    #bpPopup,
    #bpPopup .bp-card {

        animation: none;
    }


    #bpPopup .bp-option,
    #bpPopup .bp-close,
    #bpPopup .bp-option-icon,
    #bpPopup .bp-option-arrow {

        transition: none;
    }
}


/* =====================================================
   URL TEXT
   ===================================================== */

.url-text {

    display: inline !important;

    color: #f78520 !important;

    background: transparent !important;

    border: none !important;

    padding: 0 !important;

    margin: 0 !important;

    width: auto !important;

    height: auto !important;

    box-shadow: none !important;

    text-decoration: none !important;

    transition:
        color .2s ease,
        text-decoration .2s ease;
}


.url-text:hover {

    color: #d45f00 !important;

    text-decoration: underline !important;
}


        </style>
    `;

    document.head.insertAdjacentHTML(
        "beforeend",
        css
    );

    document.body.insertAdjacentHTML(
        "beforeend",
        html
    );

    var popup =
        document.getElementById("bpPopup");

    var card =
        popup.querySelector(".bp-card");

    var closeButton =
        document.getElementById("bpClose");

    var majorMinorButton =
        document.getElementById("bpMajorMinor");

    function closePopup() {
        popup.style.animation =
            "bpOverlayIn .22s ease reverse forwards";

        card.style.animation =
            "bpCardIn .22s ease reverse forwards";

        setTimeout(function() {
            if (
                popup &&
                popup.parentNode
            ) {
                popup.parentNode.removeChild(
                    popup
                );
            }

            var style =
                document.getElementById("bpStyles");
            if (
                style &&
                style.parentNode
            ) {
                style.parentNode.removeChild(
                    style
                );
            }
            document.body.style.overflow =
                originalBodyOverflow;

            document.documentElement.style.overflow =
                originalHtmlOverflow;
        }, 210);
    }

    closeButton.addEventListener(
        "click",
        function() {
            closePopup();
        }
    );

    majorMinorButton.addEventListener(
        "click",
        function() {

            closePopup();
        }
    );

    popup.addEventListener(
        "click",
        function(event) {
            if (
                event.target === popup
            ) {
                closePopup();
            }
        }
    );

    function bpEscape(event) {
        if (
            event.key === "Escape"
        ) {
            closePopup();
            document.removeEventListener(
                "keydown",
                bpEscape
            );
        }
    }

    document.addEventListener(
        "keydown",
        bpEscape
    );

})();
}
        }
	}
}
/**
 * @function major_minor_change_major_minor_change.generated_StudentCWID_valueCommit0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
major_minor_change_major_minor_change.generated_StudentCWID_valueCommit0 = function (scope) {
    with(this) {
        with(scope) {
            
if(StageIndicator.value === null){
    var gifModal = document.getElementById('gifModal');
    gifModal.style.display = "block";
  
  if(ChangeCurrentMajorToNewMajorSignaturePanel.visible === false){
  
        if(this.value !== null){
			
			var cwidValue = this.value;
			var pattern = /^8\d{8}/;
			var result = pattern.test(cwidValue);
			var valueExclusionArr = []; // to be populated for various subject values later
			
			if(result === true){			

					CurrentMajorToNewMajorCHK.value = null;
					AddSecondMajorCHK.value = null;
					ChangeAdditionalMajorCHK.value = null;
					DropSecondMajorCHK.value = null;

					var rowcountRemoveAll = Row1.instanceManager.instanceCount;
					for(i=0; i<=rowcountRemoveAll;i++){
					//alert("button");
						Row1.instanceManager.removeInstance(Row1.instanceIndex);                
					}

					var cwidValue = this.value;
              
              		
              

					$.ajax({

						/*type: 'GET', 

						url:"/bin/getStudentPeronalInformationWithCWID",

						data:  {
							 Cwid: cwidValue
						},*/
						url: window.location.origin + "/bin/fullertonProxy",
						type: 'GET',
						data: {
							 path: "getStudentPeronalInformationWithCWID",
							 Cwid: cwidValue
						},

						dataType: 'json',

						success: function(myresponse){
							if(myresponse.length >= 1){
									//caseId.value = myresponse[0].CASEID;
									StudentLastName.value = myresponse[0].student_LName;
									StudentFirstName.value = myresponse[0].student_FName;                        
									HiddenUserID.value = myresponse[0].student_UserID;
									StudentPhone.value = myresponse[0].student_Phone;                                         
									StudentEmail.value = myresponse[0].student_Email;
									CatalogYear.value = myresponse[0].term_descr;

									//gifModal.style.display = "none";
							}else{
									showErrorModal("Alert !","No matching records found");
									gifModal.style.display = "none";
							}
							
							
							$.ajax({

								/*type: 'GET', 

								url:"/bin/getCurrentMajor",

							   data:  {
										 userID: HiddenUserID.value         		 
								  },*/
								url: window.location.origin + "/bin/fullertonProxy",
								type: 'GET',
								data: {
										 path: "getCurrentMajor",
										 userID: HiddenUserID.value         		 
								  },

								dataType: 'json',

								success: function(myresponse){

										if(myresponse.length >= 1){
												HiddenCurrentMajor.value = myresponse[0].CURRENT_MAJOR;
												StudentInformationTabCurrentMajor.value = myresponse[0].CURRENT_MAJOR;                                        
												HiddenCurrentMajorAcadCode.value = myresponse[0].ACAD_PLAN;
												valueExclusionArr.push(myresponse[0].ACAD_PLAN+"-maj");  
										
										}
										
										$.ajax({

										  /*type: 'GET', 

										  url:"/bin/getCurrentAdditionalMajor",

										  data:  {
											userID: HiddenUserID.value 

										  },*/
										  url: window.location.origin + "/bin/fullertonProxy",
										  type: 'GET',
										  data: {
											path: "getCurrentAdditionalMajor",
											userID: HiddenUserID.value 

										  },

											dataType: 'json',

											success: function(myresponse){

												gifModal.style.display = "none";
												
												var currentAdditionalMajors = document.querySelector(".HiddenCurrentAdditionalMajorList1 select");
                                              	var currentAdditionalMajorsForMinor = document.querySelector(".currentAdditionalMajorList select");
                                              

                                             /*   var length = currentAdditionalMajors.options.length;					
                                                for (i = length; i > 0; i--) {
                                                  currentAdditionalMajors.options[i] = null;
                                                } */
                                                for(var i=0; i < myresponse.length; i++){
                                                  var opt = document.createElement("option");
                                                  var currentAdditionalMajorsAcadPlan = myresponse[i].ACAD_PLAN;
												  valueExclusionArr.push(myresponse[i].ACAD_PLAN+"-add");                                                 																			
                                                  var firstSixCharofAdditionalCurrentMajorsAcadPlanAcadPlan = currentAdditionalMajorsAcadPlan.slice(0, -4);
                                                  opt.value = firstSixCharofAdditionalCurrentMajorsAcadPlanAcadPlan;
                                                  opt.innerHTML = firstSixCharofAdditionalCurrentMajorsAcadPlanAcadPlan; 
                                                  currentAdditionalMajors.appendChild(opt);
                                                }
												
												for(var s=0; s < myresponse.length; s++){
                                                  var opt3 = document.createElement("option");
                                                  var currentAdditionalMajorsList = myresponse[s].ACAD_PLAN;
												                                                   																			
                                                  var currentAdditionalMajorsListSlicedValue = currentAdditionalMajorsList.slice(0, 9);
                                                  opt3.value = currentAdditionalMajorsListSlicedValue;
                                                  opt3.innerHTML = currentAdditionalMajorsListSlicedValue; 
                                                  currentAdditionalMajorsForMinor.appendChild(opt3);
                                                }
												

												if(myresponse.length >= 1){
													for(i=0;i<myresponse.length;i++){                		
														  Row1.instanceManager.addInstance();
														  Row1.instanceManager.instances[i].CurrentMajorConcentrationColumn.enabled = false;
														  Row1.instanceManager.instances[i].CurrentMajorConcentrationColumn.value = myresponse[i].CURRENT_MAJOR;
												   } 
                                                    var rowcount = Row1.instanceManager.instanceCount;
                                                    Row1.instanceManager.removeInstance(rowcount - 1);
                                                    gifModal.style.display = "none";
                                                }else if(myresponse.length === 0){
														  CurrentMajorConcentrationColumn.value = "No data available";
												}										
													$.ajax({

														   /*type: 'GET', 

														   url:"/bin/getCurrentMinors",
														  
														   data:  {
																	 userID: HiddenUserID.value 
                                                             		 //userID: 'horseylover17' 
															  },*/
														   url: window.location.origin + "/bin/fullertonProxy",
														   type: 'GET',
														   data: {
																	 path: "getCurrentMinors",
																	 userID: HiddenUserID.value 
                                                             		 //userID: 'horseylover17' 
															  },

														   dataType: 'json',

														   success: function(myresponse){

																	gifModal.style.display = "none";
																	var HiddenExclusionArr = document.querySelector(".checkMinorToMajor select");

																	if(myresponse.length >= 1){               

																		for (var m = 0;m<myresponse.length;m++){
																				valueExclusionArr.push(myresponse[m].Acad_Plan+"-min");
																		}
																			
																		gifModal.style.display = "none";
																	}
																	//console.log("lenght   ",valueExclusionArr.length);
																	for (var o in valueExclusionArr  ) {																	
																		console.log("abcbc ",valueExclusionArr[o]);                                                                     	
                                                                      	var opt1 = document.createElement("option");                                                                       								          
																		var minorAcadPlan = valueExclusionArr[o];
                                                                        opt1.value = valueExclusionArr[o];                                                                        
                                                                        opt1.innerHTML = valueExclusionArr[o]; 
                                                                        HiddenExclusionArr.appendChild(opt1);
																	}
                                                             	
															}
													});
											}			

										});
								}
							});

						}
					}); // end 1st ajax  
							
					  
					
					
				}else{
								showErrorModal("Alert!","Please enter a valid CWID, starts with 8 and should be of 9 digits");
								gifModal.style.display = "none";
						}
						
		}
	}
	
}
        }
	}
}
/**
 * @function major_minor_change_major_minor_change.generated_StudentFirstName_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
major_minor_change_major_minor_change.generated_StudentFirstName_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.enabled = false;
        }
	}
}
/**
 * @function major_minor_change_major_minor_change.generated_StudentLastName_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
major_minor_change_major_minor_change.generated_StudentLastName_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.enabled = false;
        }
	}
}
/**
 * @function major_minor_change_major_minor_change.generated_StudentMiddleName_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
major_minor_change_major_minor_change.generated_StudentMiddleName_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.enabled = false;
        }
	}
}
/**
 * @function major_minor_change_major_minor_change.generated_StudentPhone_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
major_minor_change_major_minor_change.generated_StudentPhone_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.enabled = false;
        }
	}
}
/**
 * @function major_minor_change_major_minor_change.generated_StudentEmail_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
major_minor_change_major_minor_change.generated_StudentEmail_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.enabled = false;
        }
	}
}
/**
 * @function major_minor_change_major_minor_change.generated_StudentInformationTabCurrentMajor_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
major_minor_change_major_minor_change.generated_StudentInformationTabCurrentMajor_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.enabled = false;
        }
	}
}
/**
 * @function major_minor_change_major_minor_change.generated_CatalogYear_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
major_minor_change_major_minor_change.generated_CatalogYear_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.enabled = false;
        }
	}
}
/**
 * @function major_minor_change_major_minor_change.generated_HiddenCurrentAdditionalMajorListwith9Chars_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
major_minor_change_major_minor_change.generated_HiddenCurrentAdditionalMajorListwith9Chars_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.visible = false;
        }
	}
}
/**
 * @function major_minor_change_major_minor_change.generated_HiddenMinorToMajorCheck_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
major_minor_change_major_minor_change.generated_HiddenMinorToMajorCheck_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.visible = false;
        }
	}
}
/**
 * @function major_minor_change_major_minor_change.generated_HiddenCurrentAdditionalMajor_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
major_minor_change_major_minor_change.generated_HiddenCurrentAdditionalMajor_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.visible = false;
        }
	}
}
/**
 * @function major_minor_change_major_minor_change.generated_CurrentMajorToNewMajorCHK_valueCommit0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
major_minor_change_major_minor_change.generated_CurrentMajorToNewMajorCHK_valueCommit0 = function (scope) {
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
 * @function major_minor_change_major_minor_change.generated_CurrentMajorToNewMajorCHK_valueCommit1
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
major_minor_change_major_minor_change.generated_CurrentMajorToNewMajorCHK_valueCommit1 = function (scope) {
    with(this) {
        with(scope) {
            
if(StageIndicator.value === null){
    var gifModal = document.getElementById('gifModal');
    gifModal.style.display = "block";
  
	if(ChangeCurrentMajorToNewMajorSignaturePanel.visible === false){
   
		var userId = HiddenUserID.value;
        if(this.value !== null){
            
				CurrentMajor.value = HiddenCurrentMajor.value;
          		CurrentMajorAcadPlanCode.value = HiddenCurrentMajorAcadCode.value;				
          
				$.ajax({

					/*type: 'GET', 

					url:"/bin/getAllMajors",

				   data:  {
							 //AcadProg: 'UGD'         		 
					  },*/
					url: window.location.origin + "/bin/fullertonProxy",
					type: 'GET',
					data: {
					    path: "getAllMajors"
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
									 // console.log("values are="+opt.value);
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
 * @function major_minor_change_major_minor_change.generated_CurrentMajor_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
major_minor_change_major_minor_change.generated_CurrentMajor_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.enabled = false;
        }
	}
}
/**
 * @function major_minor_change_major_minor_change.generated_NewMajor_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
major_minor_change_major_minor_change.generated_NewMajor_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.enabled = false;
        }
	}
}
/**
 * @function major_minor_change_major_minor_change.generated_NewMajor_valueCommit0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
major_minor_change_major_minor_change.generated_NewMajor_valueCommit0 = function (scope) {
    with(this) {
        with(scope) {
            if(StageIndicator.value === null){
    var gifModal = document.getElementById('gifModal');
    gifModal.style.display = "block";	
	var program = this.value;    
  
  	var that = this;
  	var hiddenNewMajorCodeForValidation;
  	var currentAdditionalMajorToNewMajorValidationFlag = false;
	var dropMinorAcadPlanSlicedValue;
	var changedToNewAcadPlanSlicedValue;
	var hiddenNewMajorCodeForValidationSlicedValue;
	
	if(CurrentMajorToNewMajorCHK.value == "1" && DropMinorCHK.value == "1"){
			var dropMinorAcadPlanValue = DropMinorAcadPlan.value;
			dropMinorAcadPlanSlicedValue = dropMinorAcadPlanValue.slice(0, 6);
	}
	if(CurrentMajorToNewMajorCHK.value == "1" && ChangeMinorCHK.value == "1"){
			var changedToNewAcadPlanValue = ChangeCurrentMinorAcadPlan.value;
			changedToNewAcadPlanSlicedValue = changedToNewAcadPlanValue.slice(0, 6);
	}
  
  	if(ChangeCurrentMajorToNewMajorSignaturePanel.visible === false){
      
      if(this.value !== "Select Major/Concentration"){      
      
            $.ajax({

                  /*type: 'GET', 

                  url:"/bin/getAllMajorsCode",

                 data:  {					 
                           TrnscrDescr: program
                    },*/
                  url: window.location.origin + "/bin/fullertonProxy",
                  type: 'GET',
                  data: {
                           path: "getAllMajorsCode",
                           TrnscrDescr: program
                    },

                  dataType: 'json',

                  success: function(myresponse){
                          if(myresponse.length >= 1){
                                HiddenMinorToMajorCheckAcadPlan.value =  myresponse[0].ACAD_PLAN; 
                            	hiddenNewMajorCodeForValidation = HiddenMinorToMajorCheckAcadPlan.value; 
                            	hiddenNewMajorCodeForValidationSlicedValue = hiddenNewMajorCodeForValidation.slice(0,6);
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
						
						  for(var i=1;i<currentCourseTypeAcadPlanList.length; i++){							 
							  var allCourseTypes = currentCourseTypeAcadPlanList.options[i].value; 
							  
							  if(allCourseTypes.includes("maj")){									
									var allCourseTypesAfterSliceMaj = allCourseTypes.slice(0, 6);									
									if(allCourseTypesAfterSliceMaj == newMajorCodeAfterSlice){
										isPromptNeededMaj = true;											
										
									}
							  }
							  else if(allCourseTypes.includes("add")){									
									var allCourseTypesAfterSliceAdd = allCourseTypes.slice(0, 6);									
									if(allCourseTypesAfterSliceAdd == newMajorCodeAfterSlice){
										isPromptNeededAdd = true;											
										
									}
							  }
							  else if(allCourseTypes.includes("min")){									
									var allCourseTypesAfterSliceMin = allCourseTypes.slice(0, 6);									
									if(allCourseTypesAfterSliceMin == newMajorCodeAfterSlice){
										isPromptNeededMin = true;											
										
									}
							  }
						  }
                    	  
                    	  if(ChangeAdditionalMajorCHK.value == "1"){
                            	var currentAdditionalMajor = ChangeAdditionalCurrentMajorAcadCode.value;
                            	currentAdditionalMajorSlicedValue = currentAdditionalMajor.slice(0, 9);
                            	
                          }
						  if(CurrentMajorAcadPlanCode.value === "26ARTSUBA" && HiddenMinorToMajorCheckAcadPlan.value === "26ARTSUBFA"){
									artBFAFlag = true;											
										
						  }
                    	  if(currentAdditionalMajorSlicedValue == hiddenNewMajorCodeForValidation){
                            	currentAdditionalMajorToNewMajorValidationFlag = true;
                          }
						  
						  if((dropMinorAcadPlanSlicedValue || changedToNewAcadPlanSlicedValue) == hiddenNewMajorCodeForValidationSlicedValue){
								currentMinorToNewMajorValidationFlag = true;
						  }	
                    
                    	  //********************Validation for Chemistry BA & BS********************
                    	  var chemistryFlag = false;
                    	  if((CurrentMajorAcadPlanCode.value == "66CHEMUBS") && (HiddenMinorToMajorCheckAcadPlan.value == "66CHEMUBA")){ 
                              chemistryFlag = true; 
                          } 

                          else if((CurrentMajorAcadPlanCode.value == "66CHEMUBA") && (HiddenMinorToMajorCheckAcadPlan.value == "66CHEMUBS")){
                              chemistryFlag = true; 
                          }
						  //********************Validation for Chemistry BA & BS********************
                    	 
                    	  if(isPromptNeededMaj === true && that.value !== "Select Major/Concentration" && artBFAFlag === false && chemistryFlag === false){
							  that.value = "Select Major/Concentration"; 
                              showErrorModal("Alert!","Your current major/concentration is same as the new major/concentration");                              
                              NewMajorAcadPlanCode.value = null;
                              //alert("value matched");
                          }
                    	  else if((isPromptNeededAdd === true && that.value !== "Select Major/Concentration") && (that.value != ChangeAdditionalCurrentMajor.value) && DropSecondMajorCHK.value === null && currentAdditionalMajorToNewMajorValidationFlag === false){
							  that.value = "Select Major/Concentration"; 
                              showErrorModal("Alert!","Your current additional major/concentration(s) is same as the new major/concentration");
                              NewMajorAcadPlanCode.value = null;
                              //alert("value matched");
                          }
						  else if(that.value === AddSecondMajor.value && AddSecondMajor.value !== "Select Major/Concentration"){
								showErrorModal("Alert!","Your current major/concentration is same as the new additional major/concentration");
								that.value = "Select Major/Concentration"; 
								AddSecondMajorAcadCode.value = null;
						  }
						  else if(that.value === ChangeAdditionalNewMajor.value && ChangeAdditionalNewMajor.value !== "Select Major/Concentration"){
								showErrorModal("Alert!","Your current major/concentration is same as the new changed additional major/concentration");
								that.value = "Select Major/Concentration"; 
								AddSecondMajorAcadCode.value = null;
						  }
						  else if(isPromptNeededMin === true && that.value !== "Select Major/Concentration" && currentMinorToNewMajorValidationFlag === false){
							showErrorModal("Alert!","Please drop the minor before making this selection");
							that.value = "Select Major/Concentration"; 
							NewMajorAcadPlanCode.value = null;
							//alert("value matched");
						 }
						  else{
                              if(myresponse.length >= 1){
                                NewMajorAcadPlanCode.value = myresponse[0].ACAD_PLAN;
                              } 

                          $.ajax({

                                  /*type: 'GET', 

                                  url:"/bin/getChairDetails",

                                 data:  {					 
                                           Program: program
                                    },*/
                                  url: window.location.origin + "/bin/fullertonProxy",
                                  type: 'GET',
                                  data: {
                                           path: "getChairDetails",
                                           Program: program
                                    },

                                  dataType: 'json',

                                  success: function(myresponse){
                                          if(myresponse.length >= 1){
                                                  HiddenChairEmailNewMajor.value = myresponse[0].CHAIR_EMAIL;
                                                  HiddenChairUserIDNewMajor.value = myresponse[0].CHAIR_USERID;
                                                  HiddenChairNameNewMajor.value = myresponse[0].CHAIR_EMPNAME;
                                                  HiddenDepartmentNameNewMajor.value = myresponse[0].DEPTNAME;
                                                  HiddenDpartmentIDNewMajor.value = myresponse[0].DEPTID;
                                            	  HiddenCollegeCodeNewMajor.value = myresponse[0].FUL_COLLEGE;
                                            if(program == "Urban Learning, BA."){
                                              HiddenChairEmailNewMajor.value = "clewischiu@FULLERTON.EDU";
                                              HiddenChairUserIDNewMajor.value = "clewischiu";
                                              HiddenChairNameNewMajor.value = "Calli Lewis Chiu";
                                            }
                                          }
                                          gifModal.style.display = "none";
                                  }
                          }); // end 1st ajax	
						}
                          gifModal.style.display = "none";
                  }
              }); // end 2nd ajax	
		}else{
          	gifModal.style.display = "none";
        }
      gifModal.style.display = "none";
    }
}



        }
	}
}
/**
 * @function major_minor_change_major_minor_change.generated_CurrentMajorAcadPlanCode_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
major_minor_change_major_minor_change.generated_CurrentMajorAcadPlanCode_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.enabled = false;
        }
	}
}
/**
 * @function major_minor_change_major_minor_change.generated_NewMajorAcadPlanCode_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
major_minor_change_major_minor_change.generated_NewMajorAcadPlanCode_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.enabled = false;
        }
	}
}
/**
 * @function major_minor_change_major_minor_change.generated_DepartmentSignatureNewMajorConcentrationCHK_valueCommit0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
major_minor_change_major_minor_change.generated_DepartmentSignatureNewMajorConcentrationCHK_valueCommit0 = function (scope) {
    with(this) {
        with(scope) {
             if(this.value == 1){
    
   DepartmentSignNewMajor.enabled = false;    
   DepartmentNameNewMajor.value = HiddenDepartmentNameNewMajor.value;
   
   if (DepartmentNewMajorDate.value === null) {
     /*var dateString = new Date().toLocaleString("en-US", {
                      timeZone: (Intl.DateTimeFormat().resolvedOptions().timeZone)
                  }).replace(/[^ -~]/g, '');
                  var dateObject = new Date(dateString);
                  var curyear = dateObject.getFullYear();
                  var curyearMonth = dateObject.getMonth() + 1;
                  var curyearDay = dateObject.getDate();
                  var d = (curyear + "-" + curyearMonth + "-" + curyearDay);
                  DepartmentNewMajorDate.value = d;*/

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
 * @function major_minor_change_major_minor_change.generated_DepartmentSignatureNewMajorConcentrationCHK_valueCommit1
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
major_minor_change_major_minor_change.generated_DepartmentSignatureNewMajorConcentrationCHK_valueCommit1 = function (scope) {
    with(this) {
        with(scope) {
            if(StageIndicator.value == "ToChairNewMajor"){
  if(this.value == "1"){

     $.ajax({

       type: 'GET', 

       url:"/bin/getLoggedUserDetails",

       dataType: 'json',

       success: function(myresponse){
                     
           DepartmentSignNewMajor.value = myresponse.userName;
 		   NewMajorSignatureApprovedBy.value = myresponse.userName;
       }
    });
  }
}

        }
	}
}
/**
 * @function major_minor_change_major_minor_change.generated_DepartmentNewMajorDate_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
major_minor_change_major_minor_change.generated_DepartmentNewMajorDate_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.enabled = false;
        }
	}
}
/**
 * @function major_minor_change_major_minor_change.generated_CurrentMajorConcentrationColumn_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
major_minor_change_major_minor_change.generated_CurrentMajorConcentrationColumn_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.enabled = false;
        }
	}
}
/**
 * @function major_minor_change_major_minor_change.generated_AddSecondMajorCHK_valueCommit0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
major_minor_change_major_minor_change.generated_AddSecondMajorCHK_valueCommit0 = function (scope) {
    with(this) {
        with(scope) {
            if(StageIndicator.value === null){

	var gifModal = document.getElementById('gifModal');
	gifModal.style.display = "block";


  var acadProg = HiddenAcadProg.value;
  var acadPlanType = HiddenAcadPlanType.value;

  if(this.value !== null){
    ChangeAdditionalMajorCHK.value = null;
    AddSecondMajor.enabled = true;       

    $.ajax({

      /*type: 'GET', 

      url:"/bin/getAllAdditionalMajors",

      data:  {
        AcadProg: 'UGD' 
        
      },*/
      url: window.location.origin + "/bin/fullertonProxy",
      type: 'GET',
      data: {
        path: "getAllAdditionalMajors",
        AcadProg: 'UGD' 
        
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
    gifModal.style.display = "none";
    AddSecondMajorAcadCode.value = null;
    AddSecondMajor.value = "Select Major/Concentration";
    AddSecondMajor.enabled = false;
  }
}

        }
	}
}
/**
 * @function major_minor_change_major_minor_change.generated_AddSecondMajor_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
major_minor_change_major_minor_change.generated_AddSecondMajor_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.enabled = false;
        }
	}
}
/**
 * @function major_minor_change_major_minor_change.generated_AddSecondMajor_valueCommit0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
major_minor_change_major_minor_change.generated_AddSecondMajor_valueCommit0 = function (scope) {
    with(this) {
        with(scope) {
            if(StageIndicator.value === null){
    var gifModal = document.getElementById('gifModal');
    gifModal.style.display = "block";
	var that = this;
	var program = this.value;
	var hiddenNewAdditionalMajorForValidationSlicedValue;
	var dropMinorAcadPlanSlicedValue;
	var changedToNewAcadPlanSlicedValue;
	
	if(AddSecondMajorCHK.value == "1" && DropMinorCHK.value == "1"){
			var dropMinorAcadPlanValue = DropMinorAcadPlan.value;
			dropMinorAcadPlanSlicedValue = dropMinorAcadPlanValue.slice(0, 6);
	}
	if(AddSecondMajorCHK.value == "1" && ChangeMinorCHK.value == "1"){
			var changedToNewAcadPlanValue = ChangeCurrentMinorAcadPlan.value;
			changedToNewAcadPlanSlicedValue = changedToNewAcadPlanValue.slice(0, 6);
	}
	
	if(ChangeCurrentMajorToNewMajorSignaturePanel.visible === false){
		
      if(this.value !== "Select Major/Concentration"){

				$.ajax({

					/*type: 'GET', 

					url:"/bin/getAllAdditionalMajorsCode",

				    data:  {					
							 TrnscrDescr: program
					  },*/
					url: window.location.origin + "/bin/fullertonProxy",
					type: 'GET',
					data: {
							 path: "getAllAdditionalMajorsCode",
							 TrnscrDescr: program
					  },

					dataType: 'json',

					success: function(myresponse){
						 if(myresponse.length >= 1){
                           HiddenNewAdditionalMajorConcentrationAcadPlanForMinor.value =  myresponse[0].ACAD_PLAN;						   
                           var hiddenNewAdditionalMajorForValidation = HiddenNewAdditionalMajorConcentrationAcadPlanForMinor.value; 
                           hiddenNewAdditionalMajorForValidationSlicedValue = hiddenNewAdditionalMajorForValidation.slice(0,6);
                           HiddenNewAdditionalMajorAcadPlanForValidation.value = hiddenNewAdditionalMajorForValidationSlicedValue;
                         }
						
						var isPromptNeededMaj = false;
						var isPromptNeededAdd = false;
						var isPromptNeededMin = false;
						var currentMinorToNewAdditionalMajorValidationFlag = false;
						var currentMinorAcadPlanList = document.querySelector(".checkMinorToMajor select");						
						var additionalNewMajorCode = HiddenNewAdditionalMajorConcentrationAcadPlanForMinor.value; 						
						var additionalNewMajorCodeAfterSlice = additionalNewMajorCode.slice(0, 6);
						
                        for(var i=1;i<currentMinorAcadPlanList.length; i++){							 
							  var allCourseTypes = currentMinorAcadPlanList.options[i].value; 
							  
							  if(allCourseTypes.includes("maj") && CurrentMajorToNewMajorCHK.value === null){									
									var allCourseTypesAfterSliceMaj = allCourseTypes.slice(0, 6);									
									if(allCourseTypesAfterSliceMaj == additionalNewMajorCodeAfterSlice){
										isPromptNeededMaj = true;											
										
									}
							  } 
							  if(allCourseTypes.includes("add")){									
									var allCourseTypesAfterSliceAdd = allCourseTypes.slice(0, 6);									
									if(allCourseTypesAfterSliceAdd == additionalNewMajorCodeAfterSlice){
										isPromptNeededAdd = true;											
										
									}
							  }
							  else if(allCourseTypes.includes("min")){									
									var allCourseTypesAfterSliceMin = allCourseTypes.slice(0, 6);									
									if(allCourseTypesAfterSliceMin == additionalNewMajorCodeAfterSlice){
										isPromptNeededMin = true;											
										
									}
							  }
						}
						
					if((dropMinorAcadPlanSlicedValue || changedToNewAcadPlanSlicedValue) == hiddenNewAdditionalMajorForValidationSlicedValue){
							currentMinorToNewAdditionalMajorValidationFlag = true;
					  }
						
						
					  
                     if(isPromptNeededMaj === true && that.value !== "Select Major/Concentration"){
							showErrorModal("Alert!","Your current major/concentration is same as the new additional major/concentration");
							that.value = "Select Major/Concentration"; 
							AddSecondMajorAcadCode.value = null;
                        //alert("value matched");
                      }
                      
                      if(that.value === NewMajor.value){
                        	showErrorModal("Alert!","Your current major/concentration is same as the new additional major/concentration");
							that.value = "Select Major/Concentration"; 
							AddSecondMajorAcadCode.value = null;
                      }
					  else if(isPromptNeededAdd === true && that.value !== "Select Major/Concentration"){
							showErrorModal("Alert!","Your current additional major/concentrations is same as the new additional major/concentration");
							that.value = "Select Major/Concentration"; 
							AddSecondMajorAcadCode.value = null;
                        //alert("value matched");
                      }
					 else if(isPromptNeededMin === true && that.value !== "Select Major/Concentration" && currentMinorToNewAdditionalMajorValidationFlag === false){
							showErrorModal("Alert!","Please drop the minor before making this selection");
							that.value = "Select Major/Concentration"; 
							AddSecondMajorAcadCode.value = null;
                        //alert("value matched");
                      }	  
					  else{
                        if(myresponse.length >= 1){
                          AddSecondMajorAcadCode.value = myresponse[0].ACAD_PLAN;
                        }	
							

						$.ajax({

							/*type: 'GET', 

							url:"/bin/getChairDetails",

						   data:  {                      
									 Program: program
							  },*/
							url: window.location.origin + "/bin/fullertonProxy",
							type: 'GET',
							data: {
									 path: "getChairDetails",
									 Program: program
							  },

							dataType: 'json',

							success: function(myresponse){
									if(myresponse.length >= 0){
										gifModal.style.display = "none";              	

										HiddenChairEmailSecondMajor.value = myresponse[0].CHAIR_EMAIL;
										HiddenChairUserIDSecondMajor.value = myresponse[0].CHAIR_USERID;
										HiddenChairNameSecondMajor.value = myresponse[0].CHAIR_EMPNAME;
										HiddenDepartmentNameSecondMajor.value = myresponse[0].DEPTNAME;
										HiddenDepartmentIDSecondMajor.value = myresponse[0].DEPTID; 
                                        HiddenCollegeCodeSecondMajor.value = myresponse[0].FUL_COLLEGE;
                                      if(program == "Urban Learning, BA."){
                                        HiddenChairEmailSecondMajor.value = "clewischiu@FULLERTON.EDU";
										HiddenChairUserIDSecondMajor.value = "clewischiu";
										HiddenChairNameSecondMajor.value = "Calli Lewis Chiu";
                                      }
									}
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
 * @function major_minor_change_major_minor_change.generated_AddSecondMajorAcadCode_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
major_minor_change_major_minor_change.generated_AddSecondMajorAcadCode_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.enabled = false;
        }
	}
}
/**
 * @function major_minor_change_major_minor_change.generated_ChangeAdditionalMajorCHK_valueCommit0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
major_minor_change_major_minor_change.generated_ChangeAdditionalMajorCHK_valueCommit0 = function (scope) {
    with(this) {
        with(scope) {
            if(StageIndicator.value === null){

	  var gifModal = document.getElementById('gifModal');
	  gifModal.style.display = "block";

	  var userId = HiddenUserID.value;
	  //var userId = 'sachin_k';
  
     //sachin_k

	  if(this.value !== null){
        	AddSecondMajorCHK.value = null;
        	ChangeAdditionalCurrentMajor.enabled = true;
        	ChangeAdditionalNewMajor.enabled = true;
        

            $.ajax({

              /*type: 'GET', 

              url:"/bin/getCurrentAdditionalMajor",

              data:  {
                userID: userId 

              },*/
              url: window.location.origin + "/bin/fullertonProxy",
              type: 'GET',
              data: {
                path: "getCurrentAdditionalMajor",
                userID: userId 

              },

              dataType: 'json',

              success: function(myresponse){

                gifModal.style.display = "none"; 

					if(myresponse.length >= 1){

					  var currentAdditionalMajor = document.querySelector(".currentAddtionalMajor-list select");

					  var length = currentAdditionalMajor.options.length;					
					  for (var i = length; i > 0; i--) {
						currentAdditionalMajor.options[i] = null;
					  } 
					  for(var p=0; p < myresponse.length; p++){
						var opt3 = document.createElement("option");
						opt3.value = myresponse[p].CURRENT_MAJOR;
						//alert("values are="+opt3.value);
						opt3.innerHTML = myresponse[p].CURRENT_MAJOR; 
						currentAdditionalMajor.appendChild(opt3);
					  }        
									  

						$.ajax({

							  /*type: 'GET', 

							  url:"/bin/getAllAdditionalMajors",

							  data:  {
								AcadProg: 'UGD' 

							  },*/
							  url: window.location.origin + "/bin/fullertonProxy",
							  type: 'GET',
							  data: {
								path: "getAllAdditionalMajors",
								AcadProg: 'UGD' 

							  },

							  dataType: 'json',

							  success: function(myresponse){

									gifModal.style.display = "none";

									if(myresponse.length >= 1){

											var additionalMajorList = document.querySelector(".newAdditionalMajor-list1 select");
											var length = additionalMajorList.options.length;					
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
						
							showErrorModal("Alert !", "You have not enrolled for additional major/concentration. Please add additional major/concentration first");
                      		ChangeAdditionalCurrentMajor.enabled = false;
                      		ChangeAdditionalNewMajor.enabled = false;
                      		ChangeAdditionalCurrentMajorAcadCode.enabled = false;
                      		ChangeAdditionalNewMajorAcadCode.enabled = false;
					}
                }
            });
	  }else{
		gifModal.style.display = "none";
        ChangeAdditionalCurrentMajor.enabled = false;
        ChangeAdditionalCurrentMajor.value = "Select Major/Concentration";
        ChangeAdditionalNewMajor.enabled = false;
        ChangeAdditionalNewMajor.value = "Select Major/Concentration";
        ChangeAdditionalCurrentMajorAcadCode.value = null;
        ChangeAdditionalNewMajorAcadCode.value = null;
        ChangeAdditionalCurrentMajorAcadCode.value = null;        
		
	  }
}


        }
	}
}
/**
 * @function major_minor_change_major_minor_change.generated_ChangeAdditionalCurrentMajor_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
major_minor_change_major_minor_change.generated_ChangeAdditionalCurrentMajor_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.enabled = false;
        }
	}
}
/**
 * @function major_minor_change_major_minor_change.generated_ChangeAdditionalCurrentMajor_valueCommit0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
major_minor_change_major_minor_change.generated_ChangeAdditionalCurrentMajor_valueCommit0 = function (scope) {
    with(this) {
        with(scope) {
            if(StageIndicator.value === null){
    var gifModal = document.getElementById('gifModal');
    gifModal.style.display = "block";	
	if(ChangeCurrentMajorToNewMajorSignaturePanel.visible === false){
		
		if(this.value !== "Select Major/Concentration"){
			$.ajax({

					/*type: 'GET', 

					url:"/bin/getCurrentAdditionalMajorsCode",

				   data:  {
							 userID: HiddenUserID.value,
							 TrnscrDescr: this.value
					  },*/
					url: window.location.origin + "/bin/fullertonProxy",
					type: 'GET',
					data: {
							 path: "getCurrentAdditionalMajorsCode",
							 userID: HiddenUserID.value,
							 TrnscrDescr: this.value
					  },

					dataType: 'json',

					success: function(myresponse){
							if(myresponse.length >= 1){
									ChangeAdditionalCurrentMajorAcadCode.value = myresponse[0].ACAD_PLAN;
							}
							gifModal.style.display = "none";
					}
				}); // end 1st ajax	
		}
	}
}
gifModal.style.display = "none";
        }
	}
}
/**
 * @function major_minor_change_major_minor_change.generated_ChangeAdditionalNewMajor_valueCommit0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
major_minor_change_major_minor_change.generated_ChangeAdditionalNewMajor_valueCommit0 = function (scope) {
    with(this) {
        with(scope) {
            	if(StageIndicator.value === null){
		var gifModal = document.getElementById('gifModal');
		gifModal.style.display = "block";	
	  
		var descr = this.value;      
      	var that = this;
		var hiddenChangeAdditionalMajorForValidationSlicedValue;
		var dropMinorAcadPlanSlicedValue;
		var changedToNewAcadPlanSlicedValue;
		
		if(ChangeAdditionalMajorCHK.value == "1" && DropMinorCHK.value == "1"){
				var dropMinorAcadPlanValue = DropMinorAcadPlan.value;
				dropMinorAcadPlanSlicedValue = dropMinorAcadPlanValue.slice(0, 6);
		}
		if(ChangeAdditionalMajorCHK.value == "1" && ChangeMinorCHK.value == "1"){
				var changedToNewAcadPlanValue = ChangeCurrentMinorAcadPlan.value;
				changedToNewAcadPlanSlicedValue = changedToNewAcadPlanValue.slice(0, 6);
		}
		
		if(ChangeCurrentMajorToNewMajorSignaturePanel.visible === false){
			
			if(this.value !== "Select Major/Concentration"){
				
					$.ajax({

							/*type: 'GET', 

							url:"/bin/getAllAdditionalMajorsCode",

						    data:  {

									 TrnscrDescr: descr
							  },*/
							url: window.location.origin + "/bin/fullertonProxy",
							type: 'GET',
							data: {
									 path: "getAllAdditionalMajorsCode",
									 TrnscrDescr: descr
							  },

							dataType: 'json',

							success: function(myresponse){
										   if(myresponse.length >= 1){

											 HiddenNewAdditionalAcadPlan.value = myresponse[0].ACAD_PLAN;
												                 
                                             var hiddenChangeAdditionalMajorForValidation = HiddenNewAdditionalAcadPlan.value; 
                                             hiddenChangeAdditionalMajorForValidationSlicedValue = hiddenChangeAdditionalMajorForValidation.slice(0,6);
                                             HiddenChangeAdditionalMajorAcadPlanForValidation.value = hiddenChangeAdditionalMajorForValidationSlicedValue;
										}
										gifModal.style.display = "none";

										var isPromptNeededMaj = false;
										var isPromptNeededAdd = false;
										var isPromptNeededMin = false;
										var currentMinorToChangedAdditionalMajorValidationFlag = false;
										var currentMinorAcadPlanList = document.querySelector(".checkMinorToMajor select");						
										var additionalNewMajorCode = HiddenNewAdditionalAcadPlan.value; 						
										var additionalNewMajorCodeAfterSlice = additionalNewMajorCode.slice(0, 6);
										
										for(var i=1;i<currentMinorAcadPlanList.length; i++){							 
											  var allCourseTypes = currentMinorAcadPlanList.options[i].value; 
											  
											 if(allCourseTypes.includes("maj") && CurrentMajorToNewMajorCHK.value === null){														
													var allCourseTypesAfterSliceMaj = allCourseTypes.slice(0, 6);									
													if(allCourseTypesAfterSliceMaj == additionalNewMajorCodeAfterSlice){													
														isPromptNeededMaj = true;											
														
													}
											  }
											  if(allCourseTypes.includes("add")){														
													var allCourseTypesAfterSliceAdd = allCourseTypes.slice(0, 6);									
													if(allCourseTypesAfterSliceAdd == additionalNewMajorCodeAfterSlice){														
														isPromptNeededAdd = true;											
														
													}
											  }
											  else if(allCourseTypes.includes("min")){													
													var allCourseTypesAfterSliceMin = allCourseTypes.slice(0, 6);									
													if(allCourseTypesAfterSliceMin == additionalNewMajorCodeAfterSlice){														
														isPromptNeededMin = true;											
														
													}
											  }
										}
										
									if((dropMinorAcadPlanSlicedValue || changedToNewAcadPlanSlicedValue) == hiddenChangeAdditionalMajorForValidationSlicedValue){
											currentMinorToChangedAdditionalMajorValidationFlag = true;
									}	
										
										
									  
									 if(isPromptNeededMaj === true && that.value !== "Select Major/Concentration"){
                                        	that.value = "Select Major/Concentration"; 
											ChangeAdditionalNewMajorAcadCode.value = null;
											showErrorModal("Alert!","Your current major is same as the new additional major/concentration");
											
										//alert("value matched");
									  }
                              
                              		  if(that.value === NewMajor.value){
                                          that.value = "Select Major/Concentration"; 
                                          ChangeAdditionalNewMajorAcadCode.value = null;
                                          showErrorModal("Alert!","Your current major/concentration is same as the new additional major/concentration");
                                          
                                      }
									  else if(isPromptNeededAdd === true && that.value !== "Select Major/Concentration"){
                                        	that.value = "Select Major/Concentration"; 
											ChangeAdditionalNewMajorAcadCode.value = null;
											showErrorModal("Alert!","Your current additional major/concentration is same as the new additional major/concentration");
											
										//alert("value matched");
									  }
									 else if(isPromptNeededMin === true && that.value !== "Select Major/Concentration" && currentMinorToChangedAdditionalMajorValidationFlag === false){
                                       		that.value = "Select Major/Concentration"; 
											ChangeAdditionalNewMajorAcadCode.value = null;
											showErrorModal("Alert!","Please drop the minor before making this selection");
											
										//alert("value matched");
									  }	  	 
                              		else {
											if(myresponse.length >= 1){
												ChangeAdditionalNewMajorAcadCode.value = myresponse[0].ACAD_PLAN;
											}

                                      $.ajax({

                                          /*type: 'GET', 

                                          url:"/bin/getChairDetails",

                                          data:  {                      
                                                   Program: descr
                                            },*/
                                          url: window.location.origin + "/bin/fullertonProxy",
                                          type: 'GET',
                                          data: {
                                                   path: "getChairDetails",
                                                   Program: descr
                                            },

                                          dataType: 'json',

                                          success: function(myresponse){
                                                  if(myresponse.length >= 0){
                                                      gifModal.style.display = "none";              	

                                                      HiddenChairEmailSecondMajor.value = myresponse[0].CHAIR_EMAIL;
                                                      HiddenChairUserIDSecondMajor.value = myresponse[0].CHAIR_USERID;
                                                      HiddenChairNameSecondMajor.value = myresponse[0].CHAIR_EMPNAME;
                                                      HiddenDepartmentNameSecondMajor.value = myresponse[0].DEPTNAME;
                                                      HiddenDepartmentIDSecondMajor.value = myresponse[0].DEPTID;
                                                      HiddenCollegeCodeSecondMajor.value = myresponse[0].FUL_COLLEGE;
                                                    if(descr == "Urban Learning, BA."){
                                                      HiddenChairEmailSecondMajor.value = "clewischiu@FULLERTON.EDU";
                                                      HiddenChairUserIDSecondMajor.value = "clewischiu";
                                                      HiddenChairNameSecondMajor.value = "Calli Lewis Chiu";
                                                    }
                                                  }
										}
									}); // end 1st ajax	
								}
							}
						}); // end 1st ajax	
			
		}else{
			gifModal.style.display = "none";	
		}
	}
}

        }
	}
}
/**
 * @function major_minor_change_major_minor_change.generated_ChangeAdditionalCurrentMajorAcadCode_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
major_minor_change_major_minor_change.generated_ChangeAdditionalCurrentMajorAcadCode_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.enabled = false;
        }
	}
}
/**
 * @function major_minor_change_major_minor_change.generated_ChangeAdditionalNewMajorAcadCode_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
major_minor_change_major_minor_change.generated_ChangeAdditionalNewMajorAcadCode_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.enabled = false;
        }
	}
}
/**
 * @function major_minor_change_major_minor_change.generated_DropSecondMajorCHK_valueCommit0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
major_minor_change_major_minor_change.generated_DropSecondMajorCHK_valueCommit0 = function (scope) {
    with(this) {
        with(scope) {
            if(this.value !== null){  
    MajorToDrop.enabled = true;
  	
}else{  
    MajorToDrop.value = "Select Major/Concentration";
    MajorToDrop.enabled = false;
  	MajorToDropAcadPlanCode.value = null;
}
        }
	}
}
/**
 * @function major_minor_change_major_minor_change.generated_DropSecondMajorCHK_valueCommit1
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
major_minor_change_major_minor_change.generated_DropSecondMajorCHK_valueCommit1 = function (scope) {
    with(this) {
        with(scope) {
            if(StageIndicator.value === null){

	  var gifModal = document.getElementById('gifModal');
	  gifModal.style.display = "block";

	  var userId = HiddenUserID.value;
      //var userId = 'sachin_k';
  //sachin_k

	  if(this.value !== null){

		$.ajax({

		  /*type: 'GET', 

		  url:"/bin/getCurrentAdditionalMajor",

		  data:  {
			userID: userId 
			
		  },*/
		  url: window.location.origin + "/bin/fullertonProxy",
		  type: 'GET',
		  data: {
			path: "getCurrentAdditionalMajor",
			userID: userId 
			
		  },

		  dataType: 'json',

		  success: function(myresponse){

			gifModal.style.display = "none";

			if(myresponse.length >= 1){

			  var majorDropList = document.querySelector(".majorToDrop-list select");

			  var length = majorDropList.options.length;					// Code For Clearing Primary Degree Objectives
			  for (i = length; i > 0; i--) {
				majorDropList.options[i] = null;
			  } 
			  for(var i=0; i < myresponse.length; i++){
				var opt3 = document.createElement("option");
				opt3.value = myresponse[i].CURRENT_MAJOR;
				//alert("values are="+opt3.value);
				opt3.innerHTML = myresponse[i].CURRENT_MAJOR; 
				majorDropList.appendChild(opt3);
			  }        

			}else{						
					showErrorModal("Alert !", "You have not enrolled for additional major/concentration. Please add additional major/concentration first");
					MajorToDrop.enabled = false;
					MajorToDropAcadPlanCode.enabled = false;					
				}
		  }
		});

	  }else{
		gifModal.style.display = "none";
		
	  }
}


        }
	}
}
/**
 * @function major_minor_change_major_minor_change.generated_MajorToDrop_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
major_minor_change_major_minor_change.generated_MajorToDrop_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.enabled = false;
        }
	}
}
/**
 * @function major_minor_change_major_minor_change.generated_MajorToDrop_valueCommit0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
major_minor_change_major_minor_change.generated_MajorToDrop_valueCommit0 = function (scope) {
    with(this) {
        with(scope) {
            if(StageIndicator.value === null){
    var gifModal = document.getElementById('gifModal');
    gifModal.style.display = "block";

	var program = this.value;
  
  	if(ChangeCurrentMajorToNewMajorSignaturePanel.visible === false){
		
		if(this.value !== "Select Major/Concentration"){
      
          if(HiddenUserID.value == "crodarte"){
		  	MajorToDropAcadPlanCode.value = "42PECNUND2";
		  }
			/*if(this.value === ChangeAdditionalCurrentMajor.value && this.value !== "Select Major/Concentration"){
				showErrorModal("Alert !", "Current additional major/concentration to change and drop major/concentration cannot be same");
				this.value = "Select Major/Concentration";
				gifModal.style.display = "none";
			}else{ */

				$.ajax({

						/*type: 'GET', 

						url:"/bin/getCurrentAdditionalMajorsCode",

					   data:  {
								 userID: HiddenUserID.value,
								 TrnscrDescr: program
						  },*/
						url: window.location.origin + "/bin/fullertonProxy",
						type: 'GET',
						data: {
								 path: "getCurrentAdditionalMajorsCode",
								 userID: HiddenUserID.value,
								 TrnscrDescr: program
						  },

						dataType: 'json',

						success: function(myresponse){
								if(myresponse.length >= 1){
										MajorToDropAcadPlanCode.value = myresponse[0].ACAD_PLAN;
								}
								gifModal.style.display = "none";

						$.ajax({

							/*type: 'GET', 

							url:"/bin/getChairDetails",

						   data:  {                      
									 Program: program
							  },*/
							url: window.location.origin + "/bin/fullertonProxy",
							type: 'GET',
							data: {
									 path: "getChairDetails",
									 Program: program
							  },

							dataType: 'json',

							success: function(myresponse){
									if(myresponse.length >= 0){
										gifModal.style.display = "none";              	

										HiddenChairEmailDropMajor.value = myresponse[0].CHAIR_EMAIL;
										HiddenChairUserIDDropMajor.value = myresponse[0].CHAIR_USERID;
										HiddenChairNameDropMajor.value = myresponse[0].CHAIR_EMPNAME;
										HiddenDepartmentIDDropMajor.value = myresponse[0].DEPTNAME;
										HiddenDepartmentNameDropMajor.value = myresponse[0].DEPTID;
                                      	HiddenCollegeCodeDropMajor.value = myresponse[0].FUL_COLLEGE;
                                      if(program == "Urban Learning, BA."){
                                        HiddenChairEmailDropMajor.value = "clewischiu@FULLERTON.EDU";
										HiddenChairUserIDDropMajor.value = "clewischiu";
										HiddenChairNameDropMajor.value = "Calli Lewis Chiu";
                                      }
									}
							}
						}); // end 1st ajax	
					}
				}); // end 2nd ajax	
			}
		}else{
			gifModal.style.display = "none";
		}
	//}
}
gifModal.style.display = "none";
        }
	}
}
/**
 * @function major_minor_change_major_minor_change.generated_MajorToDropAcadPlanCode_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
major_minor_change_major_minor_change.generated_MajorToDropAcadPlanCode_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.enabled = false;
        }
	}
}
/**
 * @function major_minor_change_major_minor_change.generated_DepartmentSignatureAddSecondMajorCHK_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
major_minor_change_major_minor_change.generated_DepartmentSignatureAddSecondMajorCHK_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.enabled = false;
        }
	}
}
/**
 * @function major_minor_change_major_minor_change.generated_DepartmentSignatureAddSecondMajorCHK_valueCommit0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
major_minor_change_major_minor_change.generated_DepartmentSignatureAddSecondMajorCHK_valueCommit0 = function (scope) {
    with(this) {
        with(scope) {
            if(this.value == 1){

	DepartmentSignatureAddSecondMajor.enabled = false;
	DepartmentNameAddSecondMajor.value = HiddenDepartmentNameSecondMajor.value;
  
    if (DepartmentAddSecondMajorDate.value === null) {
      /*var dateString = new Date().toLocaleString("en-US", {
                  timeZone: (Intl.DateTimeFormat().resolvedOptions().timeZone)
              }).replace(/[^ -~]/g, '');
              var dateObject = new Date(dateString);
              var curyear = dateObject.getFullYear();
              var curyearMonth = dateObject.getMonth() + 1;
              var curyearDay = dateObject.getDate();
              var d = (curyear + "-" + curyearMonth + "-" + curyearDay);
              DepartmentAddSecondMajorDate.value = d;*/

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
 * @function major_minor_change_major_minor_change.generated_DepartmentSignatureAddSecondMajorCHK_valueCommit1
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
major_minor_change_major_minor_change.generated_DepartmentSignatureAddSecondMajorCHK_valueCommit1 = function (scope) {
    with(this) {
        with(scope) {
            if(StageIndicator.value == "ToChairSecondMajor"){
  if(this.value == "1"){

     $.ajax({

       type: 'GET', 

       url:"/bin/getLoggedUserDetails",

       dataType: 'json',

       success: function(myresponse){
	   
		   DepartmentSignatureAddSecondMajor.value = myresponse.userName;
		   AdditionalMajorSignatureApprovedBy.value = myresponse.userName;
       }
    });
  }
}
        }
	}
}
/**
 * @function major_minor_change_major_minor_change.generated_DepartmentSignatureAddSecondMajor_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
major_minor_change_major_minor_change.generated_DepartmentSignatureAddSecondMajor_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.enabled = false;
        }
	}
}
/**
 * @function major_minor_change_major_minor_change.generated_DepartmentAddSecondMajorDate_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
major_minor_change_major_minor_change.generated_DepartmentAddSecondMajorDate_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.enabled = false;
        }
	}
}
/**
 * @function major_minor_change_major_minor_change.generated_DeclareMinorCHK_valueCommit0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
major_minor_change_major_minor_change.generated_DeclareMinorCHK_valueCommit0 = function (scope) {
    with(this) {
        with(scope) {
            if(StageIndicator.value === null){
    var gifModal = document.getElementById('gifModal');
    gifModal.style.display = "block";

        if(this.value !== null){	
          FirstCode.value = DeclareMinorAcadPlan.value;
          DeclareMinor.enabled = true;
          AddSecondOrThirdMinorCHK.value = null;
          DropMinorCHK.value = null;
          ChangeMinorCHK.value = null;

            $.ajax({

                /*type: 'GET', 

                url:"/bin/getAllMinorsUpdated",*/
                url: window.location.origin + "/bin/fullertonProxy",
                type: 'GET',
                data: {
                    path: "getAllMinorsUpdated"
                },

                dataType: 'json',

                success: function(myresponse){

                        gifModal.style.display = "none";

                        if(myresponse.length >= 1){                 

                            var declareMinorList = document.querySelector(".declareMinor-list select");

                            var length = declareMinorList.options.length;					
                            for (i = length; i > 0; i--) {
                              declareMinorList.options[i] = null;
                            } 
                            for(var i=0; i < myresponse.length; i++){
                              var opt = document.createElement("option");
                              opt.value = myresponse[i].All_minors;
                              //alert("values are="+opt.value);
                              opt.innerHTML = myresponse[i].All_minors; 
                              declareMinorList.appendChild(opt);
                            }                                                                           	                  
                        }
						
						$.ajax({

							/*type: 'GET', 

							url:"/bin/getCurrentMinors",
						  
						   data:  {
									 userID: HiddenUserID.value                    
							  },*/
							url: window.location.origin + "/bin/fullertonProxy",
							type: 'GET',
							data: {
									 path: "getCurrentMinors",
									 userID: HiddenUserID.value                    
							  },

							dataType: 'json',

							success: function(myresponse){

									gifModal.style.display = "none";

									if(myresponse.length >= 1){                 

										var currentMinorAcadPlanList = document.querySelector(".HiddenCurrentMinorList select");

										var length = currentMinorAcadPlanList.options.length;					
										for (i = length; i > 0; i--) {
										  currentMinorAcadPlanList.options[i] = null;
										} 
										for(var i=0; i < myresponse.length; i++){
										  var opt = document.createElement("option");
										  opt.value = myresponse[i].Acad_Plan;
										  //alert("values are="+opt.value);
										  opt.innerHTML = myresponse[i].Acad_Plan; 
										  currentMinorAcadPlanList.appendChild(opt);
										} 
									  
									  gifModal.style.display = "none";
									}/*else{
											showErrorModal("Alert !", "You have not enrolled for any minor");
									}*/
								}
						}); 
                    }
                });

        }else{
            gifModal.style.display = "none";
            DeclareMinor.value = "Select Minor"; 
            DeclareMinor.enabled = false;
			DeclareMinorAcadPlan.value = null;
          	DeclareMinorAcadPlan.enabled = false;
        }
    }
        }
	}
}
/**
 * @function major_minor_change_major_minor_change.generated_DeclareMinor_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
major_minor_change_major_minor_change.generated_DeclareMinor_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.enabled = false;
        }
	}
}
/**
 * @function major_minor_change_major_minor_change.generated_DeclareMinor_valueCommit0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
major_minor_change_major_minor_change.generated_DeclareMinor_valueCommit0 = function (scope) {
    with(this) {
        with(scope) {
            if(StageIndicator.value === null){ 
    var gifModal = document.getElementById('gifModal');
    gifModal.style.display = "block";


	if(ChangeCurrentMajorToNewMajorSignaturePanel.visible === false){
		 if(this.value !== "Select Minor"){
            var program = this.value;      
            var that = this;
			var dropCurrentAdditionalMajorSlicedValue;
			
			  if(DropSecondMajorCHK.value == "1"){
					var dropCurrentAdditionalMajorValue = MajorToDropAcadPlanCode.value;
					dropCurrentAdditionalMajorSlicedValue = dropCurrentAdditionalMajorValue.slice(0, 6);
			  }

              $.ajax({

                  /*type: 'GET', 

                  url:"/bin/getAllMinorsCode",

                  data:  {                     
                           TrnscrDescr: program
                    },*/
                  url: window.location.origin + "/bin/fullertonProxy",
                  type: 'GET',
                  data: {
                           path: "getAllMinorsCode",
                           TrnscrDescr: program
                    },

                  dataType: 'json',

                  success: function(myresponse){

                          gifModal.style.display = "none";

                          if(myresponse.length > 0){
                              DeclareMinorAcadPlan.value = myresponse[0].Acad_Plan;   
                              //HiddenNewtMinorAcadPlan.value = myresponse[0].Acad_Plan; 
                          }                 

                        gifModal.style.display = "none";
						var isPromptNeededMaj = false;
						var isPromptNeededAdd = false;
						var isPromptNeededMin = false;
                    	var isPromptNeededNewMaj = false;
						var dropCurrentAdditionalMajorToDeclaredMinorFlag = false;
						var currentCourseTypeAcadPlanList = document.querySelector(".checkMinorToMajor select");
						var declareMinorCode = DeclareMinorAcadPlan.value; 						
						var declareMinorCodeAfterSlice = declareMinorCode.slice(0, 6);	
                    
                        for(var i=1;i<currentCourseTypeAcadPlanList.length; i++){							 
							  var allCourseTypes = currentCourseTypeAcadPlanList.options[i].value; 
							  
							  if(allCourseTypes.includes("maj") && CurrentMajorToNewMajorCHK.value === null){	
									var allCourseTypesAfterSliceMaj = allCourseTypes.slice(0, 6);									
									if(allCourseTypesAfterSliceMaj == declareMinorCodeAfterSlice){
										isPromptNeededMaj = true;	
										
									}
							  }
							  if(allCourseTypes.includes("add") && (AddSecondMajorCHK.value === null)){
									var allCourseTypesAfterSliceAdd = allCourseTypes.slice(0, 6);
									if(allCourseTypesAfterSliceAdd == declareMinorCodeAfterSlice){
										isPromptNeededAdd = true;	
										
									}
							  }
							  else if(allCourseTypes.includes("min")){	
									var allCourseTypesAfterSliceMin = allCourseTypes.slice(0, 6);
									if(allCourseTypesAfterSliceMin == declareMinorCodeAfterSlice){
										isPromptNeededMin = true;	
										
									}
							  }
						}
						
						if(dropCurrentAdditionalMajorSlicedValue == declareMinorCodeAfterSlice){
								dropCurrentAdditionalMajorToDeclaredMinorFlag = true;
						}

						debugger;
                        if(isPromptNeededMaj === true && that.value !== "Select Minor"){
                          	  gifModal.style.display = "none";
                              showErrorModal("Alert !", "Your current major/concentration is same as the minor you are declaring");
                              that.value = "Select Minor"; 
                              DeclareMinorAcadPlan.value = null;
                             
                        }
					/*	else if(DropSecondMajorCHK.value == "1" && dropCurrentAdditionalMajorToDeclaredMinorFlag != true){
                          	  gifModal.style.display = "none";
                              showErrorModal("Alert !", "Your current additional major/concentration is same as the minor you are declaring");
                          	  DeclareMinorAcadPlan.value = null;
                              that.value = "Select Minor";                               
                             
                        }*/
						else if(isPromptNeededAdd === true && that.value !== "Select Minor" && ChangeAdditionalMajorCHK.value === null && dropCurrentAdditionalMajorToDeclaredMinorFlag !== true){
                          	  gifModal.style.display = "none";
                              showErrorModal("Alert !", "Your current additional major/concentration is same as the minor you are declaring");
                          	  DeclareMinorAcadPlan.value = null;
                              that.value = "Select Minor";                               
                             
                        }
						else if(isPromptNeededMin === true && that.value !== "Select Minor"){
                          	  gifModal.style.display = "none";
                              showErrorModal("Alert !", "You are already enrolled in this minor. Please choose another one");
                              that.value = "Select Minor"; 
                              DeclareMinorAcadPlan.value = null;
                             
                        }
						else{
                              if(myresponse.length >= 1){
                                  DeclareMinorAcadPlan.value = myresponse[0].Acad_Plan;
								  gifModal.style.display = "none";
                              } 


                          $.ajax({

                                  /*type: 'GET', 

                                  url:"/bin/getChairDetails",

                                 data:  {                     
                                           Program: program
                                    },*/
                                  url: window.location.origin + "/bin/fullertonProxy",
                                  type: 'GET',
                                  data: {
                                           path: "getChairDetails",
                                           Program: program
                                    },

                                  dataType: 'json',

                                  success: function(myresponse){

                                          gifModal.style.display = "none";

                                          if(myresponse.length > 0){
                                              HiddenMinorChairUserID.value = myresponse[0].CHAIR_USERID; 
                                              HiddenMinorChairName.value = myresponse[0].CHAIR_EMPNAME;
                                              HiddenMinorChairCWID.value = myresponse[0].CHAIR_EMPLID;
                                              HiddenMinorChairEmailAddress.value = myresponse[0].CHAIR_EMAIL;
                                              HiddenMinorDepartmentName.value = myresponse[0].DEPTNAME;
                                              HiddenMinorDepartmentID.value = myresponse[0].DEPTID;
                                              HiddenMinorCollegeCode.value = myresponse[0].FUL_COLLEGE;
                                              
                                            if(program == "Urban Learning Minor"){
                                              HiddenMinorChairEmailAddress.value = "clewischiu@FULLERTON.EDU";
                                              HiddenMinorChairUserID.value = "clewischiu";
                                              HiddenMinorChairName.value = "Calli Lewis Chiu";
                                            }
                                          }                 
                                      }
                              });
                          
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
 * @function major_minor_change_major_minor_change.generated_DeclareMinorAcadPlan_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
major_minor_change_major_minor_change.generated_DeclareMinorAcadPlan_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.enabled = false;
        }
	}
}
/**
 * @function major_minor_change_major_minor_change.generated_AddSecondOrThirdMinorCHK_valueCommit0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
major_minor_change_major_minor_change.generated_AddSecondOrThirdMinorCHK_valueCommit0 = function (scope) {
    with(this) {
        with(scope) {
            if(StageIndicator.value === null){ 
    var gifModal = document.getElementById('gifModal');
    gifModal.style.display = "block";

  		var userId = HiddenUserID.value;
       // var userId = 'horseylover17';

        if(this.value !== null){
          SecondCode.value = AddSecondOrThirdMinorAcadPlan.value;
          AddSecondOrThirdMinor.enabled = true;
          DeclareMinorCHK.value = null;
          DropMinorCHK.value = null;
          ChangeMinorCHK.value = null;

			$.ajax({

					/*type: 'GET', 
					url:"/bin/getCurrentMinors",					  
					data:  {
							 userID: userId     
							                   
					  },*/
					url: window.location.origin + "/bin/fullertonProxy",
					type: 'GET',
					data: {
							 path: "getCurrentMinors",
							 userID: userId     
							                   
					  },

					dataType: 'json',
					success: function(myresponse){
							gifModal.style.display = "none";
							if(myresponse.length >= 1){ 
							
									$.ajax({

											/*type: 'GET', 
											url:"/bin/getAllMinorsUpdated",*/
											url: window.location.origin + "/bin/fullertonProxy",
											type: 'GET',
											data: {
											    path: "getAllMinorsUpdated"
											},
											dataType: 'json',
											success: function(myresponse){
												gifModal.style.display = "none";

												if(myresponse.length >= 1){                 

														var addSecondMinorList = document.querySelector(".addSecondMinor-list select");

														var length = addSecondMinorList.options.length;					// Code For Clearing Primary Degree Objectives
														for (i = length; i > 0; i--) {
														  addSecondMinorList.options[i] = null;
														} 
														for(var i=0; i < myresponse.length; i++){
														  var opt = document.createElement("option");
														  opt.value = myresponse[i].All_minors;
														  //alert("values are="+opt.value);
														  opt.innerHTML = myresponse[i].All_minors; 
														  addSecondMinorList.appendChild(opt);
														}                                                                           	                  
												}
										}
									});
							}
							else{
									showErrorModal("Alert !", "You have not enrolled for any minor. Please declare a minor before adding second or third minor");
                              		AddSecondOrThirdMinor.enabled = false;
							}
					}
			});
		}else{
            gifModal.style.display = "none";
            AddSecondOrThirdMinor.value = "Select Minor"; 
            AddSecondOrThirdMinor.enabled = false;
			AddSecondOrThirdMinorAcadPlan.value = null;
          	AddSecondOrThirdMinorAcadPlan.enabled = false;
        }
}
					
					
        }
	}
}
/**
 * @function major_minor_change_major_minor_change.generated_AddSecondOrThirdMinor_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
major_minor_change_major_minor_change.generated_AddSecondOrThirdMinor_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.enabled = false;
        }
	}
}
/**
 * @function major_minor_change_major_minor_change.generated_AddSecondOrThirdMinor_valueCommit0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
major_minor_change_major_minor_change.generated_AddSecondOrThirdMinor_valueCommit0 = function (scope) {
    with(this) {
        with(scope) {
            if(StageIndicator.value === null){ 
    var gifModal = document.getElementById('gifModal');
    gifModal.style.display = "block";

	if(ChangeCurrentMajorToNewMajorSignaturePanel.visible === false){
		 if(this.value !== "Select Minor"){
            var program = this.value;      
            var that = this;
			
			var dropCurrentAdditionalMajorSlicedValue;
			
			if(DropSecondMajorCHK.value == "1"){
				var dropCurrentAdditionalMajorValue = MajorToDropAcadPlanCode.value;
				dropCurrentAdditionalMajorSlicedValue = dropCurrentAdditionalMajorValue.slice(0, 6);
			}

              $.ajax({

                  /*type: 'GET', 

                  url:"/bin/getAllMinorsCode",

                  data:  {                     
                           TrnscrDescr: program
                    },*/
                  url: window.location.origin + "/bin/fullertonProxy",
                  type: 'GET',
                  data: {
                           path: "getAllMinorsCode",
                           TrnscrDescr: program
                    },

                  dataType: 'json',

                  success: function(myresponse){

                          gifModal.style.display = "none";

                          if(myresponse.length > 0){
                              //DeclareMinorAcadPlan.value = myresponse[0].Acad_Plan;   
                              HiddenNewtMinorAcadPlan.value = myresponse[0].Acad_Plan; 
                          }                 

                        gifModal.style.display = "none";
                    
						var isPromptNeededMaj = false;
						var isPromptNeededAdd = false;
						var isPromptNeededMin = false;
						var dropCurrentAdditionalMajorToSecondOrThirdMinorFlag = false;
						var currentCourseTypeAcadPlanList = document.querySelector(".checkMinorToMajor select");
						var secondOrThirdMinorCode = HiddenNewtMinorAcadPlan.value; 						
						var secondOrThirdMinorCodeAfterSlice = secondOrThirdMinorCode.slice(0, 6);
						
						for(var i=1;i<currentCourseTypeAcadPlanList.length; i++){							 
							  var allCourseTypes = currentCourseTypeAcadPlanList.options[i].value; 
							  
							  if(allCourseTypes.includes("maj") && CurrentMajorToNewMajorCHK.value === null){	
									var allCourseTypesAfterSliceMaj = allCourseTypes.slice(0, 6);									
									if(allCourseTypesAfterSliceMaj == secondOrThirdMinorCodeAfterSlice){
										isPromptNeededMaj = true;	
										
									}
							  }
							  if(allCourseTypes.includes("add") && AddSecondMajorCHK.value === null){
									var allCourseTypesAfterSliceAdd = allCourseTypes.slice(0, 6);
									if(allCourseTypesAfterSliceAdd == secondOrThirdMinorCodeAfterSlice){
										isPromptNeededAdd = true;	
										
									}
							  }
							  else if(allCourseTypes.includes("min")){	
									var allCourseTypesAfterSliceMin = allCourseTypes.slice(0, 6);
									if(allCourseTypesAfterSliceMin == secondOrThirdMinorCodeAfterSlice){
										isPromptNeededMin = true;	
										
									}
							  }
						}
						
						if(dropCurrentAdditionalMajorSlicedValue == secondOrThirdMinorCodeAfterSlice){
								dropCurrentAdditionalMajorToSecondOrThirdMinorFlag = true;
						}

                        if(isPromptNeededMaj === true && that.value !== "Select Minor"){
                          	  gifModal.style.display = "none";
                              showErrorModal("Alert !", "Your current major/concentration is same as the minor you are declaring");
                              that.value = "Select Minor"; 
                              AddSecondOrThirdMinorAcadPlan.value = null;
                             
                        }
						else if(isPromptNeededAdd === true && that.value !== "Select Minor" && ChangeAdditionalMajorCHK.value === null && dropCurrentAdditionalMajorToSecondOrThirdMinorFlag !== true){
                          	  gifModal.style.display = "none";
                              showErrorModal("Alert !", "Your current additional major/concentration is same as the minor you are declaring");
                              that.value = "Select Minor"; 
                              AddSecondOrThirdMinorAcadPlan.value = null;
                             
                        }
						else if(isPromptNeededMin === true && that.value !== "Select Minor"){
                          	  gifModal.style.display = "none";
                              showErrorModal("Alert !", "You are already enrolled in this minor. Please choose another one");
                              that.value = "Select Minor"; 
                              AddSecondOrThirdMinorAcadPlan.value = null;
                             
                        }else{
                              if(myresponse.length >= 1){
                                  AddSecondOrThirdMinorAcadPlan.value = myresponse[0].Acad_Plan;
                              }


                          $.ajax({

                                  /*type: 'GET', 

                                  url:"/bin/getChairDetails",

                                 data:  {                     
                                           Program: program
                                    },*/
                                  url: window.location.origin + "/bin/fullertonProxy",
                                  type: 'GET',
                                  data: {
                                           path: "getChairDetails",
                                           Program: program
                                    },

                                  dataType: 'json',

                                  success: function(myresponse){

                                          gifModal.style.display = "none";

                                          if(myresponse.length > 0){
                                              HiddenMinorChairUserID.value = myresponse[0].CHAIR_USERID; 
                                              HiddenMinorChairName.value = myresponse[0].CHAIR_EMPNAME;
                                              HiddenMinorChairCWID.value = myresponse[0].CHAIR_EMPLID;
                                              HiddenMinorChairEmailAddress.value = myresponse[0].CHAIR_EMAIL;
                                              HiddenMinorDepartmentName.value = myresponse[0].DEPTNAME;
                                              HiddenMinorDepartmentID.value = myresponse[0].DEPTID;
                                              HiddenMinorCollegeCode.value = myresponse[0].FUL_COLLEGE;
                                            if(program == "Urban Learning Minor"){
                                              HiddenMinorChairEmailAddress.value = "clewischiu@FULLERTON.EDU";
                                              HiddenMinorChairUserID.value = "clewischiu";
                                              HiddenMinorChairName.value = "Calli Lewis Chiu";
                                            }
                                          }                 
                                      }
                              });
                          }
                  }
              });
         }else{
           	 gifModal.style.display = "none";
         }
	}
}
        }
	}
}
/**
 * @function major_minor_change_major_minor_change.generated_AddSecondOrThirdMinorAcadPlan_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
major_minor_change_major_minor_change.generated_AddSecondOrThirdMinorAcadPlan_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.enabled = false;
        }
	}
}
/**
 * @function major_minor_change_major_minor_change.generated_DropMinorCHK_valueCommit0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
major_minor_change_major_minor_change.generated_DropMinorCHK_valueCommit0 = function (scope) {
    with(this) {
        with(scope) {
            if(StageIndicator.value === null){
    var gifModal = document.getElementById('gifModal');
    gifModal.style.display = "block";

        var userId = HiddenUserID.value;
  		//var userId = 'horseylover17';

        if(this.value !== null){	
          DropMinor.enabled = true;
          DeclareMinorCHK.value = null;
          AddSecondOrThirdMinorCHK.value = null;
          ChangeMinorCHK.value = null;

            $.ajax({

                /*type: 'GET', 

                url:"/bin/getCurrentMinors",
              
               data:  {
                         userID: userId                                          
                  },*/
                url: window.location.origin + "/bin/fullertonProxy",
                type: 'GET',
                data: {
                         path: "getCurrentMinors",
                         userID: userId                                          
                  },

                dataType: 'json',

                success: function(myresponse){

                        gifModal.style.display = "none";

                        if(myresponse.length >= 1){                 

                            var dropMinorList = document.querySelector(".dropMinor-list1 select");

                            var length = dropMinorList.options.length;					
                            for (i = length; i > 0; i--) {
                              dropMinorList.options[i] = null;
                            } 
                            for(var i=0; i < myresponse.length; i++){
                              var opt = document.createElement("option");
                              opt.value = myresponse[i].Current_Minors;
                              //alert("values are="+opt.value);
                              opt.innerHTML = myresponse[i].Current_Minors; 
                              dropMinorList.appendChild(opt);
                            } 
                          
                          gifModal.style.display = "none";
                        }else{
								showErrorModal("Alert !", "You have not enrolled for any minor to drop");
						}
                    }
                });

        }else{
            gifModal.style.display = "none";
            DropMinor.value = "Select Minor"; 
            DropMinor.enabled = false;
			DropMinorAcadPlan.value = null;
          	DropMinorAcadPlan.enabled = false;
        }
}

        }
	}
}
/**
 * @function major_minor_change_major_minor_change.generated_DropMinor_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
major_minor_change_major_minor_change.generated_DropMinor_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.enabled = false;
        }
	}
}
/**
 * @function major_minor_change_major_minor_change.generated_DropMinor_valueCommit0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
major_minor_change_major_minor_change.generated_DropMinor_valueCommit0 = function (scope) {
    with(this) {
        with(scope) {
            if(StageIndicator.value === null){ 
    var gifModal = document.getElementById('gifModal');
    gifModal.style.display = "block";

	if(ChangeCurrentMajorToNewMajorSignaturePanel.visible == false){
      
      	if(this.value !== "Select Minor"){
      
  			var descr = this.value;

            $.ajax({

                /*type: 'GET', 

                url:"/bin/getAllMinorsCode",

               data:  {                     
                         Descr: descr
                  },*/
                url: window.location.origin + "/bin/fullertonProxy",
                type: 'GET',
                data: {
                         path: "getAllMinorsCode",
                         Descr: descr
                  },

                dataType: 'json',

                success: function(myresponse){

                        gifModal.style.display = "none";

                        if(myresponse.length > 0){
                            DropMinorAcadPlan.value = myresponse[0].Acad_Plan;    
                        }


                    $.ajax({

                            /*type: 'GET', 

                            url:"/bin/getMinorChairDetails",

                           data:  {                     
                                     TrnscrDescr: descr
                              },*/
                            url: window.location.origin + "/bin/fullertonProxy",
                            type: 'GET',
                            data: {
                                     path: "getMinorChairDetails",
                                     TrnscrDescr: descr
                              },

                            dataType: 'json',

                            success: function(myresponse){

                                    gifModal.style.display = "none";

                                    if(myresponse.length > 0){
                                        HiddenMinorChairUserID.value = myresponse[0].CHAIR_USERID; 
                                        HiddenMinorChairName.value = myresponse[0].CHAIR_EMPNAME;
                                        HiddenMinorChairCWID.value = myresponse[0].CHAIR_EMPLID;
                                        HiddenMinorChairEmailAddress.value = myresponse[0].CHAIR_EMAIL;
                                        HiddenMinorDepartmentName.value = myresponse[0].DEPTNAME;
                                        HiddenMinorDepartmentID.value = myresponse[0].DEPTID;
                                        HiddenMinorCollegeCode.value = myresponse[0].FUL_COLLEGE;
                                      if(program == "Urban Learning Minor"){
                                              HiddenMinorChairEmailAddress.value = "clewischiu@FULLERTON.EDU";
                                              HiddenMinorChairUserID.value = "clewischiu";
                                              HiddenMinorChairName.value = "Calli Lewis Chiu";
                                            }
                                    }                 
                                }
                        });

                    }
                });
        }else{
          	gifModal.style.display = "none";
        }
	}
}
        }
	}
}
/**
 * @function major_minor_change_major_minor_change.generated_DropMinorAcadPlan_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
major_minor_change_major_minor_change.generated_DropMinorAcadPlan_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.enabled = false;
        }
	}
}
/**
 * @function major_minor_change_major_minor_change.generated_ChangeMinorCHK_valueCommit0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
major_minor_change_major_minor_change.generated_ChangeMinorCHK_valueCommit0 = function (scope) {
    with(this) {
        with(scope) {
            if(StageIndicator.value === null){
    var gifModal = document.getElementById('gifModal');
    gifModal.style.display = "block";

        var userId = HiddenUserID.value;
  		//var userId = 'horseylover17';

	//if(ChangeCurrentMajorToNewMajorSignaturePanel.visible === false){
		
        if(this.value !== null){
           DeclareMinorCHK.value = null;
           AddSecondOrThirdMinorCHK.value = null;
           DropMinorCHK.value = null;
           ChangeCurrentMinor.enabled = true;
           ChangeNewMinor.enabled = true;

            $.ajax({

                /*type: 'GET', 

                url:"/bin/getCurrentMinors",
              
               data:  {
                         userID: userId                        
                         //userID: 'horseylover17'
                  },*/
                url: window.location.origin + "/bin/fullertonProxy",
                type: 'GET',
                data: {
                         path: "getCurrentMinors",
                         userID: userId                        
                         //userID: 'horseylover17'
                  },

                dataType: 'json',

                success: function(myresponse){

                        gifModal.style.display = "none";

                        if(myresponse.length >= 1){                 

                            var currentMinorList = document.querySelector(".currentMinorList select");

                            var length = currentMinorList.options.length;					// Code For Clearing Primary Degree Objectives
                            for (i = length; i > 0; i--) {
                              currentMinorList.options[i] = null;
                            } 
                            for(var i=0; i < myresponse.length; i++){
                              var opt = document.createElement("option");
                              opt.value = myresponse[i].Current_Minors;
                              //alert("values are="+opt.value);
                              opt.innerHTML = myresponse[i].Current_Minors; 
                              currentMinorList.appendChild(opt);
                            } 
                          
                          gifModal.style.display = "none";
                        }else{
								showErrorModal("Alert !","You have not enrolled for any minor to change");
                          		ChangeCurrentMinor.enabled = false;
                          		ChangeNewMinor.enabled = false;
						}
						
						$.ajax({

							/*type: 'GET', 

							url:"/bin/getAllMinorsUpdated",*/
							url: window.location.origin + "/bin/fullertonProxy",
							type: 'GET',
							data: {
							    path: "getAllMinorsUpdated"
							},

							dataType: 'json',

							success: function(myresponse){

									gifModal.style.display = "none";

									if(myresponse.length >= 1){                 

										var changeMinorList = document.querySelector(".changeNewMinorList select");

										var length = changeMinorList.options.length;					// Code For Clearing Primary Degree Objectives
										for (i = length; i > 0; i--) {
										  changeMinorList.options[i] = null;
										} 
										for(var i=0; i < myresponse.length; i++){
										  var opt = document.createElement("option");
										  opt.value = myresponse[i].All_minors;
										  //alert("values are="+opt.value);
										  opt.innerHTML = myresponse[i].All_minors; 
										  changeMinorList.appendChild(opt);
										}                                                                           	                  
									}
								}
							});
                    }
                });

        }else{
            gifModal.style.display = "none";
            ChangeCurrentMinor.value = "Select Minor";
            ChangeNewMinor.value = "Select Minor";
            ChangeCurrentMinorAcadPlan.value = null;
            ChangeNewMinorAcadPlan.value = null;
          
          	ChangeCurrentMinor.enabled = false;
            ChangeNewMinor.enabled = false;
            ChangeCurrentMinorAcadPlan.enabled = false;
            ChangeNewMinorAcadPlan.enabled = false;
        }
	//}
}

        }
	}
}
/**
 * @function major_minor_change_major_minor_change.generated_ChangeCurrentMinor_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
major_minor_change_major_minor_change.generated_ChangeCurrentMinor_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.enabled = false;
        }
	}
}
/**
 * @function major_minor_change_major_minor_change.generated_ChangeCurrentMinor_valueCommit0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
major_minor_change_major_minor_change.generated_ChangeCurrentMinor_valueCommit0 = function (scope) {
    with(this) {
        with(scope) {
            

if(StageIndicator.value === null){ 
    var gifModal = document.getElementById('gifModal');
    gifModal.style.display = "block";
	if(ChangeCurrentMajorToNewMajorSignaturePanel.visible == false){
	
      	if(this.value !== "Select Minor"){
            var descr = this.value;

            $.ajax({

                /*type: 'GET', 

                url:"/bin/getAllMinorsCode",

               data:  {                     
                         Descr: descr
                  },*/
                url: window.location.origin + "/bin/fullertonProxy",
                type: 'GET',
                data: {
                         path: "getAllMinorsCode",
                         Descr: descr
                  },

                dataType: 'json',

                success: function(myresponse){

                        gifModal.style.display = "none";

                        if(myresponse.length > 0){
                            ChangeCurrentMinorAcadPlan.value = myresponse[0].Acad_Plan;    
                        }				                   
                    }
                });
        }else{
          	 gifModal.style.display = "none"; 
        }
	}
}
        }
	}
}
/**
 * @function major_minor_change_major_minor_change.generated_ChangeNewMinor_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
major_minor_change_major_minor_change.generated_ChangeNewMinor_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.enabled = false;

        }
	}
}
/**
 * @function major_minor_change_major_minor_change.generated_ChangeNewMinor_valueCommit0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
major_minor_change_major_minor_change.generated_ChangeNewMinor_valueCommit0 = function (scope) {
    with(this) {
        with(scope) {
            if(StageIndicator.value === null){ 

    var gifModal = document.getElementById('gifModal');
    gifModal.style.display = "block";

	if(ChangeCurrentMajorToNewMajorSignaturePanel.visible === false){
		
      if(this.value !== "Select Minor"){
            var program = this.value;      
            var that = this;
			
			var dropCurrentAdditionalMajorSlicedValue;
			
			if(DropSecondMajorCHK.value == "1"){
				var dropCurrentAdditionalMajorValue = MajorToDropAcadPlanCode.value;
				dropCurrentAdditionalMajorSlicedValue = dropCurrentAdditionalMajorValue.slice(0, 6);
			}

              $.ajax({

                  /*type: 'GET', 

                  url:"/bin/getAllMinorsCode",

                  data:  {                     
                           TrnscrDescr: program
                    },*/
                  url: window.location.origin + "/bin/fullertonProxy",
                  type: 'GET',
                  data: {
                           path: "getAllMinorsCode",
                           TrnscrDescr: program
                    },

                  dataType: 'json',

                  success: function(myresponse){

                          gifModal.style.display = "none";

                          if(myresponse.length > 0){
                              //DeclareMinorAcadPlan.value = myresponse[0].Acad_Plan;   
                              HiddenNewtMinorAcadPlan.value = myresponse[0].Acad_Plan; 
                          }                 

                        gifModal.style.display = "none";
						
						var isPromptNeededMaj = false;
						var isPromptNeededAdd = false;
						var isPromptNeededMin = false;
						var dropCurrentAdditionalMajorToChangedMinorFlag = false;
						var currentCourseTypeAcadPlanList = document.querySelector(".checkMinorToMajor select");
						var newChangedMinorCode = HiddenNewtMinorAcadPlan.value; 						
						var newChangedMinorCodeAfterSlice = newChangedMinorCode.slice(0, 6);	
                    
						for(var i=1;i<currentCourseTypeAcadPlanList.length; i++){							 
							  var allCourseTypes = currentCourseTypeAcadPlanList.options[i].value; 
							  
							  if(allCourseTypes.includes("maj") && CurrentMajorToNewMajorCHK.value === null){	
									var allCourseTypesAfterSliceMaj = allCourseTypes.slice(0, 6);									
									if(allCourseTypesAfterSliceMaj == newChangedMinorCodeAfterSlice){
										isPromptNeededMaj = true;	
										
									}
							  }
							  if(allCourseTypes.includes("add") && AddSecondMajorCHK.value === null ){
									var allCourseTypesAfterSliceAdd = allCourseTypes.slice(0, 6);
									if(allCourseTypesAfterSliceAdd == newChangedMinorCodeAfterSlice){
										isPromptNeededAdd = true;	
										
									}
							  }
							  else if(allCourseTypes.includes("min")){	
									var allCourseTypesAfterSliceMin = allCourseTypes.slice(0, 6);
									if(allCourseTypesAfterSliceMin == newChangedMinorCodeAfterSlice){
										isPromptNeededMin = true;	
										
									}
							  }
						}
						
						if(dropCurrentAdditionalMajorSlicedValue == newChangedMinorCodeAfterSlice){
								dropCurrentAdditionalMajorToChangedMinorFlag = true;
						}

                         if(isPromptNeededMaj === true && that.value !== "Select Minor"){
                          	  gifModal.style.display = "none";
                              showErrorModal("Alert !", "Your current major/concentration is same as the minor you are declaring");
                              that.value = "Select Minor"; 
                              ChangeNewMinorAcadPlan.value = null;
                             
                        }
						else if(isPromptNeededAdd === true && that.value !== "Select Minor" && ChangeAdditionalMajorCHK.value === null && dropCurrentAdditionalMajorToChangedMinorFlag !== true){
                          	  gifModal.style.display = "none";
                              showErrorModal("Alert !", "Your current additional major/concentration is same as the minor you are declaring");
                              that.value = "Select Minor"; 
                              ChangeNewMinorAcadPlan.value = null;
                             
                        }
						else if(isPromptNeededMin === true && that.value !== "Select Minor"){
                          	  gifModal.style.display = "none";
                              showErrorModal("Alert !", "You are already enrolled in this minor. Please choose another one");
                              that.value = "Select Minor"; 
                              ChangeNewMinorAcadPlan.value = null;
                             
                        }else{
                              if(myresponse.length >= 1){
                                  ChangeNewMinorAcadPlan.value = myresponse[0].Acad_Plan;
                              }


                          $.ajax({

                                  /*type: 'GET', 

                                  url:"/bin/getChairDetails",

                                 data:  {                     
                                           Program: program
                                    },*/
                                  url: window.location.origin + "/bin/fullertonProxy",
                                  type: 'GET',
                                  data: {
                                           path: "getChairDetails",
                                           Program: program
                                    },

                                  dataType: 'json',

                                  success: function(myresponse){

                                          gifModal.style.display = "none";

                                          if(myresponse.length > 0){
                                              HiddenMinorChairUserID.value = myresponse[0].CHAIR_USERID; 
                                              HiddenMinorChairName.value = myresponse[0].CHAIR_EMPNAME;
                                              HiddenMinorChairCWID.value = myresponse[0].CHAIR_EMPLID;
                                              HiddenMinorChairEmailAddress.value = myresponse[0].CHAIR_EMAIL;
                                              HiddenMinorDepartmentName.value = myresponse[0].DEPTNAME;
                                              HiddenMinorDepartmentID.value = myresponse[0].DEPTID;
                                              HiddenMinorCollegeCode.value = myresponse[0].FUL_COLLEGE;
                                            if(program == "Urban Learning Minor"){
                                              HiddenMinorChairEmailAddress.value = "clewischiu@FULLERTON.EDU";
                                              HiddenMinorChairUserID.value = "clewischiu";
                                              HiddenMinorChairName.value = "Calli Lewis Chiu";
                                            }
                                          }                 
                                      }
                              });
                          }
                  }
              });
      }else{
        	gifModal.style.display = "none";
      }
	}
}
        }
	}
}
/**
 * @function major_minor_change_major_minor_change.generated_ChangeCurrentMinorAcadPlan_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
major_minor_change_major_minor_change.generated_ChangeCurrentMinorAcadPlan_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.enabled = false;
        }
	}
}
/**
 * @function major_minor_change_major_minor_change.generated_ChangeNewMinorAcadPlan_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
major_minor_change_major_minor_change.generated_ChangeNewMinorAcadPlan_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.enabled = false;
        }
	}
}
/**
 * @function major_minor_change_major_minor_change.generated_FirstMinorSignatureCHK_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
major_minor_change_major_minor_change.generated_FirstMinorSignatureCHK_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.enabled = false;
        }
	}
}
/**
 * @function major_minor_change_major_minor_change.generated_FirstMinorSignatureCHK_valueCommit0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
major_minor_change_major_minor_change.generated_FirstMinorSignatureCHK_valueCommit0 = function (scope) {
    with(this) {
        with(scope) {
            if(this.value == 1){

  FirstMinorSignature.enabled = false;
  DepartmentNameFirstMinor.value = HiddenMinorDepartmentName.value;

  if (FirstMinorDate.value === null) {
    /*var dateString = new Date().toLocaleString("en-US", {
                timeZone: (Intl.DateTimeFormat().resolvedOptions().timeZone)
            }).replace(/[^ -~]/g, '');
            var dateObject = new Date(dateString);
            var curyear = dateObject.getFullYear();
            var curyearMonth = dateObject.getMonth() + 1;
            var curyearDay = dateObject.getDate();
            var d = (curyear + "-" + curyearMonth + "-" + curyearDay);
            FirstMinorDate.value = d;*/
      $.ajax({

        type: 'GET',
        url: "/bin/getLoggedInUserDetails",
        dataType: 'json',

        success: function(myresponse) {				
            FirstMinorSignature.value = myresponse.userName;
          	ApprovedByFirstMinor.value = myresponse.userName;
            FirstMinorDate.value = myresponse.SERVER_DATE;
        },
        error: function(error) {
          	alert("error block=" + error);
        }
      });
      FirstMinorSignature.enabled = false;
    
  } else {
      FirstMinorDate.enabled = false;
      FirstMinorSignature.enabled = false;
  }
}else{
    FirstMinorDate.value = null;
  	ApprovedByFirstMinor.value = null;
    FirstMinorSignature.value = null;
}
        }
	}
}
/**
 * @function major_minor_change_major_minor_change.generated_FirstMinorSignatureCHK_valueCommit1
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
major_minor_change_major_minor_change.generated_FirstMinorSignatureCHK_valueCommit1 = function (scope) {
    with(this) {
        with(scope) {
            if(StageIndicator.value == "ToChairMinor"){
  if(this.value == "1"){

     $.ajax({

       type: 'GET', 

       url:"/bin/getLoggedUserDetails",

       dataType: 'json',

       success: function(myresponse){
	   
		   FirstMinorSignature.value = myresponse.userName;
		   ApprovedByFirstMinor.value = myresponse.userName;
       }
    });
  }
}
        }
	}
}
/**
 * @function major_minor_change_major_minor_change.generated_FirstMinorDate_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
major_minor_change_major_minor_change.generated_FirstMinorDate_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.enabled = false;
        }
	}
}
/**
 * @function major_minor_change_major_minor_change.generated_SecondMinorSignatureCHK_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
major_minor_change_major_minor_change.generated_SecondMinorSignatureCHK_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.enabled = false;
        }
	}
}
/**
 * @function major_minor_change_major_minor_change.generated_SecondMinorSignatureCHK_valueCommit0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
major_minor_change_major_minor_change.generated_SecondMinorSignatureCHK_valueCommit0 = function (scope) {
    with(this) {
        with(scope) {
            if(this.value == 1){

  SecondMinorSignature.enabled = false;
  DepartmentNameSecondtMinor.value = HiddenMinorDepartmentName.value;
  
  if (SecondMinorDate.value === null) {
    /*var dateString = new Date().toLocaleString("en-US", {
                timeZone: (Intl.DateTimeFormat().resolvedOptions().timeZone)
            }).replace(/[^ -~]/g, '');
            var dateObject = new Date(dateString);
            var curyear = dateObject.getFullYear();
            var curyearMonth = dateObject.getMonth() + 1;
            var curyearDay = dateObject.getDate();
            var d = (curyear + "-" + curyearMonth + "-" + curyearDay);
            SecondMinorDate.value = d;*/
      $.ajax({

        type: 'GET',
        url: "/bin/getLoggedInUserDetails",
        dataType: 'json',

        success: function(myresponse) {				
            SecondMinorSignature.value = myresponse.userName;
          	ApprovedBySecondMinor.value = myresponse.userName;
            SecondMinorDate.value = myresponse.SERVER_DATE;
        },
        error: function(error) {
          alert("error block=" + error);
        }
      });
      SecondMinorSignature.enabled = false;
    
  } else {
      SecondMinorDate.enabled = false;
      SecondMinorSignature.enabled = false;
  }
}else{
    SecondMinorDate.value = null;
    SecondMinorSignature.value = null;
    ApprovedBySecondMinor.value = null;
    DepartmentNameSecondtMinor.value = null;
}
        }
	}
}
/**
 * @function major_minor_change_major_minor_change.generated_SecondMinorSignatureCHK_valueCommit1
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
major_minor_change_major_minor_change.generated_SecondMinorSignatureCHK_valueCommit1 = function (scope) {
    with(this) {
        with(scope) {
            if(StageIndicator.value == "ToChairMinor"){
  if(this.value == "1"){

     $.ajax({

       type: 'GET', 

       url:"/bin/getLoggedUserDetails",

       dataType: 'json',

       success: function(myresponse){
	   
		   SecondMinorSignature.value = myresponse.userName;
		   ApprovedBySecondMinor.value = myresponse.userName;
       }
    });
  }
}
        }
	}
}
/**
 * @function major_minor_change_major_minor_change.generated_SecondMinorDate_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
major_minor_change_major_minor_change.generated_SecondMinorDate_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.enabled = false;
        }
	}
}
/**
 * @function major_minor_change_major_minor_change.generated_DeclareCertificateCHK_valueCommit0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
major_minor_change_major_minor_change.generated_DeclareCertificateCHK_valueCommit0 = function (scope) {
    with(this) {
        with(scope) {
            
if(StageIndicator.value === null){ 
    var gifModal = document.getElementById('gifModal');
    gifModal.style.display = "block";

        if(this.value !== null){	
          DeclareCertificate.enabled = true;
          DropCertificateCHK.value = null;


            $.ajax({

                /*type: 'GET', 

                url:"/bin/getAllCertificatesUpdated",*/
                url: window.location.origin + "/bin/fullertonProxy",
                type: 'GET',
                data: {
                    path: "getAllCertificatesUpdated"
                },

                dataType: 'json',

                success: function(myresponse){

                        gifModal.style.display = "none";

                        if(myresponse.length >= 1){                 

                            var declareCertificateList = document.querySelector(".declareCertificate-list select");

                           var length = declareCertificateList.options.length;					
                            for (i = length; i > 0; i--) {
                              declareCertificateList.options[i] = null;
                            } 
                            for(var i=0; i < myresponse.length; i++){
                              var opt = document.createElement("option");                            
                              opt.value = myresponse[i].All_Certificates;                      
                              opt.innerHTML = myresponse[i].All_Certificates;
                              declareCertificateList.appendChild(opt);
                            }      
 							gifModal.style.display = "none";
							
							$.ajax({

								/*type: 'GET', 

								url:"/bin/getCurrentCertificate",

							   data:  {
										 userID: HiddenUserID.value                     
								  },*/
								url: window.location.origin + "/bin/fullertonProxy",
								type: 'GET',
								data: {
										 path: "getCurrentCertificate",
										 userID: HiddenUserID.value                     
								  },

								dataType: 'json',

								success: function(myresponse){

										gifModal.style.display = "none";

										if(myresponse.length >= 1){                 

											
												var hiddenCurrentCertificateAcadPlan = document.querySelector(".HiddenCurrentCertificateAcadPlanList select");

												var length = hiddenCurrentCertificateAcadPlan.options.length;		
												for (i = length; i > 0; i--) {
												  hiddenCurrentCertificateAcadPlan.options[i] = null;
												} 
												for(var i=0; i < myresponse.length; i++){
												  var opt = document.createElement("option");												                        
												  var certificateCode = myresponse[i].Acad_Plan;                             
                                                  var certificateCodeAfterSlice = certificateCode.slice(0, 6);
                                                  opt.value = certificateCodeAfterSlice;
                                                 // alert("certificateCodeAfterSlice = "+ certificateCodeAfterSlice);
												  opt.innerHTML = certificateCodeAfterSlice;
												  hiddenCurrentCertificateAcadPlan.appendChild(opt);
												}                                                                 	                  
										}/*else{
													showErrorModal("Alert !","You have not enrolled for any certificate");
											}*/
									}
							}); 
                        }
                    }
                });

        }else{
          
            gifModal.style.display = "none";
            DeclareCertificate.value = "Select Certificate"; 
            DeclareCertificate.enabled = false;
          	DeclareCertificateAcadPlan.value = null;
        }
}

        }
	}
}
/**
 * @function major_minor_change_major_minor_change.generated_DeclareCertificate_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
major_minor_change_major_minor_change.generated_DeclareCertificate_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.enabled = false;
        }
	}
}
/**
 * @function major_minor_change_major_minor_change.generated_DeclareCertificate_valueCommit0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
major_minor_change_major_minor_change.generated_DeclareCertificate_valueCommit0 = function (scope) {
    with(this) {
        with(scope) {
            if(StageIndicator.value === null){ 
    var gifModal = document.getElementById('gifModal');
    gifModal.style.display = "block";
  	if(ChangeCurrentMajorToNewMajorSignaturePanel.visible === false){
  		if(this.value !== "Select Certificate"){

  		var descr = this.value;
		var that = this;
        $.ajax({

            /*type: 'GET', 

            url:"/bin/getAllCertificatesCode",

           data:  {                     
                     TrnscrDescr: descr
              },*/
            url: window.location.origin + "/bin/fullertonProxy",
            type: 'GET',
            data: {
                     path: "getAllCertificatesCode",
                     TrnscrDescr: descr
              },

            dataType: 'json',

            success: function(myresponse){

				gifModal.style.display = "none";
			
				if(myresponse.length > 0){
					//DeclareCertificateAcadPlan.value = myresponse[0].Acad_Plan;    
					HiddenNewCertificateAcadPlan.value = myresponse[0].Acad_Plan;
				}
				
				  gifModal.style.display = "none";
				  debugger;
              	  var certificateCode = HiddenNewCertificateAcadPlan.value; 
              	  var certificateCodeAfterSlice = certificateCode.slice(0, 6);
				  var hiddenCurrentMinorAcadPlanList = document.querySelector(".HiddenCurrentCertificateAcadPlanList select");
				  var isPromptNeeded = false;
				  for(var i=1; i<hiddenCurrentMinorAcadPlanList.length; i++){
					  if (certificateCodeAfterSlice === hiddenCurrentMinorAcadPlanList.options[i].value){
						  isPromptNeeded = true;
						
					  }
				  }// end for 

				  if(isPromptNeeded === true && that.value !== "Select Certificate"){
						showErrorModal("Alert!","Current certificate and new certificate cannot be the same.");
						that.value = "Select Certificate"; 
						DeclareCertificateAcadPlan.value = null;
						
				  }else{
						if(myresponse.length >= 1){
							DeclareCertificateAcadPlan.value = myresponse[0].Acad_Plan;
						}

					
				$.ajax({

					/*type: 'GET', 

					url:"/bin/getChairDetails",

				    data:  {                     
							 Program: descr
					  },*/
					url: window.location.origin + "/bin/fullertonProxy",
					type: 'GET',
					data: {
							 path: "getChairDetails",
							 Program: descr
					  },

					dataType: 'json',

					success: function(myresponse){

							gifModal.style.display = "none";
						
							if(myresponse.length > 0){
								HiddenCertificateChairUserID.value = myresponse[0].CHAIR_USERID; 
								HiddenCertificateChairName.value = myresponse[0].CHAIR_EMPNAME;
								HiddenCertificateChairCWID.value = myresponse[0].CHAIR_EMPLID;
								HiddenCertificateChairEmailAddress.value = myresponse[0].CHAIR_EMAIL;
								HiddenCertificateDepartmentName.value = myresponse[0].DEPTNAME;
								HiddenCertificateDepartmentID.value = myresponse[0].DEPTID;
                                HiddenCertificateCollegeCode.value = myresponse[0].FUL_COLLEGE;
							}                 
						}
					}); 
				  }					
            }
        });
  }else{
    	gifModal.style.display = "none";
  }
  }
}
        }
	}
}
/**
 * @function major_minor_change_major_minor_change.generated_DeclareCertificateAcadPlan_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
major_minor_change_major_minor_change.generated_DeclareCertificateAcadPlan_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.enabled = false;
        }
	}
}
/**
 * @function major_minor_change_major_minor_change.generated_DropCertificateCHK_valueCommit0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
major_minor_change_major_minor_change.generated_DropCertificateCHK_valueCommit0 = function (scope) {
    with(this) {
        with(scope) {
            if(StageIndicator.value === null){ 
    var gifModal = document.getElementById('gifModal');
    gifModal.style.display = "block";

    
    var userId = HiddenUserID.value;
   // var userId = 'kdianacruz';

    if(this.value !== null){	
      DropCertificate.enabled = true;
      DeclareCertificateCHK.value = null;

        $.ajax({

            /*type: 'GET', 

            url:"/bin/getCurrentCertificate",

           data:  {
                     userID: userId                     
              },*/
            url: window.location.origin + "/bin/fullertonProxy",
            type: 'GET',
            data: {
                     path: "getCurrentCertificate",
                     userID: userId                     
              },

            dataType: 'json',

            success: function(myresponse){

                    gifModal.style.display = "none";

                    if(myresponse.length >= 1){                 

                        var dropCertificateList = document.querySelector(".dropCertificate-list select");

                        var length = dropCertificateList.options.length;					// Code For Clearing Primary Degree Objectives
                        for (i = length; i > 0; i--) {
                          dropCertificateList.options[i] = null;
                        } 
                        for(var i=0; i < myresponse.length; i++){
                          var opt = document.createElement("option");
                          opt.value = myresponse[i].Current_Certificate;                      
                          //console.log("values are = "+opt.value);
                          opt.innerHTML = myresponse[i].Current_Certificate; 
                          dropCertificateList.appendChild(opt);
                        }                                                                           	                  
                    }else{
								showErrorModal("Alert !","You have not enrolled for any certificate");
						}
                }
            });

    }else{
        gifModal.style.display = "none";
        DropCertificate.value = "Select Certificate"; 
        DropCertificate.enabled = false;
		DropCertificateAcadPlan.value = null;
    }
}else{
  	gifModal.style.display = "none";
}
        }
	}
}
/**
 * @function major_minor_change_major_minor_change.generated_DropCertificate_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
major_minor_change_major_minor_change.generated_DropCertificate_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.enabled = false;
        }
	}
}
/**
 * @function major_minor_change_major_minor_change.generated_DropCertificate_valueCommit0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
major_minor_change_major_minor_change.generated_DropCertificate_valueCommit0 = function (scope) {
    with(this) {
        with(scope) {
            if(StageIndicator.value === null){ 
    var gifModal = document.getElementById('gifModal');
    gifModal.style.display = "block";
  
  if(ChangeCurrentMajorToNewMajorSignaturePanel.visible === false){
  
        if(this.value !== "Select Certificate"){


              var descr = this.value;

              $.ajax({

                  /*type: 'GET', 

                  url:"/bin/getAllCertificatesCode",

                 data:  {                     
                           Descr: descr
                    },*/
                  url: window.location.origin + "/bin/fullertonProxy",
                  type: 'GET',
                  data: {
                           path: "getAllCertificatesCode",
                           Descr: descr
                    },

                  dataType: 'json',

                  success: function(myresponse){

                          gifModal.style.display = "none";

                          if(myresponse.length > 0){
                              DropCertificateAcadPlan.value = myresponse[0].Acad_Plan;    
                          }

                      $.ajax({

                          /*type: 'GET', 

                          url:"/bin/getChairDetails",

                         data:  {                     
                                   Program: descr
                            },*/
                          url: window.location.origin + "/bin/fullertonProxy",
                          type: 'GET',
                          data: {
                                   path: "getChairDetails",
                                   Program: descr
                            },

                          dataType: 'json',

                          success: function(myresponse){

                                  gifModal.style.display = "none";

                                  if(myresponse.length > 0){
                                      HiddenCertificateChairUserID.value = myresponse[0].CHAIR_USERID; 
                                      HiddenCertificateChairName.value = myresponse[0].CHAIR_EMPNAME;
                                      HiddenCertificateChairCWID.value = myresponse[0].CHAIR_EMPLID;
                                      HiddenCertificateChairEmailAddress.value = myresponse[0].CHAIR_EMAIL;
                                      HiddenCertificateDepartmentName.value = myresponse[0].DEPTNAME;
                                      HiddenCertificateDepartmentID.value = myresponse[0].DEPTID;
                                  }                 
                              }
                          }); 	

                      }
                  });
        }else{
              gifModal.style.display = "none";
        }
  }
}
        }
	}
}
/**
 * @function major_minor_change_major_minor_change.generated_DropCertificateAcadPlan_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
major_minor_change_major_minor_change.generated_DropCertificateAcadPlan_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.enabled = false;
        }
	}
}
/**
 * @function major_minor_change_major_minor_change.generated_CertificateSignatureCHK_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
major_minor_change_major_minor_change.generated_CertificateSignatureCHK_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.enabled = false;
        }
	}
}
/**
 * @function major_minor_change_major_minor_change.generated_CertificateSignatureCHK_valueCommit0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
major_minor_change_major_minor_change.generated_CertificateSignatureCHK_valueCommit0 = function (scope) {
    with(this) {
        with(scope) {
            if(this.value == 1){

  CertificateSignature.enabled = false;
  DepartmentNameFirstCertificate.value = HiddenCertificateDepartmentName.value;
  
  if (CertificateDate.value === null) {
      /*var dateString = new Date().toLocaleString("en-US", {
        timeZone: (Intl.DateTimeFormat().resolvedOptions().timeZone)
      }).replace(/[^ -~]/g, '');
      var dateObject = new Date(dateString);
      var curyear = dateObject.getFullYear();
      var curyearMonth = dateObject.getMonth() + 1;
      var curyearDay = dateObject.getDate();
      var d = (curyear + "-" + curyearMonth + "-" + curyearDay);
      CertificateDate.value = d;*/
    	$.ajax({

            type: 'GET',
            url: "/bin/getLoggedInUserDetails",
            dataType: 'json',

            success: function(myresponse) {				
                  CertificateSignature.value = myresponse.userName;
              	  ApprovedByFirstCertificate.value = myresponse.userName;
                  CertificateDate.value = myresponse.SERVER_DATE;
            },
            error: function(error) {
                alert("error block=" + error);
            }
      });
      CertificateSignature.enabled = false;
    
  } else {
      CertificateDate.enabled = false;
      CertificateSignature.enabled = false;
  }
}else{
    CertificateDate.value = null;
    CertificateSignature.value = null;
    ApprovedByFirstCertificate.value = null;
    DepartmentNameFirstCertificate.value = null;
}
        }
	}
}
/**
 * @function major_minor_change_major_minor_change.generated_CertificateSignatureCHK_valueCommit1
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
major_minor_change_major_minor_change.generated_CertificateSignatureCHK_valueCommit1 = function (scope) {
    with(this) {
        with(scope) {
            if(StageIndicator.value == "ToChairCertificate"){
  if(this.value == "1"){

     $.ajax({

       type: 'GET', 

       url:"/bin/getLoggedUserDetails",

       dataType: 'json',

       success: function(myresponse){
	   
		   CertificateSignature.value = myresponse.userName;
		   ApprovedByFirstCertificate.value = myresponse.userName;
       }
    });
  }
}
        }
	}
}
/**
 * @function major_minor_change_major_minor_change.generated_CertificateDate_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
major_minor_change_major_minor_change.generated_CertificateDate_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.enabled = false;
        }
	}
}
/**
 * @function major_minor_change_major_minor_change.generated_studentCB_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
major_minor_change_major_minor_change.generated_studentCB_init0 = function (scope) {
    with(this) {
        with(scope) {
            if(typeOfForm.value == 1){
  this.visible = true;
  
}else{
  this.visible = false;
  
}
        }
	}
}
/**
 * @function major_minor_change_major_minor_change.generated_studentCB_valueCommit0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
major_minor_change_major_minor_change.generated_studentCB_valueCommit0 = function (scope) {
    with(this) {
        with(scope) {
            if(this.value == 1){
  StudentSignature.value = StudentFirstName.value + " " + StudentLastName.value;
  StudentSignature.enabled = false;
  
  if (StudentDate.value === null) {
        /*var dateString = new Date().toLocaleString("en-US", {
          timeZone: (Intl.DateTimeFormat().resolvedOptions().timeZone)
        }).replace(/[^ -~]/g, '');
        var dateObject = new Date(dateString);
        var curyear = dateObject.getFullYear();
        var curyearMonth = dateObject.getMonth() + 1;
        var curyearDay = dateObject.getDate();
        var d = (curyear + "-" + curyearMonth + "-" + curyearDay);
        StudentDate.value = d;*/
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
 * @function major_minor_change_major_minor_change.generated_studentCB_valueCommit1
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
major_minor_change_major_minor_change.generated_studentCB_valueCommit1 = function (scope) {
    with(this) {
        with(scope) {
            
if(this.value == "1"){

   $.ajax({

     type: 'GET', 

     url:"/bin/getLoggedUserDetails",

     dataType: 'json',

     success: function(myresponse){

         StudentSignature.value = myresponse.userName;
         
     }
  });
}
        }
	}
}
/**
 * @function major_minor_change_major_minor_change.generated_StudentDate_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
major_minor_change_major_minor_change.generated_StudentDate_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.enabled = false;
        }
	}
}
/**
 * @function major_minor_change_major_minor_change.generated_ISSReviewSignatureCHK_valueCommit0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
major_minor_change_major_minor_change.generated_ISSReviewSignatureCHK_valueCommit0 = function (scope) {
    with(this) {
        with(scope) {
            if (this.value == 1) {
    if (ISSReviewDate.value === null) {
        $.ajax({
            type: 'GET',
            url: "/bin/getLoggedInUserDetails",
            dataType: 'json',
            success: function(myresponse) {
                ISSReviewSignature.value = myresponse.userName;
                ISSReviewDate.value = myresponse.SERVER_DATE;
            },
            error: function(error) {
                alert("error block=" + error);
            }
        });
        ISSReviewSignature.enabled = false;

    } else {
        ISSReviewSignature.enabled = false;
        ISSReviewDate.enabled = false;
    }
} else {
    ISSReviewSignature.value = null;
    ISSReviewDate.value = null;
    ISSReviewAction.value = null;
}
        }
	}
}
/**
 * @function major_minor_change_major_minor_change.generated_ISSReviewSignature_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
major_minor_change_major_minor_change.generated_ISSReviewSignature_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.enabled = false;
        }
	}
}
/**
 * @function major_minor_change_major_minor_change.generated_ISSReviewDate_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
major_minor_change_major_minor_change.generated_ISSReviewDate_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.enabled = false;
        }
	}
}
/**
 * @function major_minor_change_major_minor_change.generated_RecordsOfficeUseOnlyPanel_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
major_minor_change_major_minor_change.generated_RecordsOfficeUseOnlyPanel_init0 = function (scope) {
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
                checkMinors(function(minorsResult) {
                    window.minorsResult = minorsResult;
                    checkCertificates(function(certificatesResult) {
                        window.certificatesResult = certificatesResult;
                        resume();
                    });
                });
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
            request: "Changing to new major",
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
            request: "Adding an additional major",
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

    // Changing Additional Major Block
    if (ChangeAdditionalMajorCHK.value === "1") {
        var decisionValCAM = DepartmentSignatureAddSecondMajorAction.value;
        var statusCAM = (decisionValCAM && decisionValCAM.includes("1")) ? "Yes" : "No";
        arrayofArrays.push({
            cwid: StudentCWID.value,
            term: CatalogYear.value,
            date: getDateforAdaptiveForm(),
            request: "Changing an additional major",
            requestFor: "Additional Major",
            requestType: "Change",
            currentPlan: ChangeAdditionalCurrentMajor.value,
            currentPlanCode: ChangeAdditionalCurrentMajorAcadCode.value,
            newPlan: ChangeAdditionalNewMajor.value,
            newPlanCode: ChangeAdditionalNewMajorAcadCode.value,
            programAction: "PLNF",
            programActionReason: "CHGP",
            acadNumber: acadNumber,
            acadCarrer: acadPlan,
            strm: termnumber,
            upgrade: statusCAM
        });
    }

    // Dropping Additional Major Block
    if (DropSecondMajorCHK.value === "1") {
        arrayofArrays.push({
            cwid: StudentCWID.value,
            term: CatalogYear.value,
            date: getDateforAdaptiveForm(),
            request: "Dropping an additional major",
            requestFor: "Additional Major",
            requestType: "Drop",
            currentPlan: MajorToDrop.value,
            currentPlanCode: MajorToDropAcadPlanCode.value,
            newPlan: "",
            newPlanCode: "",
            programAction: "PLNF",
            programActionReason: "DRPP",
            acadNumber: acadNumber,
            acadCarrer: acadPlan,
            strm: termnumber,
            upgrade: "Yes"
        });
    }

    // Declaring Minor Block
    if (DeclareMinorCHK.value === "1") {
        var decisionValMin = FirstMinorAction.value;
        var statusMin = (decisionValMin && decisionValMin.includes("1")) ? "Yes" : "No";
        var paCode = window.minorsResult ? "PLNF" : "PLNC";
        arrayofArrays.push({
            cwid: StudentCWID.value,
            term: CatalogYear.value,
            date: getDateforAdaptiveForm(),
            request: "Declaring a minor",
            requestFor: "Minor",
            requestType: "Add",
            currentPlan: "",
            currentPlanCode: "",
            newPlan: DeclareMinor.value,
            newPlanCode: DeclareMinorAcadPlan.value,
            programAction: paCode,
            programActionReason: "ADDP",
            acadNumber: acadNumber,
            acadCarrer: acadPlan,
            strm: termnumber,
            upgrade: statusMin
        });
    }

    // Declaring Second or Third minor Block
    if (AddSecondOrThirdMinorCHK.value === "1") {
        var decisionValSecMin = SecondMinorAction.value;
        var statusSecMin = (decisionValSecMin && decisionValSecMin.includes("1")) ? "Yes" : "No";
        arrayofArrays.push({
            cwid: StudentCWID.value,
            term: CatalogYear.value,
            date: getDateforAdaptiveForm(),
            request: "Adding second or third minor",
            requestFor: "Minor",
            requestType: "Add",
            currentPlan: "",
            currentPlanCode: "",
            newPlan: AddSecondOrThirdMinor.value,
            newPlanCode: AddSecondOrThirdMinorAcadPlan.value,
            programAction: "PLNF",
            programActionReason: "ADDP",
            acadNumber: acadNumber,
            acadCarrer: acadPlan,
            strm: termnumber,
            upgrade: statusSecMin
        });
    }

    // Drop Minor Block
    if (DropMinorCHK.value === "1") {
        arrayofArrays.push({
            cwid: StudentCWID.value,
            term: CatalogYear.value,
            date: getDateforAdaptiveForm(),
            request: "Dropping a minor",
            requestFor: "Minor",
            requestType: "Drop",
            currentPlan: DropMinor.value,
            currentPlanCode: DropMinorAcadPlan.value,
            newPlan: "",
            newPlanCode: "",
            programAction: "PLNF",
            programActionReason: "DRPP",
            acadNumber: acadNumber,
            acadCarrer: acadPlan,
            strm: termnumber,
            upgrade: "Yes"
        });
    }

    // Change Current Minor Block
    if (ChangeMinorCHK.value === "1") {
        var decisionValChaMin = SecondMinorAction.value;
        var statusChaMin = (decisionValChaMin && decisionValChaMin.includes("1")) ? "Yes" : "No";
        arrayofArrays.push({
            cwid: StudentCWID.value,
            term: CatalogYear.value,
            date: getDateforAdaptiveForm(),
            request: "Dropping a minor",
            requestFor: "Minor",
            requestType: "Drop",
            currentPlan: ChangeCurrentMinor.value,
            currentPlanCode: ChangeCurrentMinorAcadPlan.value,
            newPlan: "",
            newPlanCode: "",
            programAction: "PLNF",
            programActionReason: "DRPP",
            acadNumber: acadNumber,
            acadCarrer: acadPlan,
            strm: termnumber,
            upgrade: statusChaMin
        });
        arrayofArrays.push({
            cwid: StudentCWID.value,
            term: CatalogYear.value,
            date: getDateforAdaptiveForm(),
            request: "Adding a minor",
            requestFor: "Minor",
            requestType: "Add",
            currentPlan: "",
            currentPlanCode: "",
            newPlan: ChangeNewMinor.value,
            newPlanCode: ChangeNewMinorAcadPlan.value,
            programAction: "PLNF",
            programActionReason: "ADDP",
            acadNumber: acadNumber,
            acadCarrer: acadPlan,
            strm: termnumber,
            upgrade: statusChaMin
        });
    }

    // Declare a Certificate Block
    if (DeclareCertificateCHK.value === "1") {
        var decisionValCert = CertificateAction.value;
        var statusCert = (decisionValCert && decisionValCert.includes("1")) ? "Yes" : "No";
        var paCodeCert = window.certificatesResult ? "PLNF" : "PLNC";
        arrayofArrays.push({
            cwid: StudentCWID.value,
            term: CatalogYear.value,
            date: getDateforAdaptiveForm(),
            request: "Declaring a certificate",
            requestFor: "Certificate",
            requestType: "Add",
            currentPlan: "",
            currentPlanCode: "",
            newPlan: DeclareCertificate.value,
            newPlanCode: DeclareCertificateAcadPlan.value,
            programAction: paCodeCert,
            programActionReason: "ADDP",
            acadNumber: acadNumber,
            acadCarrer: acadPlan,
            strm: termnumber,
            upgrade: statusCert
        });
    }

    // Drop a Certificate Block
    if (DropCertificateCHK.value === "1") {
        arrayofArrays.push({
            cwid: StudentCWID.value,
            term: CatalogYear.value,
            date: getDateforAdaptiveForm(),
            request: "Dropping a certificate",
            requestFor: "Certificate",
            requestType: "Drop",
            currentPlan: DropCertificate.value,
            currentPlanCode: DropCertificateAcadPlan.value,
            newPlan: "",
            newPlanCode: "",
            programAction: "PLNF",
            programActionReason: "DRPP",
            acadNumber: acadNumber,
            acadCarrer: acadPlan,
            strm: termnumber,
            upgrade: "Yes"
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

function checkMinors(callback) {
    $.ajax({
        /*type: 'GET',
        url: "/bin/getCurrentMinors",
        data: {
            userID: workflow_initiator.value,
        },*/
        url: window.location.origin + "/bin/fullertonProxy",
        type: 'GET',
        data: {
            path: "getCurrentMinors",
            userID: workflow_initiator.value,
        },
        dataType: 'json',
        success: function(myresponse) {
            callback(myresponse && myresponse.length > 0);
        },
        error: function(xhr, status, error) {
            callback(false);
        }
    });
}

function checkCertificates(callback) {
    $.ajax({
        /*type: 'GET',
        url: "/bin/getCurrentCertificate",
        data: {
            userID: workflow_initiator.value,
        },*/
        url: window.location.origin + "/bin/fullertonProxy",
        type: 'GET',
        data: {
            path: "getCurrentCertificate",
            userID: workflow_initiator.value,
        },
        dataType: 'json',
        success: function(myresponse) {
            callback(myresponse && myresponse.length > 0);
        },
        error: function(xhr, status, error) {
            callback(false);
        }
    });
}
        }
	}
}
/**
 * @function major_minor_change_major_minor_change.generated_PeopleSoftUpdateSelection_valueCommit0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
major_minor_change_major_minor_change.generated_PeopleSoftUpdateSelection_valueCommit0 = function (scope) {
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
 * @function major_minor_change_major_minor_change.generated_textdraw_10903390401755164932602_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
major_minor_change_major_minor_change.generated_textdraw_10903390401755164932602_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.visible = false;
        }
	}
}
/**
 * @function major_minor_change_major_minor_change.generated_textdraw1754463333641_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
major_minor_change_major_minor_change.generated_textdraw1754463333641_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.visible = false;
        }
	}
}
/**
 * @function major_minor_change_major_minor_change.generated_MajorRecordsCHK_valueCommit0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
major_minor_change_major_minor_change.generated_MajorRecordsCHK_valueCommit0 = function (scope) {
    with(this) {
        with(scope) {
            if(this.value == 1){

  MajorRecordsSignature.enabled = false;
  
  if(CurrentMajorToNewMajorCHK.value == "1"){
    	MajorCode.value = NewMajorAcadPlanCode.value;
  }
  
  if (MajorRecordsDate.value === null) {
      /*var dateString = new Date().toLocaleString("en-US", {
        timeZone: (Intl.DateTimeFormat().resolvedOptions().timeZone)
      }).replace(/[^ -~]/g, '');
      var dateObject = new Date(dateString);
      var curyear = dateObject.getFullYear();
      var curyearMonth = dateObject.getMonth() + 1;
      var curyearDay = dateObject.getDate();
      var d = (curyear + "-" + curyearMonth + "-" + curyearDay);
      MajorRecordsDate.value = d;*/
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
 * @function major_minor_change_major_minor_change.generated_MajorRecordsCHK_valueCommit1
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
major_minor_change_major_minor_change.generated_MajorRecordsCHK_valueCommit1 = function (scope) {
    with(this) {
        with(scope) {
            if(StageIndicator.value == "ToRecords"){
  if(this.value == "1"){

     $.ajax({

       type: 'GET', 

       url:"/bin/getLoggedUserDetails",

       dataType: 'json',

       success: function(myresponse){

           MajorBy.value = myresponse.userName;
           MajorRecordsSignature.value = myresponse.userName;
       }
    });
  }
}

        }
	}
}
/**
 * @function major_minor_change_major_minor_change.generated_MajorRecordsDate_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
major_minor_change_major_minor_change.generated_MajorRecordsDate_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.enabled = false;
        }
	}
}
/**
 * @function major_minor_change_major_minor_change.generated_MajorCode_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
major_minor_change_major_minor_change.generated_MajorCode_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.enabled = false;
        }
	}
}
/**
 * @function major_minor_change_major_minor_change.generated_MajorBy_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
major_minor_change_major_minor_change.generated_MajorBy_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.enabled = false;
        }
	}
}
/**
 * @function major_minor_change_major_minor_change.generated_AdditionalMajorRecordsCHK_valueCommit0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
major_minor_change_major_minor_change.generated_AdditionalMajorRecordsCHK_valueCommit0 = function (scope) {
    with(this) {
        with(scope) {
            if(this.value == 1){
	
  AdditionalMajorRecordsSignature.enabled = false;	

  if(AddSecondMajorCHK.value == "1"){
      SecondaMajorCode.value = AddSecondMajorAcadCode.value; 
  }
  
  if(ChangeAdditionalMajorCHK.value == "1"){
      SecondaMajorCode.value = ChangeAdditionalNewMajorAcadCode.value; 
  }
     
  if (AdditionalMajorRecordsDate.value === null) {
      /*var dateString = new Date().toLocaleString("en-US", {
        timeZone: (Intl.DateTimeFormat().resolvedOptions().timeZone)
      }).replace(/[^ -~]/g, '');
      var dateObject = new Date(dateString);
      var curyear = dateObject.getFullYear();
      var curyearMonth = dateObject.getMonth() + 1;
      var curyearDay = dateObject.getDate();
      var d = (curyear + "-" + curyearMonth + "-" + curyearDay);
      AdditionalMajorRecordsDate.value = d;*/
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
 * @function major_minor_change_major_minor_change.generated_AdditionalMajorRecordsCHK_valueCommit1
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
major_minor_change_major_minor_change.generated_AdditionalMajorRecordsCHK_valueCommit1 = function (scope) {
    with(this) {
        with(scope) {
            if(StageIndicator.value == "ToRecords"){
  if(this.value == "1"){

     $.ajax({

       type: 'GET', 

       url:"/bin/getLoggedUserDetails",

       dataType: 'json',

       success: function(myresponse){

           AdditionalMajorRecordsBy.value = myresponse.userName;
           AdditionalMajorRecordsSignature.value = myresponse.userName;
       }
    });
  }
}

        }
	}
}
/**
 * @function major_minor_change_major_minor_change.generated_AdditionalMajorRecordsDate_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
major_minor_change_major_minor_change.generated_AdditionalMajorRecordsDate_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.enabled = false;
        }
	}
}
/**
 * @function major_minor_change_major_minor_change.generated_SecondaMajorCode_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
major_minor_change_major_minor_change.generated_SecondaMajorCode_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.enabled = false;
        }
	}
}
/**
 * @function major_minor_change_major_minor_change.generated_AdditionalMajorRecordsBy_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
major_minor_change_major_minor_change.generated_AdditionalMajorRecordsBy_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.enabled = false;
        }
	}
}
/**
 * @function major_minor_change_major_minor_change.generated_MinorRecordsCHK_valueCommit0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
major_minor_change_major_minor_change.generated_MinorRecordsCHK_valueCommit0 = function (scope) {
    with(this) {
        with(scope) {
            if(StageIndicator.value == "ToRecords"){	
	if(this.value == "1"){
	  
		   $.ajax({

			 type: 'GET', 

			 url:"/bin/getLoggedInUserDetails",

			 dataType: 'json',

			 success: function(myresponse){	

				MinorBy.value = myresponse.userName;
				MinorRecordsSignature.value = myresponse.userName;
					
				MinorRecordsSignature.enabled = false;	
				
				if(DeclareMinorCHK.value == "1"){			
						FirstCode.value = DeclareMinorAcadPlan.value;
				}						
				else if(AddSecondOrThirdMinorCHK.value == "1"){
						SecondCode.value = AddSecondOrThirdMinorAcadPlan.value;
				}                   
				else if(DropMinorCHK.value == "1"){
						FirstCode.value = null;
				}
				else if(ChangeMinorCHK.value == "1"){				
						SecondCode.value = ChangeNewMinorAcadPlan.value;
				}else{
						FirstCode.value = null;	
						SecondCode.value = null;								
				}
								
				if (MinorRecordsDate.value === null) {
					/*var dateString = new Date().toLocaleString("en-US", {
						timeZone: (Intl.DateTimeFormat().resolvedOptions().timeZone)
					}).replace(/[^ -~]/g, '');
					var dateObject = new Date(dateString);
					var curyear = dateObject.getFullYear();
					var curyearMonth = dateObject.getMonth() + 1;
					var curyearDay = dateObject.getDate();
					var d = (curyear + "-" + curyearMonth + "-" + curyearDay);
					MinorRecordsDate.value = d;*/
					
					MinorRecordsDate.value = myresponse.SERVER_DATE;						
					MinorRecordsSignature.enabled = false;
				  
				} else {
					MinorRecordsDate.enabled = false;
					MinorRecordsSignature.enabled = false;
				}
			}	 
		});
	}else{
			MinorRecordsDate.value = null;
			MinorRecordsSignature.value = null;
			FirstCode.value = null;
			SecondCode.value = null;
			MinorBy.value = null;
	}
}


        }
	}
}
/**
 * @function major_minor_change_major_minor_change.generated_MinorRecordsDate_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
major_minor_change_major_minor_change.generated_MinorRecordsDate_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.enabled = false;
        }
	}
}
/**
 * @function major_minor_change_major_minor_change.generated_FirstCode_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
major_minor_change_major_minor_change.generated_FirstCode_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.enabled = false;
        }
	}
}
/**
 * @function major_minor_change_major_minor_change.generated_SecondCode_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
major_minor_change_major_minor_change.generated_SecondCode_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.enabled = false;
        }
	}
}
/**
 * @function major_minor_change_major_minor_change.generated_MinorBy_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
major_minor_change_major_minor_change.generated_MinorBy_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.enabled = false;
        }
	}
}
/**
 * @function major_minor_change_major_minor_change.generated_CertificateRecordsCHK_valueCommit0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
major_minor_change_major_minor_change.generated_CertificateRecordsCHK_valueCommit0 = function (scope) {
    with(this) {
        with(scope) {
            if(this.value == 1){
   
    CertificateRecordsSignature.enabled = false;   
      
  	if(DeclareCertificateCHK.value == "1"){
      	CertificateCode.value = DeclareCertificateAcadPlan.value;
    }else if(DropCertificateCHK.value == "1"){
      	CertificateCode.value = DropCertificateAcadPlan.value;
    }
  
    if (CertificateRecordsDate.value === null) {
      /*var dateString = new Date().toLocaleString("en-US", {
        timeZone: (Intl.DateTimeFormat().resolvedOptions().timeZone)
      }).replace(/[^ -~]/g, '');
      var dateObject = new Date(dateString);
      var curyear = dateObject.getFullYear();
      var curyearMonth = dateObject.getMonth() + 1;
      var curyearDay = dateObject.getDate();
      var d = (curyear + "-" + curyearMonth + "-" + curyearDay);
      CertificateRecordsDate.value = d;*/
      	$.ajax({

            type: 'GET',
            url: "/bin/getLoggedInUserDetails",
            dataType: 'json',

            success: function(myresponse) {				
                CertificateRecordsSignature.value = myresponse.userName;
              	CertificateBy.value = myresponse.userName;
                CertificateRecordsDate.value = myresponse.SERVER_DATE;
            },
            error: function(error) {
                alert("error block=" + error);
            }
      });
      CertificateRecordsSignature.enabled = false;
      
    } else {
        CertificateRecordsDate.enabled = false;
        CertificateRecordsSignature.enabled = false;
    }
}else{
    CertificateRecordsDate.value = null;
    CertificateRecordsSignature.value = null;
    CertificateBy.value = null;
    CertificateCode.value = null;  
}
        }
	}
}
/**
 * @function major_minor_change_major_minor_change.generated_CertificateRecordsCHK_valueCommit1
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
major_minor_change_major_minor_change.generated_CertificateRecordsCHK_valueCommit1 = function (scope) {
    with(this) {
        with(scope) {
            if(this.value == "1"){

   $.ajax({

     type: 'GET', 

     url:"/bin/getLoggedUserDetails",

     dataType: 'json',

     success: function(myresponse){

         CertificateBy.value = myresponse.userName;
         CertificateRecordsSignature.value = myresponse.userName;
    
        
     }
  });
}

        }
	}
}
/**
 * @function major_minor_change_major_minor_change.generated_CertificateRecordsDate_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
major_minor_change_major_minor_change.generated_CertificateRecordsDate_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.enabled = false;
        }
	}
}
/**
 * @function major_minor_change_major_minor_change.generated_CertificateCode_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
major_minor_change_major_minor_change.generated_CertificateCode_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.enabled = false;
        }
	}
}
/**
 * @function major_minor_change_major_minor_change.generated_CertificateBy_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
major_minor_change_major_minor_change.generated_CertificateBy_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.enabled = false;
        }
	}
}
/**
 * @function major_minor_change_major_minor_change.generated_DropMajorRecordsSignatureCHK_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
major_minor_change_major_minor_change.generated_DropMajorRecordsSignatureCHK_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.enabled = false;
        }
	}
}
/**
 * @function major_minor_change_major_minor_change.generated_DropMajorRecordsSignatureCHK_valueCommit0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
major_minor_change_major_minor_change.generated_DropMajorRecordsSignatureCHK_valueCommit0 = function (scope) {
    with(this) {
        with(scope) {
            if(this.value == 1){

	DropMajorRecordsSignature.enabled = false;

    if (DropMajorRecordsDate.value === null) {
      /*var dateString = new Date().toLocaleString("en-US", {
        timeZone: (Intl.DateTimeFormat().resolvedOptions().timeZone)
      }).replace(/[^ -~]/g, '');
      var dateObject = new Date(dateString);
      var curyear = dateObject.getFullYear();
      var curyearMonth = dateObject.getMonth() + 1;
      var curyearDay = dateObject.getDate();
      var d = (curyear + "-" + curyearMonth + "-" + curyearDay);
      DropMajorRecordsDate.value = d;*/
      $.ajax({

            type: 'GET',
            url: "/bin/getLoggedInUserDetails",
            dataType: 'json',

            success: function(myresponse) {				
                DropMajorRecordsSignature.value = myresponse.userName;
              	DropMajorRecordsBy.value = myresponse.userName;
                DropMajorRecordsDate.value = myresponse.SERVER_DATE;
            },
            error: function(error) {
                alert("error block=" + error);
            }
      });
      DropMajorRecordsSignature.enabled = false;
      
    } else {
        DropMajorRecordsDate.enabled = false;
        DropMajorRecordsSignature.enabled = false;
    }
}else{
    DropMajorRecordsDate.value = null;
  	DropMajorRecordsBy.value = null;
    DropMajorRecordsSignature.value = null;
}
        }
	}
}
/**
 * @function major_minor_change_major_minor_change.generated_DropMajorRecordsSignatureCHK_valueCommit1
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
major_minor_change_major_minor_change.generated_DropMajorRecordsSignatureCHK_valueCommit1 = function (scope) {
    with(this) {
        with(scope) {
            if(this.value == "1"){

   $.ajax({

     type: 'GET', 

     url:"/bin/getLoggedUserDetails",

     dataType: 'json',

     success: function(myresponse){

         DropMajorRecordsSignature.value = myresponse.userName;
	     DropMajorRecordsBy.value = myresponse.userName;
        
     }
  });
}

        }
	}
}
/**
 * @function major_minor_change_major_minor_change.generated_DropMajorRecordsSignature_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
major_minor_change_major_minor_change.generated_DropMajorRecordsSignature_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.enabled = false;
        }
	}
}
/**
 * @function major_minor_change_major_minor_change.generated_DropMajorRecordsDate_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
major_minor_change_major_minor_change.generated_DropMajorRecordsDate_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.enabled = false;
        }
	}
}
/**
 * @function major_minor_change_major_minor_change.generated_DropMajorRecordsBy_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
major_minor_change_major_minor_change.generated_DropMajorRecordsBy_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.enabled = false;
        }
	}
}
/**
 * @function major_minor_change_major_minor_change.generated_DropMinorRecordsSignatureCHK_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
major_minor_change_major_minor_change.generated_DropMinorRecordsSignatureCHK_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.enabled = false;
        }
	}
}
/**
 * @function major_minor_change_major_minor_change.generated_DropMinorRecordsSignatureCHK_valueCommit0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
major_minor_change_major_minor_change.generated_DropMinorRecordsSignatureCHK_valueCommit0 = function (scope) {
    with(this) {
        with(scope) {
            if(StageIndicator.value == "ToRecords"){
	if(this.value == 1){
		
        DropMinorRecordsSignature.enabled = false;

        if (DropMinorRecordsDate.value === null) {
          /*var dateString = new Date().toLocaleString("en-US", {
                      timeZone: (Intl.DateTimeFormat().resolvedOptions().timeZone)
                  }).replace(/[^ -~]/g, '');
                  var dateObject = new Date(dateString);
                  var curyear = dateObject.getFullYear();
                  var curyearMonth = dateObject.getMonth() + 1;
                  var curyearDay = dateObject.getDate();
                  var d = (curyear + "-" + curyearMonth + "-" + curyearDay);
                  DropMinorRecordsDate.value = d;*/

          $.ajax({

            type: 'GET',
            url: "/bin/getLoggedInUserDetails",
            dataType: 'json',

            success: function(myresponse) {				
                DropMinorRecordsSignature.value = myresponse.userName;
              	DropMinorRecordsBy.value = myresponse.userName;
                DropMinorRecordsDate.value = myresponse.SERVER_DATE;
            },
            error: function(error) {
              alert("error block=" + error);
            }
          });
          DropMinorRecordsSignature.enabled = false;

        } else {
            DropMinorRecordsDate.enabled = false;
            DropMinorRecordsSignature.enabled = false;
        }
	}else{
        DropMinorRecordsDate.value = null;
        DropMinorRecordsSignature.value = null;
        DropMinorRecordsBy.value = null;
      }
}



        }
	}
}
/**
 * @function major_minor_change_major_minor_change.generated_DropMinorRecordsSignatureCHK_valueCommit1
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
major_minor_change_major_minor_change.generated_DropMinorRecordsSignatureCHK_valueCommit1 = function (scope) {
    with(this) {
        with(scope) {
            if(this.value == "1"){

   $.ajax({

     type: 'GET', 

     url:"/bin/getLoggedUserDetails",

     dataType: 'json',

     success: function(myresponse){

         DropMinorRecordsBy.value = myresponse.userName;
         DropMinorRecordsSignature.value = myresponse.userName;
        
     }
  });
}

        }
	}
}
/**
 * @function major_minor_change_major_minor_change.generated_DropMinorRecordsSignature_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
major_minor_change_major_minor_change.generated_DropMinorRecordsSignature_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.enabled = false;
        }
	}
}
/**
 * @function major_minor_change_major_minor_change.generated_DropMinorRecordsDate_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
major_minor_change_major_minor_change.generated_DropMinorRecordsDate_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.enabled = false;
        }
	}
}
/**
 * @function major_minor_change_major_minor_change.generated_DropMinorRecordsBy_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
major_minor_change_major_minor_change.generated_DropMinorRecordsBy_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.enabled = false;
        }
	}
}
/**
 * @function major_minor_change_major_minor_change.generated_DropCertificateRecordsSignatureCHK_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
major_minor_change_major_minor_change.generated_DropCertificateRecordsSignatureCHK_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.enabled = false;
        }
	}
}
/**
 * @function major_minor_change_major_minor_change.generated_DropCertificateRecordsSignatureCHK_valueCommit0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
major_minor_change_major_minor_change.generated_DropCertificateRecordsSignatureCHK_valueCommit0 = function (scope) {
    with(this) {
        with(scope) {
            if(this.value == 1){

	DropCertificateRecordsSignature.enabled = false;

    if (DropCertificateRecordsDate.value === null) {
      /*var dateString = new Date().toLocaleString("en-US", {
                  timeZone: (Intl.DateTimeFormat().resolvedOptions().timeZone)
              }).replace(/[^ -~]/g, '');
              var dateObject = new Date(dateString);
              var curyear = dateObject.getFullYear();
              var curyearMonth = dateObject.getMonth() + 1;
              var curyearDay = dateObject.getDate();
              var d = (curyear + "-" + curyearMonth + "-" + curyearDay);
              DropCertificateRecordsDate.value = d;*/

      $.ajax({

        type: 'GET',
        url: "/bin/getLoggedInUserDetails",
        dataType: 'json',

        success: function(myresponse) {				
            DropCertificateRecordsSignature.value = myresponse.userName;
          	DropCertificateRecordsBy.value = myresponse.userName;
            DropCertificateRecordsDate.value = myresponse.SERVER_DATE;
        },
        error: function(error) {
          alert("error block=" + error);
        }
      });
      DropCertificateRecordsSignature.enabled = false;

    } else {
        DropCertificateRecordsDate.enabled = false;
        DropCertificateRecordsSignature.enabled = false;
    }
}else{
    DropCertificateRecordsDate.value = null;
  	DropCertificateRecordsBy.value = null;
    DropCertificateRecordsSignature.value = null;
}
        }
	}
}
/**
 * @function major_minor_change_major_minor_change.generated_DropCertificateRecordsSignatureCHK_valueCommit1
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
major_minor_change_major_minor_change.generated_DropCertificateRecordsSignatureCHK_valueCommit1 = function (scope) {
    with(this) {
        with(scope) {
            if(this.value == "1"){

   $.ajax({

     type: 'GET', 

     url:"/bin/getLoggedUserDetails",

     dataType: 'json',

     success: function(myresponse){

         DropCertificateRecordsBy.value = myresponse.userName;
       	 DropCertificateRecordsSignature.value = myresponse.userName;
        
     }
  });
}

        }
	}
}
/**
 * @function major_minor_change_major_minor_change.generated_DropCertificateRecordsSignature_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
major_minor_change_major_minor_change.generated_DropCertificateRecordsSignature_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.enabled = false;
        }
	}
}
/**
 * @function major_minor_change_major_minor_change.generated_DropCertificateRecordsDate_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
major_minor_change_major_minor_change.generated_DropCertificateRecordsDate_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.enabled = false;
        }
	}
}
/**
 * @function major_minor_change_major_minor_change.generated_DropCertificateRecordsBy_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
major_minor_change_major_minor_change.generated_DropCertificateRecordsBy_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.enabled = false;
        }
	}
}
/**
 * @function major_minor_change_major_minor_change.generated_HiddenPanel_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
major_minor_change_major_minor_change.generated_HiddenPanel_init0 = function (scope) {
    with(this) {
        with(scope) {
            this.visible = false;
        }
	}
}
/**
 * @function major_minor_change_major_minor_change.generated_LogUser_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
major_minor_change_major_minor_change.generated_LogUser_init0 = function (scope) {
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
 * @function major_minor_change_major_minor_change.generated_generateDOR_init0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
major_minor_change_major_minor_change.generated_generateDOR_init0 = function (scope) {
    with(this) {
        with(scope) {
            if(StageIndicator.value !== null){
this.visible = true;
}else{
  this.visible = false;
}
        }
	}
}
/**
 * @function major_minor_change_major_minor_change.generated_generateDOR_click0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
major_minor_change_major_minor_change.generated_generateDOR_click0 = function (scope) {
    with(this) {
        with(scope) {
            if(StageIndicator.value !== null){
getPdf();
}
function getPdf() {
    console.log("in view pdf");
    window.guideBridge.getDataXML({
        success: function(result) {
            var jsonData = new FormData();
            jsonData.append('data', result.data.replace(/&amp;/g, 'and'));
            jsonData.append('formPath', '/content/forms/af/major-minor-change/major_minor-change');
            jsonData.append('fileName', StudentFirstName.value + "_" + StudentLastName.value + "(" + StudentCWID.value + ")" + "_Major_Minor_Form_" + Date.now());          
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
 * @function major_minor_change_major_minor_change.generated_submit1589890835750_click0
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
major_minor_change_major_minor_change.generated_submit1589890835750_click0 = function (scope) {
    with(this) {
        with(scope) {
            //For description
aftiaDescCWID.value = StudentFirstName.value + " " + StudentLastName.value + " " + StudentCWID.value; 

HiddenEmailSubject.value = "Request for Undergraduate Change of Major - "+ StudentCWID.value; 


//var testEmail = "sapna.gupta@thoughtfocus.com";
//var testEmail = "yjayaram@fullerton.edu";
//var testEmail = "rama.devi@thoughtfocus.com"; 
//var testEmail = "ajeet.chhonkar@thoughtfocus.com";

/*HiddenChairEmailNewMajor.value = testEmail;
HiddenChairEmailSecondMajor.value = testEmail; 
HiddenChairEmailDropMajor.value = testEmail;
StudentEmail.value = testEmail;
HiddenMinorChairEmailAddress.value = testEmail;
HiddenCertificateChairEmailAddress.value = testEmail;*/ 


if(CurrentMajorToNewMajorCHK.value == "1"){
	var newMajorValue = NewMajor.value;
}
if(AddSecondMajorCHK.value == "1"){
	var additionalMajorValue = AddSecondMajor.value;
}
if(ChangeAdditionalMajorCHK.value == "1"){
	var changedAdditionalValue = ChangeAdditionalNewMajor.value;
}

if(CurrentMajorToNewMajorCHK.value == "1"){
	var newMajorValue = NewMajor.value;
	
}
if(AddSecondMajorCHK.value == "1"){
	var additionalMajorValue = AddSecondMajor.value;
}
if(ChangeAdditionalMajorCHK.value == "1"){
	var changedAdditionalValue = ChangeAdditionalNewMajor.value;
}

/* Start Variables for Undeclared validation */
var currentMajorValueForUndeclared = HiddenCurrentMajor.value;
var newMajorValueForUndeclared = NewMajor.value;
/* End Variables for Undeclared validation */

/* Start Variables for one Public Health concentration validation */
var currentMajorForPublicHealthConcentration = HiddenCurrentMajor.value; 
var newMajorValueForPublicHealthConcentration = NewMajor.value; 
var newAdditionalMajorValueForPublicHealthConcentration = AddSecondMajor.value; 
var changeAdditionalMajorValueForPublicHealthConcentration = ChangeAdditionalNewMajor.value; 
/* End Variables for one Public Health concentration validation */

var currentMajorValue = HiddenCurrentMajor.value;
var additionMajorToDropValue = CurrentMajorConcentrationColumn.value;
var declareMinorAcadPlanCodeAfterSlice;
var secondOrThirdMinorAcadPlanCodeAfterSlice;
var changeMinorAcadPlanCodeAfterSlice;
var dropCurrentAdditionalMajorSlicedValue;
var dropMinorAcadPlanSlicedValue;
var changedToNewAcadPlanSlicedValue;

 if(DropSecondMajorCHK.value == "1"){
	var dropCurrentAdditionalMajorValue = MajorToDropAcadPlanCode.value;
	dropCurrentAdditionalMajorSlicedValue = dropCurrentAdditionalMajorValue.slice(0, 6);
}

/* Start of Major, additional major and minor validation for the Acad plan is NOT similar */
var currentMajorDeclaredMinorFlag = false;
var declareMinorAcadPlanInJSONKeyFlag = false;
var secondORThirdMinorAcadPlanInJSONKeyFlag = false;
var changeMinorAcadPlanInJSONKeyFlag = false;
var currentMajorAcadPlanInJSONValueFlag = false;
var currentMajorSecondOrThirdMinorFlag = false;
var currentMajorChangedMinorFlag = false;
var newMajorDeclaredMinorFlag = false;
var newMajorSecondOrThirdMinorFlag = false;
var newMajorChangedMinorFlag = false;
var addAdditionalMajorDeclaredMinorFlag = false;
var addAdditionalMajorSecondOrThirdMinorFlag = false;
var addAdditionalMajorChangedMinorFlag = false;
var changeAdditionalMajorDeclaredMinorFlag = false;
var changeAdditionalMajorSecondOrThirdMinorFlag = false;
var changeAdditionalMajorChangedMinorFlag = false;
var declaredMinorValidationwithCurrentAdditionMajorFlag = false;
var addSecondOrThirdMinorValidationwithCurrentAdditionMajorFlag = false;
var changeMinorValidationwithCurrentAdditionMajorFlag = false;
var newMajorValidationWithAdditionalNewMajorForArtBAandBFAFlag = false;
var newMajorValidationWithAdditionalNewChangedMajorForArtBAandBFAFlag = false;
var dropCurrentAdditionalMajorToDeclaredMinorFlag = false;
var dropCurrentAdditionalMajorToSecondOrThirdMinorFlag = false;
var dropCurrentAdditionalMajorToChangedMinorFlag = false;
//Added on 04152021 - Start ***************************************
//To validate the change to new major without dropping current additional major
var newMajorToAdditionalCurrentMajorToDropFlag = false;

//Added on 04152021 - End ********************************************

var newMajorArtToAdditionalMajorFlag = false;
var newMajorArtToAdditionalChangedMajorFlag = false;
var newMajorMusicToAdditionalMajorFlag = false;
var newMajorMusicToAdditionalChangedMajorFlag = false;
var currentMinorToNewMajorValidationFlag = false;
var currentMinorToNewAdditionalMajorValidationFlag = false;
var currentMinorToNewChangedAdditionalMajorValidationFlag = false;
var declaredMinorValidationwithCurrentAdditionMajorJSONKeyFlag = false;
var addSecondOrThirdMinorValidationwithCurrentAdditionMajorJSONKeyFlag = false;
var changeMinorValidationwithCurrentAdditionMajorJSONKeyFlag = false;
var currentAdditionalMajorJSONKeyFlag = false;


if(HiddenCurrentMajorAcadCode.value !== null){
	var currentMajor = HiddenCurrentMajorAcadCode.value; 
	var currentMajorSlicedValue = currentMajor.slice(0, 6);
}

if(AddSecondMajorAcadCode.value !== null){
	var addAdditionalMajor = AddSecondMajorAcadCode.value;
	var addAdditionalMajorSlicedValue = addAdditionalMajor.slice(0, 9);
}

if(ChangeAdditionalNewMajorAcadCode.value !== null){
	var changeAdditionalMajor = ChangeAdditionalNewMajorAcadCode.value;
	var changeAdditionalMajorSlicedValue = changeAdditionalMajor.slice(0, 9);
}

/* Validating for current minor while dropping/changing minor with New Major */
if((CurrentMajorToNewMajorCHK.value == "1" || AddSecondMajorCHK.value == "1" || ChangeAdditionalMajorCHK.value == "1") && DropMinorCHK.value == "1"){
		var dropMinorAcadPlanValue = DropMinorAcadPlan.value;
		dropMinorAcadPlanSlicedValue = dropMinorAcadPlanValue.slice(0, 6);
}
if((CurrentMajorToNewMajorCHK.value == "1" || AddSecondMajorCHK.value == "1" || ChangeAdditionalMajorCHK.value == "1") && ChangeMinorCHK.value == "1"){
		var changedToNewAcadPlanValue = ChangeCurrentMinorAcadPlan.value;
		changedToNewAcadPlanSlicedValue = changedToNewAcadPlanValue.slice(0, 6);
}

var jsonObj = {
  				"29ADVTUMIN" : "29CMADUBA",
  				"29JOURUMIN" : "29CMJRUBA", 
  				"29PBRLUMIN" : "29CMPRUBA", 
  				"33ADEVUMIN" : "33CHAYUBS", 
  				"42ENTRUMIN" : "42BUENUBA", 
  				"42ISYSUMIN" : "42BAISUBA", 
  				"66CMBLUMIN" : "66BSCBUBS"
			};
debugger;
if((NewMajor.value == "Art, BA." || NewMajor.value == "Art,BFA.") && (AddSecondMajor.value == "Art, BA." || AddSecondMajor.value == "Art,BFA.")){
		newMajorArtToAdditionalMajorFlag = true;
}

if((NewMajor.value == "Art, BA." || NewMajor.value == "Art,BFA.") && (ChangeAdditionalNewMajor.value == "Art, BA." || ChangeAdditionalNewMajor.value == "Art,BFA.")){
		newMajorArtToAdditionalChangedMajorFlag = true;
}

if((NewMajor.value == "Music, BA." || NewMajor.value == "Music, BM.") && (AddSecondMajor.value == "Music, BA." || AddSecondMajor.value == "Music, BM.")){
		newMajorMusicToAdditionalMajorFlag = true;
}
if((NewMajor.value == "Music, BA." || NewMajor.value == "Music, BM.") && (ChangeAdditionalNewMajor.value == "Music, BA." || ChangeAdditionalNewMajor.value == "Music, BM.")){
		newMajorMusicToAdditionalChangedMajorFlag = true;
}

var currentAdditionalMajorListForDifferenAcadPlans = document.querySelector(".currentAdditionalMajorList select");
for(var s=1;s<currentAdditionalMajorListForDifferenAcadPlans.length;s++){
	var currAdditionalVal = currentAdditionalMajorListForDifferenAcadPlans[s].value;

}


for(var code in jsonObj){

	if(DeclareMinorAcadPlan.value == code && HiddenCurrentMajorAcadCode.value == jsonObj[code]){
		declareMinorAcadPlanInJSONKeyFlag = true;
	}
	if(AddSecondOrThirdMinorAcadPlan.value == code && HiddenCurrentMajorAcadCode.value == jsonObj[code]){
		secondORThirdMinorAcadPlanInJSONKeyFlag = true;
	}
	if(ChangeNewMinorAcadPlan.value == code && HiddenCurrentMajorAcadCode.value == jsonObj[code]){
		changeMinorAcadPlanInJSONKeyFlag = true;
	}
	
	if(DeclareMinorAcadPlan.value == code && CurrentMajorAcadPlanCode.value === null && CurrentMajorToNewMajorCHK.value === null){
			currentMajorDeclaredMinorFlag = true;
	}
	
	if(AddSecondOrThirdMinorAcadPlan.value == code && CurrentMajorAcadPlanCode.value === null && CurrentMajorToNewMajorCHK.value === null){
			currentMajorSecondOrThirdMinorFlag = true;
	}
	
	if(ChangeNewMinorAcadPlan.value == code && CurrentMajorAcadPlanCode.value === null && CurrentMajorToNewMajorCHK.value === null){
			currentMajorChangedMinorFlag = true;
	}
	
	if(DeclareMinorAcadPlan.value == code && NewMajorAcadPlanCode.value == jsonObj[code]){
			newMajorDeclaredMinorFlag = true;
	}
	
	if(AddSecondOrThirdMinorAcadPlan.value == code && NewMajorAcadPlanCode.value == jsonObj[code]){
			newMajorSecondOrThirdMinorFlag = true;
	}
	 
	if(ChangeNewMinorAcadPlan.value == code && NewMajorAcadPlanCode.value == jsonObj[code]){
			newMajorChangedMinorFlag = true;
	}
	
	if(DeclareMinorAcadPlan.value == code && addAdditionalMajorSlicedValue == jsonObj[code]){
			addAdditionalMajorDeclaredMinorFlag = true;
	}
	
	if(AddSecondOrThirdMinorAcadPlan.value == code && addAdditionalMajorSlicedValue == jsonObj[code]){
			addAdditionalMajorSecondOrThirdMinorFlag = true;
	}
	
	if(ChangeNewMinorAcadPlan.value == code && addAdditionalMajorSlicedValue == jsonObj[code]){
			addAdditionalMajorChangedMinorFlag = true;
	}
	
	if(DeclareMinorAcadPlan.value == code && changeAdditionalMajorSlicedValue == jsonObj[code]){
			changeAdditionalMajorDeclaredMinorFlag = true;
	}
	
	if(AddSecondOrThirdMinorAcadPlan.value == code && changeAdditionalMajorSlicedValue == jsonObj[code]){
			changeAdditionalMajorSecondOrThirdMinorFlag = true;
	}
	
	if(ChangeNewMinorAcadPlan.value == code && changeAdditionalMajorSlicedValue == jsonObj[code]){
			changeAdditionalMajorChangedMinorFlag = true;
	}
	
	if(DeclareMinorAcadPlan.value == code && currAdditionalVal == jsonObj[code]){
			declaredMinorValidationwithCurrentAdditionMajorJSONKeyFlag = true;
	}
			
	if(AddSecondOrThirdMinorAcadPlan.value == code && currAdditionalVal == jsonObj[code]){
			addSecondOrThirdMinorValidationwithCurrentAdditionMajorJSONKeyFlag = true;
	}
	if(ChangeNewMinorAcadPlan.value == code && currAdditionalVal == jsonObj[code]){
			changeMinorValidationwithCurrentAdditionMajorJSONKeyFlag = true;
	}
	if(currAdditionalVal == jsonObj[code]){
			currentAdditionalMajorJSONKeyFlag = true;
	}
}	


if(CurrentMajorToNewMajorCHK.value !== null && NewMajorAcadPlanCode.value !== null){
	
  	var newMajorAcadPlanCode = NewMajorAcadPlanCode.value;
    var newMajorAcadPlanCodeAfterSlice = newMajorAcadPlanCode.slice(0, 6);
}

if(AddSecondMajorCHK.value !== null && AddSecondMajorAcadCode.value !== null){
  	var newAdditionalMajorAcadPlanCode = AddSecondMajorAcadCode.value; 
    var newAdditionalMajorAcadPlanCodeAfterSlice = newAdditionalMajorAcadPlanCode.slice(0, 6);
}

if(ChangeAdditionalMajorCHK.value !== null && ChangeAdditionalNewMajorAcadCode.value !== null){ 
	var changeAdditionalNewMajorAcadPlanCode = ChangeAdditionalNewMajorAcadCode.value;
	var changeAdditionalNewMajorAcadPlanCodeAfterSlice = changeAdditionalNewMajorAcadPlanCode.slice(0, 6); 
}

if(DeclareMinorCHK.value !== null && DeclareMinorAcadPlan.value !== null){
  	var declareMinorAcadPlanCode = DeclareMinorAcadPlan.value;
    declareMinorAcadPlanCodeAfterSlice = declareMinorAcadPlanCode.slice(0, 6); 
   
}
if(AddSecondOrThirdMinorCHK.value !== null && AddSecondOrThirdMinorAcadPlan.value !== null){
  	var secondOrThirdMinorAcadPlanCode = AddSecondOrThirdMinorAcadPlan.value;
	secondOrThirdMinorAcadPlanCodeAfterSlice = secondOrThirdMinorAcadPlanCode.slice(0, 6);
  	
}
if(ChangeMinorCHK.value !== null && ChangeNewMinorAcadPlan.value !== null){ 
	var changeMinorAcadPlanCode = ChangeNewMinorAcadPlan.value;
	changeMinorAcadPlanCodeAfterSlice = changeMinorAcadPlanCode.slice(0, 6); 
}


/* Validating for current minor while dropping/changing minor with New Major */
if((dropMinorAcadPlanSlicedValue || changedToNewAcadPlanSlicedValue) == newMajorAcadPlanCodeAfterSlice){
	currentMinorToNewMajorValidationFlag = true;
}
if((dropMinorAcadPlanSlicedValue || changedToNewAcadPlanSlicedValue) == newAdditionalMajorAcadPlanCodeAfterSlice){
	currentMinorToNewAdditionalMajorValidationFlag = true;
}
if((dropMinorAcadPlanSlicedValue || changedToNewAcadPlanSlicedValue) == changeAdditionalNewMajorAcadPlanCodeAfterSlice){
	currentMinorToNewChangedAdditionalMajorValidationFlag = true;
}



if(dropCurrentAdditionalMajorSlicedValue == declareMinorAcadPlanCodeAfterSlice){
	dropCurrentAdditionalMajorToDeclaredMinorFlag = true;
}
if(dropCurrentAdditionalMajorSlicedValue == secondOrThirdMinorAcadPlanCodeAfterSlice){
	dropCurrentAdditionalMajorToSecondOrThirdMinorFlag = true;
}
if(dropCurrentAdditionalMajorSlicedValue == changeMinorAcadPlanCodeAfterSlice){
	dropCurrentAdditionalMajorToChangedMinorFlag = true;
}



//For validating the minor with the current Additional Major
var currentAdditionalMajorList = document.querySelector(".HiddenCurrentAdditionalMajorList1 select");
for(var s=1;s<currentAdditionalMajorList.length;s++){
	//alert("the current additional Major list is = " + currentAdditionalMajorList[s].value);
	if(currentAdditionalMajorList[s].value == declareMinorAcadPlanCodeAfterSlice){
			declaredMinorValidationwithCurrentAdditionMajorFlag = true;
	}
	else if(currentAdditionalMajorList[s].value == secondOrThirdMinorAcadPlanCodeAfterSlice){
			addSecondOrThirdMinorValidationwithCurrentAdditionMajorFlag = true;
	}
	else if(currentAdditionalMajorList[s].value == changeMinorAcadPlanCodeAfterSlice){
			changeMinorValidationwithCurrentAdditionMajorFlag = true;
	}
}

//Added on 04152021 - Start ***************************************
//Start of validation to change to new major without dropping current additional major
var currentAdditionalMajorList = document.querySelector(".HiddenCurrentAdditionalMajorList1 select");
var currentAdditionalMajorListArray = [];
for(var ab=0; ab<currentAdditionalMajorList.length; ab++){
	currentAdditionalMajorListArray.push(currentAdditionalMajorList[ab].value);
	
	if(currentAdditionalMajorListArray[ab] == newMajorAcadPlanCodeAfterSlice){
		newMajorToAdditionalCurrentMajorToDropFlag = true;
	}
}
//End of validation to change to new major without dropping current additional major
//Added on 04152021 - End ********************************************

if(CurrentMajorToNewMajorCHK.value !== null && (NewMajor.value === null || NewMajor.value=== 'Select Major/Concentration')){
	guideBridge.setFocus("guide[0].guide1[0].guideRootPanel[0].MajorMinorActions[0].ChangeCurrentMajorToNewMajorPanel[0].CurrentMajorToNewMajorPanel[0].NewMajor[0]");
  	showErrorModal("Field Name: New Major/Concentration on Tab (A)","Please select new Major/Concentration");  	
}
else if(AddSecondMajorCHK.value !== null && (AddSecondMajor.value === null ||  AddSecondMajor.value === 'Select Major/Concentration')){
	guideBridge.setFocus("guide[0].guide1[0].guideRootPanel[0].MajorMinorActions[0].DoubleMajors[0].AddSecondMajorPanel[0].AddSecondMajor[0]");
  	showErrorModal("Field Name: Add Additional Major/Concentration on Tab (B)","Please select new additional Major/Concentration");
  	
}
else if(ChangeAdditionalMajorCHK.value !== null && (ChangeAdditionalCurrentMajor.value === null || ChangeAdditionalCurrentMajor.value === 'Select Major/Concentration')){
	  guideBridge.setFocus("guide[0].guide1[0].guideRootPanel[0].MajorMinorActions[0].DoubleMajors[0].ChangeAdditionalMajorPanel[0].ChangeAdditionalCurrentMajor[0]");
      showErrorModal("Field Name: Select Current and New Major/Concentration on Tab (B)","Please select current and new additional Major/Concentration to change");

}
else if(ChangeAdditionalMajorCHK.value !== null && (ChangeAdditionalNewMajor.value === null || ChangeAdditionalNewMajor.value === 'Select Major/Concentration')){
	guideBridge.setFocus("guide[0].guide1[0].guideRootPanel[0].MajorMinorActions[0].DoubleMajors[0].ChangeAdditionalMajorPanel[0].ChangeAdditionalCurrentMajor[0]");
  	showErrorModal("Field Name: Select new Major/Concentration on Tab (B)","Please select new additional Major/Concentration to change");
}
else if(DropSecondMajorCHK.value !== null && (MajorToDrop.value === null || MajorToDrop.value === 'Select Major/Concentration')){
	guideBridge.setFocus("guide[0].guide1[0].guideRootPanel[0].MajorMinorActions[0].DoubleMajors[0].DropSecondMajorPanel[0].MajorToDrop[0]");
  	showErrorModal("Field Name: Select Major/Concentration To Drop on Tab (B)","Please select additional Major/Concentration to drop");
}
else if(DeclareMinorCHK.value !== null && (DeclareMinor.value === null || DeclareMinor.value === 'Select Minor')){
	guideBridge.setFocus("guide[0].guide1[0].guideRootPanel[0].MajorMinorActions[0].MinorPanel[0].DeclareMinorPanel[0].DeclareMinor[0]");
  	showErrorModal("Field Name: Declare a minor on Tab (C)","Please select new minor to declare");
}
else if(AddSecondOrThirdMinorCHK.value !== null && (AddSecondOrThirdMinor.value === null || AddSecondOrThirdMinor.value === 'Select Minor')){
	guideBridge.setFocus("guide[0].guide1[0].guideRootPanel[0].MajorMinorActions[0].MinorPanel[0].AddSecondOrThirdMinorPanel[0].AddSecondOrThirdMinor[0]");
  	showErrorModal("Field Name: Add second/or a third minor on Tab (C)","Please select new minor to add");
}
else if(DropMinorCHK.value !== null && (DropMinor.value === null || DropMinor.value === 'Select Minor')){
	guideBridge.setFocus("guide[0].guide1[0].guideRootPanel[0].MajorMinorActions[0].MinorPanel[0].DropMinorPanel[0].DropMinor[0]");
  	showErrorModal("Field Name: Drop a minor on Tab (C)","Please select a minor to drop");
}
else if(ChangeMinorCHK.value !== null && (ChangeCurrentMinor.value === null || ChangeCurrentMinor.value === 'Select Minor') ){
	guideBridge.setFocus("guide[0].guide1[0].guideRootPanel[0].MajorMinorActions[0].MinorPanel[0].ChangeCurrentMinorPanel[0].ChangeCurrentMinor[0]");
  	showErrorModal("Field Name: Select Current Minor on Tab (C)","Please select a minor to change"); 
  
}
else if(ChangeMinorCHK.value !== null && (ChangeNewMinor.value === null || ChangeNewMinor.value === 'Select Minor')){
	guideBridge.setFocus("guide[0].guide1[0].guideRootPanel[0].MajorMinorActions[0].MinorPanel[0].ChangeCurrentMinorPanel[0].ChangeNewMinor[0]");
  	showErrorModal("Field Name: Select New Minor on Tab (C)","Please select a minor to change"); 
  
} 
else if(CurrentMajorToNewMajorCHK.value === null && (currentMajorSlicedValue == newAdditionalMajorAcadPlanCodeAfterSlice) && (CurrentMajorAcadPlanCode.value !== null || AddSecondMajorAcadCode.value !== null )){
	  guideBridge.setFocus("guide[0].guide1[0].guideRootPanel[0].MajorMinorActions[0].DoubleMajors[0].AddSecondMajorPanel[0].AddSecondMajor[0]");
	  showErrorModal("Alert !","Your current major is same as the new additional major/concentration");
	  AddSecondMajor.value = "Select Major/Concentration";
	  AddSecondMajorAcadCode.value = null;
}


/* Start of Art, BA and Art, BFA AND Music, BA and Music BM */
else if((newAdditionalMajorAcadPlanCodeAfterSlice == newMajorAcadPlanCodeAfterSlice) && (AddSecondMajorAcadCode.value !== null && NewMajorAcadPlanCode.value !== null) && 
(newMajorArtToAdditionalMajorFlag === false && newMajorMusicToAdditionalMajorFlag === false)){
	guideBridge.setFocus("guide[0].guide1[0].guideRootPanel[0].MajorMinorActions[0].DoubleMajors[0].AddSecondMajorPanel[0].AddSecondMajor[0]");
	  showErrorModal("Alert !","Your new major is same as the new additional major/concentration");
	  AddSecondMajor.value = "Select Major/Concentration";
	  AddSecondMajorAcadCode.value = null;
}
else if((changeAdditionalNewMajorAcadPlanCodeAfterSlice == newMajorAcadPlanCodeAfterSlice) && (ChangeAdditionalNewMajorAcadCode.value !== null && NewMajorAcadPlanCode.value !== null) && (newMajorArtToAdditionalChangedMajorFlag === false && newMajorMusicToAdditionalChangedMajorFlag === false)){
	guideBridge.setFocus("guide[0].guide1[0].guideRootPanel[0].MajorMinorActions[0].DoubleMajors[0].ChangeAdditionalMajorPanel[0].ChangeAdditionalNewMajor[0]");
	  showErrorModal("Alert !","New changed major is same as the new major/concentration");
	  ChangeAdditionalNewMajor.value = "Select Major/Concentration";
	  ChangeAdditionalNewMajorAcadCode.value = null;
}
 /*End of Art, BA and Art, BFA AND BA and Music BM */
 
 
else if(CurrentMajorToNewMajorCHK.value === null && (currentMajorSlicedValue == changeAdditionalNewMajorAcadPlanCodeAfterSlice) && (CurrentMajorAcadPlanCode.value !== null || ChangeAdditionalNewMajorAcadCode.value !== null )){
	  guideBridge.setFocus("guide[0].guide1[0].guideRootPanel[0].MajorMinorActions[0].DoubleMajors[0].ChangeAdditionalMajorPanel[0].ChangeAdditionalNewMajor[0]");
	  showErrorModal("Alert !","New major/concentration is same as the changed additional new major/concentration");
	  ChangeAdditionalNewMajor.value = "Select Major/Concentration";
	  ChangeAdditionalNewMajorAcadCode.value = null;
}







/* Validating for current minor while dropping/changing minor with New Major 
else if(NewMajor.value !== "Select Major/Concentration" && currentMinorToNewMajorValidationFlag === false){
	  guideBridge.setFocus("guide[0].guide1[0].guideRootPanel[0].MajorMinorActions[0].ChangeCurrentMajorToNewMajorPanel[0].CurrentMajorToNewMajorPanel[0].NewMajor[0]");
	  showErrorModal("Alert !","New major/concentration is same as the current minor");
	  NewMajor.value = "Select Major/Concentration";
	  NewMajorAcadPlanCode.value = null;
}

else if(AddSecondMajor.value !== "Select Major/Concentration" && currentMinorToNewAdditionalMajorValidationFlag === false){
	  guideBridge.setFocus("guide[0].guide1[0].guideRootPanel[0].MajorMinorActions[0].DoubleMajors[0].AddSecondMajorPanel[0].AddSecondMajor[0]");
	  showErrorModal("Alert !","New major/concentration is same as the current minor");
	  NewMajor.value = "Select Major/Concentration";
	  NewMajorAcadPlanCode.value = null;
}

else if(ChangeAdditionalNewMajor.value !== "Select Major/Concentration" && currentMinorToNewChangedAdditionalMajorValidationFlag === false){
	  guideBridge.setFocus("guide[0].guide1[0].guideRootPanel[0].MajorMinorActions[0].DoubleMajors[0].ChangeAdditionalMajorPanel[0].ChangeAdditionalNewMajor[0]");
	  showErrorModal("Alert !","New major/concentration is same as the current minor");
	  NewMajor.value = "Select Major/Concentration";
	  NewMajorAcadPlanCode.value = null;
}

*/


/* Start of all Arts, Music and Sociology validations with minors */
//else if(ChangeAdditionalMajorCHK.value != "1" && DropSecondMajorCHK.value != "1" && additionMajorToDropValue.startsWith("Art")){
else if(ChangeAdditionalMajorCHK.value != "1" && DropSecondMajorCHK.value != "1" && additionMajorToDropValue.startsWith("Art") && DeclareMinor.value == "Art Minor"){
	  guideBridge.setFocus("guide[0].guide1[0].guideRootPanel[0].MajorMinorActions[0].MinorPanel[0].DeclareMinorPanel[0].DeclareMinor[0]");
	  showErrorModal("Alert !","Current additional major/concentration is same as the minor");
	  DeclareMinor.value = "Select Minor";
	  DeclareMinorAcadPlan.value = null;
}
//else if(ChangeAdditionalMajorCHK.value != "1" && DropSecondMajorCHK.value != "1" && additionMajorToDropValue.startsWith("Music")){
else if(ChangeAdditionalMajorCHK.value != "1" && DropSecondMajorCHK.value != "1" && additionMajorToDropValue.startsWith("Music") && DeclareMinor.value == "Music Minor"){
	  guideBridge.setFocus("guide[0].guide1[0].guideRootPanel[0].MajorMinorActions[0].MinorPanel[0].DeclareMinorPanel[0].DeclareMinor[0]");
	  showErrorModal("Alert !","Current additional major/concentration is same as the minor");
	  DeclareMinor.value = "Select Minor";
	  DeclareMinorAcadPlan.value = null;
}
//else if(ChangeAdditionalMajorCHK.value != "1" && DropSecondMajorCHK.value != "1" && additionMajorToDropValue.startsWith("Sociology")){
else if(ChangeAdditionalMajorCHK.value != "1" && DropSecondMajorCHK.value != "1" && additionMajorToDropValue.startsWith("Sociology") && DeclareMinor.value == "Sociology Minor"){
	  guideBridge.setFocus("guide[0].guide1[0].guideRootPanel[0].MajorMinorActions[0].MinorPanel[0].DeclareMinorPanel[0].DeclareMinor[0]");
	  showErrorModal("Alert !","Current additional major/concentration is same as the minor");
	  DeclareMinor.value = "Select Minor";
	  DeclareMinorAcadPlan.value = null;
}
else if(CurrentMajorToNewMajorCHK.value != "1" && DeclareMinorCHK.value == "1" && DeclareMinor.value == "Art Minor" && currentMajorValue.startsWith("Art")){
	  guideBridge.setFocus("guide[0].guide1[0].guideRootPanel[0].MajorMinorActions[0].MinorPanel[0].DeclareMinorPanel[0].DeclareMinor[0]");
	  showErrorModal("Alert !","Current major/concentration is same as the new declared minor");
	  DeclareMinor.value = "Select Minor";
	  DeclareMinorAcadPlan.value = null;
} 
else if(CurrentMajorToNewMajorCHK.value != "1" && AddSecondOrThirdMinorCHK.value == "1" && AddSecondOrThirdMinor.value == "Art Minor" && currentMajorValue.startsWith("Art")){
	  guideBridge.setFocus("guide[0].guide1[0].guideRootPanel[0].MajorMinorActions[0].MinorPanel[0].AddSecondOrThirdMinorPanel[0].AddSecondOrThirdMinor[0]");
	  showErrorModal("Alert !","Current major/concentration is same as the second or third minor");
	  AddSecondOrThirdMinor.value = "Select Minor";
	  AddSecondOrThirdMinorAcadPlan.value = null;
} 
else if(CurrentMajorToNewMajorCHK.value != "1" && ChangeMinorCHK.value == "1" && ChangeNewMinor.value == "Art Minor" && currentMajorValue.startsWith("Art")){
	  guideBridge.setFocus("guide[0].guide1[0].guideRootPanel[0].MajorMinorActions[0].MinorPanel[0].ChangeCurrentMinorPanel[0].ChangeNewMinor[0]");
	  showErrorModal("Alert !","Current major/concentration is same as the new changed minor");
	  ChangeNewMinor.value = "Select Minor";
	  ChangeNewMinorAcadPlan.value = null;
} 
else if(CurrentMajorToNewMajorCHK.value != "1" && DeclareMinorCHK.value == "1" && DeclareMinor.value == "Music Minor" && currentMajorValue.startsWith("Music")){
	  guideBridge.setFocus("guide[0].guide1[0].guideRootPanel[0].MajorMinorActions[0].MinorPanel[0].DeclareMinorPanel[0].DeclareMinor[0]");
	  showErrorModal("Alert !","Current major/concentration is same as the new declared minor");
	  DeclareMinor.value = "Select Minor";
	  DeclareMinorAcadPlan.value = null;
} 
else if(CurrentMajorToNewMajorCHK.value != "1" && AddSecondOrThirdMinorCHK.value == "1" && AddSecondOrThirdMinor.value == "Music Minor" && currentMajorValue.startsWith("Music")){
	  guideBridge.setFocus("guide[0].guide1[0].guideRootPanel[0].MajorMinorActions[0].MinorPanel[0].AddSecondOrThirdMinorPanel[0].AddSecondOrThirdMinor[0]");
	  showErrorModal("Alert !","Current major/concentration is same as the second or third minor");
	  AddSecondOrThirdMinor.value = "Select Minor";
	  AddSecondOrThirdMinorAcadPlan.value = null;
} 
else if(CurrentMajorToNewMajorCHK.value != "1" && ChangeMinorCHK.value == "1" && ChangeNewMinor.value == "Music Minor" && currentMajorValue.startsWith("Music")){
	  guideBridge.setFocus("guide[0].guide1[0].guideRootPanel[0].MajorMinorActions[0].MinorPanel[0].ChangeCurrentMinorPanel[0].ChangeNewMinor[0]");
	  showErrorModal("Alert !","Current major/concentration is same as the new changed minor");
	  ChangeNewMinor.value = "Select Minor";
	  ChangeNewMinorAcadPlan.value = null;
}
else if(CurrentMajorToNewMajorCHK.value != "1" && DeclareMinorCHK.value == "1" && DeclareMinor.value == "Sociology Minor" && currentMajorValue.startsWith("Sociology")){
	  guideBridge.setFocus("guide[0].guide1[0].guideRootPanel[0].MajorMinorActions[0].MinorPanel[0].DeclareMinorPanel[0].DeclareMinor[0]");
	  showErrorModal("Alert !","Current major/concentration is same as the new declared minor");
	  DeclareMinor.value = "Select Minor";
	  DeclareMinorAcadPlan.value = null;
} 
else if(CurrentMajorToNewMajorCHK.value != "1" && AddSecondOrThirdMinorCHK.value == "1" && AddSecondOrThirdMinor.value == "Sociology Minor" && currentMajorValue.startsWith("Sociology")){
	  guideBridge.setFocus("guide[0].guide1[0].guideRootPanel[0].MajorMinorActions[0].MinorPanel[0].AddSecondOrThirdMinorPanel[0].AddSecondOrThirdMinor[0]");
	  showErrorModal("Alert !","Current major/concentration is same as the second or third minor");
	  AddSecondOrThirdMinor.value = "Select Minor";
	  AddSecondOrThirdMinorAcadPlan.value = null;
} 
else if(CurrentMajorToNewMajorCHK.value != "1" && ChangeMinorCHK.value == "1" && ChangeNewMinor.value == "Sociology Minor" && currentMajorValue.startsWith("Sociology")){
	  guideBridge.setFocus("guide[0].guide1[0].guideRootPanel[0].MajorMinorActions[0].MinorPanel[0].ChangeCurrentMinorPanel[0].ChangeNewMinor[0]");
	  showErrorModal("Alert !","Current major/concentration is same as the new changed minor");
	  ChangeNewMinor.value = "Select Minor";
	  ChangeNewMinorAcadPlan.value = null;
}
else if(CurrentMajorToNewMajorCHK.value == "1" && DeclareMinorCHK.value == "1" && DeclareMinor.value == "Art Minor" && newMajorValue.startsWith("Art")){
	  guideBridge.setFocus("guide[0].guide1[0].guideRootPanel[0].MajorMinorActions[0].MinorPanel[0].DeclareMinorPanel[0].DeclareMinor[0]");
	  showErrorModal("Alert !","New major/concentration is same as the new declared minor");
	  DeclareMinor.value = "Select Minor";
	  DeclareMinorAcadPlan.value = null;
} 
else if(AddSecondMajorCHK.value == "1" && DeclareMinorCHK.value == "1" && DeclareMinor.value == "Art Minor" && additionalMajorValue.startsWith("Art")){
	  guideBridge.setFocus("guide[0].guide1[0].guideRootPanel[0].MajorMinorActions[0].MinorPanel[0].DeclareMinorPanel[0].DeclareMinor[0]");
	  showErrorModal("Alert !","New additional major/concentration is same as the new declared minor");
	  DeclareMinor.value = "Select Minor";
	  DeclareMinorAcadPlan.value = null;
} 
else if(ChangeAdditionalMajorCHK.value == "1" && DeclareMinorCHK.value == "1" && DeclareMinor.value == "Art Minor" && changedAdditionalValue.startsWith("Art")){
	  guideBridge.setFocus("guide[0].guide1[0].guideRootPanel[0].MajorMinorActions[0].MinorPanel[0].DeclareMinorPanel[0].DeclareMinor[0]");
	  showErrorModal("Alert !","New changed additional major/concentration is same as the new declared minor");
	  DeclareMinor.value = "Select Minor";
	  DeclareMinorAcadPlan.value = null;
} 
else if(CurrentMajorToNewMajorCHK.value == "1" && AddSecondOrThirdMinorCHK.value == "1" && AddSecondOrThirdMinor.value == "Art Minor" && newMajorValue.startsWith("Art")){
	  guideBridge.setFocus("guide[0].guide1[0].guideRootPanel[0].MajorMinorActions[0].MinorPanel[0].AddSecondOrThirdMinorPanel[0].AddSecondOrThirdMinor[0]");
	  showErrorModal("Alert !","New major/concentration is same as the second or third minor");
	  AddSecondOrThirdMinor.value = "Select Minor";
	  AddSecondOrThirdMinorAcadPlan.value = null;
} 
else if(AddSecondMajorCHK.value == "1" && AddSecondOrThirdMinorCHK.value == "1" && AddSecondOrThirdMinor.value == "Art Minor" && additionalMajorValue.startsWith("Art")){
	  guideBridge.setFocus("guide[0].guide1[0].guideRootPanel[0].MajorMinorActions[0].MinorPanel[0].AddSecondOrThirdMinorPanel[0].AddSecondOrThirdMinor[0]");
	  showErrorModal("Alert !","New additional major/concentration is same as the second or third minor");
	  AddSecondOrThirdMinor.value = "Select Minor";
	  AddSecondOrThirdMinorAcadPlan.value = null;
} 
else if(ChangeAdditionalMajorCHK.value == "1" && AddSecondOrThirdMinorCHK.value == "1" && AddSecondOrThirdMinor.value == "Art Minor" && changedAdditionalValue.startsWith("Art")){
	  guideBridge.setFocus("guide[0].guide1[0].guideRootPanel[0].MajorMinorActions[0].MinorPanel[0].AddSecondOrThirdMinorPanel[0].AddSecondOrThirdMinor[0]");
	  showErrorModal("Alert !","New changed additional major/concentration is same as the second or third minor");
	  AddSecondOrThirdMinor.value = "Select Minor";
	  AddSecondOrThirdMinorAcadPlan.value = null;
}
else if(CurrentMajorToNewMajorCHK.value == "1" && ChangeMinorCHK.value == "1" && ChangeNewMinor.value == "Art Minor" && newMajorValue.startsWith("Art")){
	  guideBridge.setFocus("guide[0].guide1[0].guideRootPanel[0].MajorMinorActions[0].MinorPanel[0].ChangeCurrentMinorPanel[0].ChangeNewMinor[0]");
	  showErrorModal("Alert !","New major/concentration is same as the changed new minor");
	  ChangeNewMinor.value = "Select Minor";
	  ChangeNewMinorAcadPlan.value = null;
} 
else if(AddSecondMajorCHK.value == "1" && ChangeMinorCHK.value == "1" && ChangeNewMinor.value == "Art Minor" && additionalMajorValue.startsWith("Art")){
	  guideBridge.setFocus("guide[0].guide1[0].guideRootPanel[0].MajorMinorActions[0].MinorPanel[0].ChangeCurrentMinorPanel[0].ChangeNewMinor[0]");
	  showErrorModal("Alert !","New additional major/concentration is same as the changed new minor");
	  ChangeNewMinor.value = "Select Minor";
	  ChangeNewMinorAcadPlan.value = null;
} 
else if(ChangeAdditionalMajorCHK.value == "1" && ChangeMinorCHK.value == "1" && ChangeNewMinor.value == "Art Minor" && changedAdditionalValue.startsWith("Art")){
	  guideBridge.setFocus("guide[0].guide1[0].guideRootPanel[0].MajorMinorActions[0].MinorPanel[0].ChangeCurrentMinorPanel[0].ChangeNewMinor[0]");
	  showErrorModal("Alert !","New changed additional major/concentration is same as the changed new minor");
	  ChangeNewMinor.value = "Select Minor";
	  ChangeNewMinorAcadPlan.value = null;
}
else if(CurrentMajorToNewMajorCHK.value == "1" && DeclareMinorCHK.value == "1" && DeclareMinor.value == "Music Minor" && newMajorValue.startsWith("Music")){
	  guideBridge.setFocus("guide[0].guide1[0].guideRootPanel[0].MajorMinorActions[0].MinorPanel[0].DeclareMinorPanel[0].DeclareMinor[0]");
	  showErrorModal("Alert !","New major/concentration is same as the new declared minor");
	  DeclareMinor.value = "Select Minor";
	  DeclareMinorAcadPlan.value = null;
} 
else if(AddSecondMajorCHK.value == "1" && DeclareMinorCHK.value == "1" && DeclareMinor.value == "Music Minor" && additionalMajorValue.startsWith("Music")){
	  guideBridge.setFocus("guide[0].guide1[0].guideRootPanel[0].MajorMinorActions[0].MinorPanel[0].DeclareMinorPanel[0].DeclareMinor[0]");
	  showErrorModal("Alert !","New additional major/concentration is same as the new declared minor");
	  DeclareMinor.value = "Select Minor";
	  DeclareMinorAcadPlan.value = null;
} 
else if(ChangeAdditionalMajorCHK.value == "1" && DeclareMinorCHK.value == "1" && DeclareMinor.value == "Music Minor" && changedAdditionalValue.startsWith("Music")){
	  guideBridge.setFocus("guide[0].guide1[0].guideRootPanel[0].MajorMinorActions[0].MinorPanel[0].DeclareMinorPanel[0].DeclareMinor[0]");
	  showErrorModal("Alert !","New changed additional major/concentration is same as the new declared minor");
	  DeclareMinor.value = "Select Minor";
	  DeclareMinorAcadPlan.value = null;
} 
else if(CurrentMajorToNewMajorCHK.value == "1" && AddSecondOrThirdMinorCHK.value == "1" && AddSecondOrThirdMinor.value == "Music Minor" && newMajorValue.startsWith("Music")){
	  guideBridge.setFocus("guide[0].guide1[0].guideRootPanel[0].MajorMinorActions[0].MinorPanel[0].AddSecondOrThirdMinorPanel[0].AddSecondOrThirdMinor[0]");
	  showErrorModal("Alert !","New major/concentration is same as the second or third minor");
	  AddSecondOrThirdMinor.value = "Select Minor";
	  AddSecondOrThirdMinorAcadPlan.value = null;
} 
else if(AddSecondMajorCHK.value == "1" && AddSecondOrThirdMinorCHK.value == "1" && AddSecondOrThirdMinor.value == "Music Minor" && additionalMajorValue.startsWith("Music")){
	  guideBridge.setFocus("guide[0].guide1[0].guideRootPanel[0].MajorMinorActions[0].MinorPanel[0].AddSecondOrThirdMinorPanel[0].AddSecondOrThirdMinor[0]");
	  showErrorModal("Alert !","New additional major/concentration is same as the second or third minor");
	  AddSecondOrThirdMinor.value = "Select Minor";
	  AddSecondOrThirdMinorAcadPlan.value = null;
} 
else if(ChangeAdditionalMajorCHK.value == "1" && AddSecondOrThirdMinorCHK.value == "1" && AddSecondOrThirdMinor.value == "Music Minor" && changedAdditionalValue.startsWith("Music")){
	  guideBridge.setFocus("guide[0].guide1[0].guideRootPanel[0].MajorMinorActions[0].MinorPanel[0].AddSecondOrThirdMinorPanel[0].AddSecondOrThirdMinor[0]");
	  showErrorModal("Alert !","New changed additional major/concentration is same as the second or third minor");
	  AddSecondOrThirdMinor.value = "Select Minor";
	  AddSecondOrThirdMinorAcadPlan.value = null;
}
else if(CurrentMajorToNewMajorCHK.value == "1" && ChangeMinorCHK.value == "1" && ChangeNewMinor.value == "Music Minor" && newMajorValue.startsWith("Music")){
	  guideBridge.setFocus("guide[0].guide1[0].guideRootPanel[0].MajorMinorActions[0].MinorPanel[0].ChangeCurrentMinorPanel[0].ChangeNewMinor[0]");
	  showErrorModal("Alert !","New major/concentration is same as the changed new minor");
	  ChangeNewMinor.value = "Select Minor";
	  ChangeNewMinorAcadPlan.value = null;
} 
else if(AddSecondMajorCHK.value == "1" && ChangeMinorCHK.value == "1" && ChangeNewMinor.value == "Music Minor" && additionalMajorValue.startsWith("Music")){
	  guideBridge.setFocus("guide[0].guide1[0].guideRootPanel[0].MajorMinorActions[0].MinorPanel[0].ChangeCurrentMinorPanel[0].ChangeNewMinor[0]");
	  showErrorModal("Alert !","New additional major/concentration is same as the changed new minor");
	  ChangeNewMinor.value = "Select Minor";
	  ChangeNewMinorAcadPlan.value = null;
} 
else if(ChangeAdditionalMajorCHK.value == "1" && ChangeMinorCHK.value == "1" && ChangeNewMinor.value == "Music Minor" && changedAdditionalValue.startsWith("Music")){
	  guideBridge.setFocus("guide[0].guide1[0].guideRootPanel[0].MajorMinorActions[0].MinorPanel[0].ChangeCurrentMinorPanel[0].ChangeNewMinor[0]");
	  showErrorModal("Alert !","New changed additional major/concentration is same as the changed new minor");
	  ChangeNewMinor.value = "Select Minor";
	  ChangeNewMinorAcadPlan.value = null;
}
else if(CurrentMajorToNewMajorCHK.value == "1" && DeclareMinorCHK.value == "1" && DeclareMinor.value == "Sociology Minor" && newMajorValue.startsWith("Sociology")){
	  guideBridge.setFocus("guide[0].guide1[0].guideRootPanel[0].MajorMinorActions[0].MinorPanel[0].DeclareMinorPanel[0].DeclareMinor[0]");
	  showErrorModal("Alert !","New major/concentration is same as the new declared minor");
	  DeclareMinor.value = "Select Minor";
	  DeclareMinorAcadPlan.value = null;
} 
else if(AddSecondMajorCHK.value == "1" && DeclareMinorCHK.value == "1" && DeclareMinor.value == "Sociology Minor" && additionalMajorValue.startsWith("Sociology")){
	  guideBridge.setFocus("guide[0].guide1[0].guideRootPanel[0].MajorMinorActions[0].MinorPanel[0].DeclareMinorPanel[0].DeclareMinor[0]");
	  showErrorModal("Alert !","New additional major/concentration is same as the new declared minor");
	  DeclareMinor.value = "Select Minor";
	  DeclareMinorAcadPlan.value = null;
} 
else if(ChangeAdditionalMajorCHK.value == "1" && DeclareMinorCHK.value == "1" && DeclareMinor.value == "Sociology Minor" && changedAdditionalValue.startsWith("Sociology")){
	  guideBridge.setFocus("guide[0].guide1[0].guideRootPanel[0].MajorMinorActions[0].MinorPanel[0].DeclareMinorPanel[0].DeclareMinor[0]");
	  showErrorModal("Alert !","New changed additional major/concentration is same as the new declared minor");
	  DeclareMinor.value = "Select Minor";
	  DeclareMinorAcadPlan.value = null;
} 
else if(CurrentMajorToNewMajorCHK.value == "1" && AddSecondOrThirdMinorCHK.value == "1" && AddSecondOrThirdMinor.value == "Sociology Minor" && newMajorValue.startsWith("Sociology")){
	  guideBridge.setFocus("guide[0].guide1[0].guideRootPanel[0].MajorMinorActions[0].MinorPanel[0].AddSecondOrThirdMinorPanel[0].AddSecondOrThirdMinor[0]");
	  showErrorModal("Alert !","New major/concentration is same as the second or third minor");
	  AddSecondOrThirdMinor.value = "Select Minor";
	  AddSecondOrThirdMinorAcadPlan.value = null;
} 
else if(AddSecondMajorCHK.value == "1" && AddSecondOrThirdMinorCHK.value == "1" && AddSecondOrThirdMinor.value == "Sociology Minor" && additionalMajorValue.startsWith("Sociology")){
	  guideBridge.setFocus("guide[0].guide1[0].guideRootPanel[0].MajorMinorActions[0].MinorPanel[0].AddSecondOrThirdMinorPanel[0].AddSecondOrThirdMinor[0]");
	  showErrorModal("Alert !","New additional major/concentration is same as the second or third minor");
	  AddSecondOrThirdMinor.value = "Select Minor";
	  AddSecondOrThirdMinorAcadPlan.value = null;
} 
else if(ChangeAdditionalMajorCHK.value == "1" && AddSecondOrThirdMinorCHK.value == "1" && AddSecondOrThirdMinor.value == "Sociology Minor" && changedAdditionalValue.startsWith("Sociology")){
	  guideBridge.setFocus("guide[0].guide1[0].guideRootPanel[0].MajorMinorActions[0].MinorPanel[0].AddSecondOrThirdMinorPanel[0].AddSecondOrThirdMinor[0]");
	  showErrorModal("Alert !","New changed additional major/concentration is same as the second or third minor");
	  AddSecondOrThirdMinor.value = "Select Minor";
	  AddSecondOrThirdMinorAcadPlan.value = null;
}
else if(CurrentMajorToNewMajorCHK.value == "1" && ChangeMinorCHK.value == "1" && ChangeNewMinor.value == "Sociology Minor" && newMajorValue.startsWith("Sociology")){
	  guideBridge.setFocus("guide[0].guide1[0].guideRootPanel[0].MajorMinorActions[0].MinorPanel[0].ChangeCurrentMinorPanel[0].ChangeNewMinor[0]");
	  showErrorModal("Alert !","New major/concentration is same as the changed new minor");
	  ChangeNewMinor.value = "Select Minor";
	  ChangeNewMinorAcadPlan.value = null;
} 
else if(AddSecondMajorCHK.value == "1" && ChangeMinorCHK.value == "1" && ChangeNewMinor.value == "Sociology Minor" && additionalMajorValue.startsWith("Sociology")){
	  guideBridge.setFocus("guide[0].guide1[0].guideRootPanel[0].MajorMinorActions[0].MinorPanel[0].ChangeCurrentMinorPanel[0].ChangeNewMinor[0]");
	  showErrorModal("Alert !","New additional major/concentration is same as the changed new minor");
	  ChangeNewMinor.value = "Select Minor";
	  ChangeNewMinorAcadPlan.value = null;
} 
else if(ChangeAdditionalMajorCHK.value == "1" && ChangeMinorCHK.value == "1" && ChangeNewMinor.value == "Sociology Minor" && changedAdditionalValue.startsWith("Sociology")){
	  guideBridge.setFocus("guide[0].guide1[0].guideRootPanel[0].MajorMinorActions[0].MinorPanel[0].ChangeCurrentMinorPanel[0].ChangeNewMinor[0]");
	  showErrorModal("Alert !","New changed additional major/concentration is same as the changed new minor");
	  ChangeNewMinor.value = "Select Minor";
	  ChangeNewMinorAcadPlan.value = null;
}
/* End of all Arts, Music and Sociology validations with minors */






else if(newMajorAcadPlanCodeAfterSlice == declareMinorAcadPlanCodeAfterSlice && NewMajorAcadPlanCode.value !== null && DeclareMinorAcadPlan.value !== null){
	  guideBridge.setFocus("guide[0].guide1[0].guideRootPanel[0].MajorMinorActions[0].MinorPanel[0].DeclareMinorPanel[0].DeclareMinor[0]");
	  showErrorModal("Alert !","New major/concentration is same as the new declared minor");
	  DeclareMinor.value = "Select Minor";
	  DeclareMinorAcadPlan.value = null;
}  
else if(newAdditionalMajorAcadPlanCodeAfterSlice == declareMinorAcadPlanCodeAfterSlice && AddSecondMajorAcadCode.value !== null && DeclareMinorAcadPlan.value !== null){
	  guideBridge.setFocus("guide[0].guide1[0].guideRootPanel[0].MajorMinorActions[0].MinorPanel[0].DeclareMinorPanel[0].DeclareMinor[0]");
	  showErrorModal("Alert !","New additional major is same as the new declared minor");
	  DeclareMinor.value = "Select Minor";
	  DeclareMinorAcadPlan.value = null;
  }	
else if(changeAdditionalNewMajorAcadPlanCodeAfterSlice == declareMinorAcadPlanCodeAfterSlice && ChangeAdditionalNewMajorAcadCode.value !== null && DeclareMinorAcadPlan.value !== null){
	  guideBridge.setFocus("guide[0].guide1[0].guideRootPanel[0].MajorMinorActions[0].MinorPanel[0].DeclareMinorPanel[0].DeclareMinor[0]");
	  showErrorModal("Alert !","New additional major/concentration is same as the new declared minor");
	  DeclareMinor.value = "Select Minor";
	  DeclareMinorAcadPlan.value = null;
}
else if(newMajorAcadPlanCodeAfterSlice == secondOrThirdMinorAcadPlanCodeAfterSlice && NewMajorAcadPlanCode.value !== null && AddSecondOrThirdMinorAcadPlan.value !== null){
	  guideBridge.setFocus("guide[0].guide1[0].guideRootPanel[0].MajorMinorActions[0].MinorPanel[0].AddSecondOrThirdMinorPanel[0].AddSecondOrThirdMinor[0]");
	  showErrorModal("Alert !","New major/concentration is same as the second or third declared minor");
	  AddSecondOrThirdMinor.value = "Select Minor";
	  AddSecondOrThirdMinorAcadPlan.value = null;
}  
else if(newAdditionalMajorAcadPlanCodeAfterSlice == secondOrThirdMinorAcadPlanCodeAfterSlice && AddSecondMajorAcadCode.value !== null && AddSecondOrThirdMinorAcadPlan.value !== null){
	  guideBridge.setFocus("guide[0].guide1[0].guideRootPanel[0].MajorMinorActions[0].MinorPanel[0].AddSecondOrThirdMinorPanel[0].AddSecondOrThirdMinor[0]");
	  showErrorModal("Alert !","New additional major is same as the second or third declared minor");
	  AddSecondOrThirdMinor.value = "Select Minor";
	  AddSecondOrThirdMinorAcadPlan.value = null;
}	
else if(changeAdditionalNewMajorAcadPlanCodeAfterSlice == secondOrThirdMinorAcadPlanCodeAfterSlice && ChangeAdditionalNewMajorAcadCode.value !== null && AddSecondOrThirdMinorAcadPlan.value !== null){
	  guideBridge.setFocus("guide[0].guide1[0].guideRootPanel[0].MajorMinorActions[0].MinorPanel[0].AddSecondOrThirdMinorPanel[0].AddSecondOrThirdMinor[0]");
	  showErrorModal("Alert !","New additional major is same as the second or third declared minor");
	  AddSecondOrThirdMinor.value = "Select Minor";
	  AddSecondOrThirdMinorAcadPlan.value = null;
}
else if(newMajorAcadPlanCodeAfterSlice == changeMinorAcadPlanCodeAfterSlice && NewMajorAcadPlanCode.value !== null && ChangeNewMinorAcadPlan.value !== null){
	  guideBridge.setFocus("guide[0].guide1[0].guideRootPanel[0].MajorMinorActions[0].MinorPanel[0].ChangeCurrentMinorPanel[0].ChangeNewMinor[0]");
	  showErrorModal("Alert !","New additional major is same as the changed new minor");
	  ChangeNewMinor.value = "Select Minor";
	  ChangeNewMinorAcadPlan.value = null;
  }  
else if(newAdditionalMajorAcadPlanCodeAfterSlice == changeMinorAcadPlanCodeAfterSlice && AddSecondMajorAcadCode.value !== null && ChangeNewMinorAcadPlan.value !== null){
	  guideBridge.setFocus("guide[0].guide1[0].guideRootPanel[0].MajorMinorActions[0].MinorPanel[0].ChangeCurrentMinorPanel[0].ChangeNewMinor[0]");	
	  showErrorModal("Alert !","New additional major is same as the new minor");
	  ChangeNewMinor.value = "Select Minor";
	  ChangeNewMinorAcadPlan.value = null;
  }	
else if(changeAdditionalNewMajorAcadPlanCodeAfterSlice == changeMinorAcadPlanCodeAfterSlice && ChangeAdditionalNewMajorAcadCode.value !== null && ChangeNewMinorAcadPlan.value !== null){
	  guideBridge.setFocus("guide[0].guide1[0].guideRootPanel[0].MajorMinorActions[0].MinorPanel[0].ChangeCurrentMinorPanel[0].ChangeNewMinor[0]");
	  showErrorModal("Alert !","New additional major is same as the new minor");
	  ChangeNewMinor.value = "Select Minor";
	  ChangeNewMinorAcadPlan.value = null;
}

else if(declaredMinorValidationwithCurrentAdditionMajorFlag === true && ChangeAdditionalMajorCHK.value === null && dropCurrentAdditionalMajorToDeclaredMinorFlag !== true){
	  guideBridge.setFocus("guide[0].guide1[0].guideRootPanel[0].MajorMinorActions[0].MinorPanel[0].DeclareMinorPanel[0].DeclareMinor[0]");
	  showErrorModal("Alert !","Current additional major is same as the new declared minor");
	  DeclareMinor.value = "Select Minor";
	  DeclareMinorAcadPlan.value = null;
}
else if(addSecondOrThirdMinorValidationwithCurrentAdditionMajorFlag === true && ChangeAdditionalMajorCHK.value === null && dropCurrentAdditionalMajorToSecondOrThirdMinorFlag !== true){
	  guideBridge.setFocus("guide[0].guide1[0].guideRootPanel[0].MajorMinorActions[0].MinorPanel[0].AddSecondOrThirdMinorPanel[0].AddSecondOrThirdMinor[0]");
	  showErrorModal("Alert !","Current additional major is same as the second or third minor");
	  AddSecondOrThirdMinor.value = "Select Minor";
	  AddSecondOrThirdMinorAcadPlan.value = null;
}
else if(changeMinorValidationwithCurrentAdditionMajorFlag === true && ChangeAdditionalMajorCHK.value === null && dropCurrentAdditionalMajorToChangedMinorFlag !== true){
	  guideBridge.setFocus("guide[0].guide1[0].guideRootPanel[0].MajorMinorActions[0].MinorPanel[0].ChangeCurrentMinorPanel[0].ChangeNewMinor[0]");
	  showErrorModal("Alert !","Current additional major is same as the new changed minor");
	  ChangeNewMinor.value = "Select Minor";
	  ChangeNewMinorAcadPlan.value = null;
}
else if(declaredMinorValidationwithCurrentAdditionMajorJSONKeyFlag === true && ChangeAdditionalMajorCHK.value === null && dropCurrentAdditionalMajorToDeclaredMinorFlag !== true){
	  guideBridge.setFocus("guide[0].guide1[0].guideRootPanel[0].MajorMinorActions[0].MinorPanel[0].DeclareMinorPanel[0].DeclareMinor[0]");
	  showErrorModal("Alert !","Current additional major is same as the new declared minor");
	  DeclareMinor.value = "Select Minor";
	  DeclareMinorAcadPlan.value = null;
}
else if(addSecondOrThirdMinorValidationwithCurrentAdditionMajorJSONKeyFlag === true && currentAdditionalMajorJSONKeyFlag === true && ChangeAdditionalMajorCHK.value === null){
	  guideBridge.setFocus("guide[0].guide1[0].guideRootPanel[0].MajorMinorActions[0].MinorPanel[0].AddSecondOrThirdMinorPanel[0].AddSecondOrThirdMinor[0]");
	  showErrorModal("Alert !","Current additional major is same as the second or third minor");
	  AddSecondOrThirdMinor.value = "Select Minor";
	  AddSecondOrThirdMinorAcadPlan.value = null;
}
else if(changeMinorValidationwithCurrentAdditionMajorJSONKeyFlag === true && currentAdditionalMajorJSONKeyFlag === true && ChangeAdditionalMajorCHK.value === null){
	  guideBridge.setFocus("guide[0].guide1[0].guideRootPanel[0].MajorMinorActions[0].MinorPanel[0].ChangeCurrentMinorPanel[0].ChangeNewMinor[0]");
	  showErrorModal("Alert !","Current additional major is same as the new changed minor");
	  ChangeNewMinor.value = "Select Minor";
	  ChangeNewMinorAcadPlan.value = null;
}

/* Start of major, additiona major & minor which DO NOT have similar codes validation var secondORThirdMinorAcadPlanInJSONKeyFlag = false;
var changeMinorAcadPlanInJSONKeyFlag = false;*/ 
else if(currentMajorDeclaredMinorFlag === true && declareMinorAcadPlanInJSONKeyFlag === true){
	  guideBridge.setFocus("guide[0].guide1[0].guideRootPanel[0].MajorMinorActions[0].MinorPanel[0].DeclareMinorPanel[0].DeclareMinor[0]");
	  showErrorModal("Alert !","Current major is same as the new declared minor");
	  DeclareMinor.value = "Select Minor";
	  DeclareMinorAcadPlan.value = null;
}
else if(currentMajorSecondOrThirdMinorFlag === true && secondORThirdMinorAcadPlanInJSONKeyFlag === true){
	  guideBridge.setFocus("guide[0].guide1[0].guideRootPanel[0].MajorMinorActions[0].MinorPanel[0].AddSecondOrThirdMinorPanel[0].AddSecondOrThirdMinor[0]");
	  showErrorModal("Alert !","Current major is same as the second or third declared minor cannot be same");
	  AddSecondOrThirdMinor.value = "Select Minor";
	  AddSecondOrThirdMinorAcadPlan.value = null;
}
else if(currentMajorChangedMinorFlag === true && changeMinorAcadPlanInJSONKeyFlag === true){
	  guideBridge.setFocus("guide[0].guide1[0].guideRootPanel[0].MajorMinorActions[0].MinorPanel[0].ChangeCurrentMinorPanel[0].ChangeNewMinor[0]");
	  showErrorModal("Alert !","Current major is same as the changed new minor cannot be same");
	  ChangeNewMinor.value = "Select Minor";
	  ChangeNewMinorAcadPlan.value = null;
}
else if(newMajorDeclaredMinorFlag === true){
	  guideBridge.setFocus("guide[0].guide1[0].guideRootPanel[0].MajorMinorActions[0].MinorPanel[0].DeclareMinorPanel[0].DeclareMinor[0]");
	  showErrorModal("Alert !","New major is same as the new declared minor");
	  DeclareMinor.value = "Select Minor";
	  DeclareMinorAcadPlan.value = null;
}
else if(newMajorSecondOrThirdMinorFlag === true){
	  guideBridge.setFocus("guide[0].guide1[0].guideRootPanel[0].MajorMinorActions[0].MinorPanel[0].AddSecondOrThirdMinorPanel[0].AddSecondOrThirdMinor[0]");
	  showErrorModal("Alert !","New major is same as the second or third declared minor");
	  AddSecondOrThirdMinor.value = "Select Minor";
	  AddSecondOrThirdMinorAcadPlan.value = null;
}
else if(newMajorChangedMinorFlag === true){
	  guideBridge.setFocus("guide[0].guide1[0].guideRootPanel[0].MajorMinorActions[0].MinorPanel[0].ChangeCurrentMinorPanel[0].ChangeNewMinor[0]");
	  showErrorModal("Alert !","New major is same as the changed new minor");
	  ChangeNewMinor.value = "Select Minor";
	  ChangeNewMinorAcadPlan.value = null;
}
else if(addAdditionalMajorDeclaredMinorFlag === true){
	  guideBridge.setFocus("guide[0].guide1[0].guideRootPanel[0].MajorMinorActions[0].MinorPanel[0].DeclareMinorPanel[0].DeclareMinor[0]");
	  showErrorModal("Alert !","New additional major is same as the new declared minor");
	  DeclareMinor.value = "Select Minor";
	  DeclareMinorAcadPlan.value = null;
}
else if(addAdditionalMajorSecondOrThirdMinorFlag === true){
	  guideBridge.setFocus("guide[0].guide1[0].guideRootPanel[0].MajorMinorActions[0].MinorPanel[0].AddSecondOrThirdMinorPanel[0].AddSecondOrThirdMinor[0]");
	  showErrorModal("Alert !","Additional major is same as the second or third declared minor");
	  AddSecondOrThirdMinor.value = "Select Minor";
	  AddSecondOrThirdMinorAcadPlan.value = null;
}
else if(addAdditionalMajorChangedMinorFlag === true){
	  guideBridge.setFocus("guide[0].guide1[0].guideRootPanel[0].MajorMinorActions[0].MinorPanel[0].ChangeCurrentMinorPanel[0].ChangeNewMinor[0]");
	  showErrorModal("Alert !","Additional major is same as the changed new minor");
	  ChangeNewMinor.value = "Select Minor";
	  ChangeNewMinorAcadPlan.value = null;
}
else if(changeAdditionalMajorDeclaredMinorFlag === true){
	  guideBridge.setFocus("guide[0].guide1[0].guideRootPanel[0].MajorMinorActions[0].MinorPanel[0].DeclareMinorPanel[0].DeclareMinor[0]");
	  showErrorModal("Alert !","Additional changed major is same as the new declared minor");
	  DeclareMinor.value = "Select Minor";
	  DeclareMinorAcadPlan.value = null;
}
else if(changeAdditionalMajorSecondOrThirdMinorFlag === true){
	  guideBridge.setFocus("guide[0].guide1[0].guideRootPanel[0].MajorMinorActions[0].MinorPanel[0].AddSecondOrThirdMinorPanel[0].AddSecondOrThirdMinor[0]");
	  showErrorModal("Alert !","Additional changed major is same as the second or third declared minor");
	  AddSecondOrThirdMinor.value = "Select Minor";
	  AddSecondOrThirdMinorAcadPlan.value = null;
}
else if(changeAdditionalMajorChangedMinorFlag === true){
	  guideBridge.setFocus("guide[0].guide1[0].guideRootPanel[0].MajorMinorActions[0].MinorPanel[0].ChangeCurrentMinorPanel[0].ChangeNewMinor[0]");
	  showErrorModal("Alert !","Additional changed major is same as the changed new minor");
	  ChangeNewMinor.value = "Select Minor";
	  ChangeNewMinorAcadPlan.value = null;
}
/* End of major, additiona major & minor which DO NOT have similar codes validation */

/* Start for UNDECLARED VALIDATION - Added on - 01/14/2021*/
else if((CurrentMajorToNewMajorCHK.value === null) && (currentMajorValueForUndeclared.includes("Undeclared")) && (AddSecondMajorAcadCode.value !== null)){
	guideBridge.setFocus("guide[0].guide1[0].guideRootPanel[0].MajorMinorActions[0].DoubleMajors[0].AddSecondMajorPanel[0].AddSecondMajor[0]");
	AddSecondMajor.value = "Select Major/Concentration";
	AddSecondMajorAcadCode.value = null;
  	showErrorModal("Alert !","An additional major/concentration cannot be added because of undeclared current major");
}

else if((CurrentMajorToNewMajorCHK.value === null) && (currentMajorValueForUndeclared.includes("Undeclared")) && (ChangeAdditionalNewMajorAcadCode.value !== null)){
	guideBridge.setFocus("guide[0].guide1[0].guideRootPanel[0].MajorMinorActions[0].DoubleMajors[0].ChangeAdditionalMajorPanel[0].ChangeAdditionalNewMajor[0]");
	ChangeAdditionalNewMajor.value = "Select Major/Concentration";
	ChangeAdditionalNewMajorAcadCode.value = null;
  	showErrorModal("Alert !","An additional change major/concentration cannot be added because of undeclared current major");
}

else if((CurrentMajorToNewMajorCHK.value !== null) && (newMajorValueForUndeclared.includes("Undeclared")) && (AddSecondMajorAcadCode.value !== null)){
	guideBridge.setFocus("guide[0].guide1[0].guideRootPanel[0].MajorMinorActions[0].DoubleMajors[0].AddSecondMajorPanel[0].AddSecondMajor[0]");
	AddSecondMajor.value = "Select Major/Concentration";
	AddSecondMajorAcadCode.value = null;
  	showErrorModal("Alert !","An additional major/concentration cannot be added because of undeclared new major");
}
else if((CurrentMajorToNewMajorCHK.value !== null) && (newMajorValueForUndeclared.includes("Undeclared")) && (ChangeAdditionalNewMajorAcadCode.value !== null)){
	guideBridge.setFocus("guide[0].guide1[0].guideRootPanel[0].MajorMinorActions[0].DoubleMajors[0].ChangeAdditionalMajorPanel[0].ChangeAdditionalNewMajor[0]");
	ChangeAdditionalNewMajor.value = "Select Major/Concentration";
	ChangeAdditionalNewMajorAcadCode.value = null;
  	showErrorModal("Alert !","An additional changed major/concentration cannot be added because of undeclared new major");
}
/* End for UNDECLARED VALIDATION */

// Start Public Health Majors should be allowed to add only 1 concentration validation  
else if((CurrentMajorToNewMajorCHK.value === null) && (currentMajorForPublicHealthConcentration.includes("Public Health")) && (currentMajorForPublicHealthConcentration.includes("Concentration")) && (AddSecondMajorCHK.value !== null) && (newAdditionalMajorValueForPublicHealthConcentration.includes("Public Health")) && (newAdditionalMajorValueForPublicHealthConcentration.includes("Concentration"))){ 

  		guideBridge.setFocus("guide[0].guide1[0].guideRootPanel[0].MajorMinorActions[0].DoubleMajors[0].AddSecondMajorPanel[0].AddSecondMajor[0]"); 
		AddSecondMajor.value = "Select Major/Concentration"; 
		AddSecondMajorAcadCode.value = null;
		showErrorModal("Alert !","Public Health cannot have more than one concentration"); 
} 
else if((CurrentMajorToNewMajorCHK.value === null) && (currentMajorForPublicHealthConcentration.includes("Public Health")) && (currentMajorForPublicHealthConcentration.includes("Concentration")) && (ChangeAdditionalMajorCHK.value !== null) && (changeAdditionalMajorValueForPublicHealthConcentration.includes("Public Health")) && (changeAdditionalMajorValueForPublicHealthConcentration.includes("Concentration"))){ 
		guideBridge.setFocus("guide[0].guide1[0].guideRootPanel[0].MajorMinorActions[0].DoubleMajors[0].ChangeAdditionalMajorPanel[0].ChangeAdditionalNewMajor[0]"); 
		ChangeAdditionalNewMajor.value = "Select Major/Concentration"; 
		ChangeAdditionalNewMajorAcadCode.value = null; 
		showErrorModal("Alert !","Public Health cannot have more than one concentration"); 
} 
else if((CurrentMajorToNewMajorCHK.value !== null) && (newMajorValueForPublicHealthConcentration.includes("Public Health")) && (newMajorValueForPublicHealthConcentration.includes("Concentration")) && (AddSecondMajorCHK.value !== null) && (newAdditionalMajorValueForPublicHealthConcentration.includes("Public Health")) && (newAdditionalMajorValueForPublicHealthConcentration.includes("Concentration"))){ 

		guideBridge.setFocus("guide[0].guide1[0].guideRootPanel[0].MajorMinorActions[0].DoubleMajors[0].AddSecondMajorPanel[0].AddSecondMajor[0]"); 
		AddSecondMajor.value = "Select Major/Concentration"; 
		AddSecondMajorAcadCode.value = null; 
		showErrorModal("Alert !","Public Health cannot have more than one concentration"); 
} 
else if((CurrentMajorToNewMajorCHK.value !== null) && (newMajorValueForPublicHealthConcentration.includes("Public Health")) && (newMajorValueForPublicHealthConcentration.includes("Concentration")) && (ChangeAdditionalMajorCHK.value !== null) && (changeAdditionalMajorValueForPublicHealthConcentration.includes("Public Health")) && (changeAdditionalMajorValueForPublicHealthConcentration.includes("Concentration"))){ 
		guideBridge.setFocus("guide[0].guide1[0].guideRootPanel[0].MajorMinorActions[0].DoubleMajors[0].ChangeAdditionalMajorPanel[0].ChangeAdditionalNewMajor[0]"); 
		ChangeAdditionalNewMajor.value = "Select Major/Concentration"; 
		ChangeAdditionalNewMajorAcadCode.value = null; 
		showErrorModal("Alert !","Public Health cannot have more than one concentration"); 
} 
//End Public Health Majors should be allowed to add only 1 concentration validation 

//Added on 04152021 - Start ***************************************
//Start of validation to change to new major without dropping current additional major
else if((CurrentMajorToNewMajorCHK.value !== null) && (NewMajorAcadPlanCode.value !== null) && (DropSecondMajorCHK.value === null) && (newMajorToAdditionalCurrentMajorToDropFlag == true)){
		guideBridge.setFocus("guide[0].guide1[0].guideRootPanel[0].MajorMinorActions[0].ChangeCurrentMajorToNewMajorPanel[0].CurrentMajorToNewMajorPanel[0].NewMajor[0]");
		NewMajor.value = "Select Major/Concentration";
		NewMajorAcadPlanCode.value = null;
		showErrorModal("Alert !","New major is same as current additional major. Please drop the current additional major first");
}
//End of validation to change to new major without dropping current additional major
//Added on 04152021 - End ********************************************


else if(DeclareCertificateCHK.value !== null && (DeclareCertificate.value === null || DeclareCertificate.value === 'Select Certificate')){
  	showErrorModal("Field Name: Declare a certificate on Tab (D)","Please select new certificate to declare");
}
else if(DropCertificateCHK.value !== null && (DropCertificate.value === null || DropCertificate.value === 'Select Certificate' )){
  	showErrorModal("Field Name: Drop a certificate on Tab (D)","Please select a certificate to drop");
}
else if(CurrentMajorToNewMajorCHK.value === null && AddSecondMajorCHK.value === null && ChangeAdditionalMajorCHK.value === null && DropSecondMajorCHK.value === null && DeclareMinorCHK.value === null && AddSecondOrThirdMinorCHK.value === null && DropMinorCHK.value === null && ChangeMinorCHK.value === null && DeclareCertificateCHK.value === null && DropCertificateCHK.value === null ){
  	
  	showErrorModal("Alert!","Please select at least one operation");
  	
}
else{ 

  	guideBridge.submit();
}



	
        }
	}
}
/**
 * @function major_minor_change_major_minor_change.generated_submit1589890835750_click1
 * @this currentComponent
 * @param {scope} scope in which code inside function will be executed.
 */
major_minor_change_major_minor_change.generated_submit1589890835750_click1 = function (scope) {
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
if(ChangeAdditionalMajorCHK.value == "1"){
	globalValue = globalValue + "Changing an additional major - " + ChangeAdditionalNewMajor.value + " (" +ChangeAdditionalNewMajorAcadCode.value + " ), ";
}
if(DropSecondMajorCHK.value == "1"){
	globalValue = globalValue + "Dropping an additional major - " + MajorToDrop.value + " (" +MajorToDropAcadPlanCode.value + " ), ";
}
if(DeclareMinorCHK.value == "1"){
	globalValue = globalValue + "Declaring a minor - " + DeclareMinor.value + " (" +DeclareMinorAcadPlan.value + " ), ";
}
if(AddSecondOrThirdMinorCHK.value == "1"){
	globalValue = globalValue + "Adding second or third minor - " + AddSecondOrThirdMinor.value + " (" +AddSecondOrThirdMinorAcadPlan.value + " ), ";
}
if(DropMinorCHK.value == "1"){
	globalValue = globalValue + "Dropping a minor - " + DropMinor.value + " (" +DropMinorAcadPlan.value + " ), ";
}
if(ChangeMinorCHK.value == "1"){
	globalValue = globalValue + "Changing a minor - " + ChangeNewMinor.value + " (" +ChangeNewMinorAcadPlan.value + " ), ";
}
if(DeclareCertificateCHK.value == "1"){
	globalValue = globalValue + "Declaring a certificate - " + DeclareCertificate.value + " (" +DeclareCertificateAcadPlan.value + " ), ";
}
if(DropCertificateCHK.value == "1"){
	globalValue = globalValue + "Dropping a certificate - " + DropCertificate.value + " (" +DropCertificateAcadPlan.value + " ), ";
}

var globalValueCommaIndex = globalValue.lastIndexOf(", ");
var requestSummary = globalValue.substring(0,globalValueCommaIndex);

EmailDataStudentRequest.value = requestSummary; 


        }
	}
}
