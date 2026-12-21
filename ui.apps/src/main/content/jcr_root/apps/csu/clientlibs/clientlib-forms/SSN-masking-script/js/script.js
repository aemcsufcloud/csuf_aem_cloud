function getSSN(displayType, ssnValue){	
	if(ssnValue && ssnValue.length == 9){
		if(displayType == "actual") {
			return ssnValue.substr(0, 3)+"-"+ssnValue.substr(3, 2)+"-"+ssnValue.substr(5, 4);
		}
		else {
			return 'XXX-' + 'XX-' + ssnValue.substr(5, 4);
		}
	}
	else{
		return "invalid ssn";
	}
}