function validateForm() {
    const errorSpan1 = document.getElementById("errorSpan1");
    const errorSpan2 = document.getElementById("errorSpan2");
    const errorSpan3 = document.getElementById("errorSpan3");
    const errorSpan4 = document.getElementById("errorSpan4");
    const errorSpan5 = document.getElementById("errorSpan5");
    const errorSpan6 = document.getElementById("errorSpan6");
    const errorSpan7 = document.getElementById("errorSpan7");
    const errorSpan8 = document.getElementById("errorSpan8");
    const errorSpan9 = document.getElementById("errorSpan9");


    errorSpan1.innerHTML = "";
    errorSpan2.innerHTML = "";
    errorSpan3.innerHTML = "";
    errorSpan4.innerHTML = "";
    errorSpan5.innerHTML = "";
    errorSpan6.innerHTML = "";
    errorSpan7.innerHTML = "";
    errorSpan8.innerHTML = "";
    errorSpan9.innerHTML = "";

    let isValid = true;
    const today = new Date();

    const fNameInput = document.getElementById("fName");
    const bDayInput = document.getElementById("bDay");
    const emailInput = document.getElementById("email");
    const uNameInput = document.getElementById("uName");
    const pWordInput = document.getElementById("pWord");
    const cPWordInput = document.getElementById("cPWord");
    const sexInput = document.getElementsByName("sex");
    const interestInput = document.getElementsByName("interest");
    const sharingInput = document.getElementsByName("sharing");
    
    const name = fNameInput.value.trim();
    const bDay = bDayInput.value.trim();
    const email = emailInput.value.trim();
    const username = uNameInput.value.trim();
    const password = pWordInput.value;
    const confirmPassword = cPWordInput.value;
    const birthDate = new Date(bDay);
    const sex = sexInput;
    const interest = interestInput;
    const sharing = sharingInput;
    
    let sexChecked = false;
    let interestChecked = false;
    let sharingChecked = false;
    
    const uppercaseRegex = /[A-Z]/;
    const lowercaseRegex = /[a-z]/;
    const numberRegex = /[0-9]/;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const lettersAndNumbers = /^[a-zA-Z0-9]+$/;

    if (name === "") {
        errorSpan1.innerHTML = " Name is required.";
        isValid = false;
    } else if (name.length < 2) {
        errorSpan1.innerHTML = " Name must be at least 2 characters.";
        isValid = false;
    } 
    
    if (bDay === "") {
        errorSpan2.innerHTML = " Birth date is required.";
        isValid = false;
    } else {
        let age = today.getFullYear() - birthDate.getFullYear();
        let ageMonth = today.getMonth() - birthDate.getMonth();
        
        if (ageMonth < 0 || (ageMonth === 0 && today.getDate() < birthDate.getDate())) {
            age--;
        }
        if (age < 13) {
            errorSpan2.innerHTML = " You must be at least 13 years old.";
            isValid = false;
        }
    }
    
    for (let i = 0; i < sex.length; i++) {
        if (sex[i].checked) {
            sexChecked = true;
            break;
        }
    }
    if (!sexChecked) {
        errorSpan3.innerHTML = " Please select your sex";
        isValid = false;
    }
    
    if (email === "") {
        errorSpan4.innerHTML = " Email is required.";
        isValid = false;
    }
    
    if (username === "") {
        errorSpan5.innerHTML = " Username is required.";
        isValid = false;
    } else if (username.length < 8 || username.length > 20) {
        errorSpan5.innerHTML = " Username must be between 8 and 20 characters.";
        isValid = false;
    } else {
        if (!lettersAndNumbers.test(username)) { 
            errorSpan5.innerHTML = "Username may only contain letters and numbers."; 
            isValid = false; 
        }
    }
    
    if (password === "") {
        errorSpan6.innerHTML = " Password is required.";
        isValid = false;
    } else if (password.length < 10) {
        errorSpan6.innerHTML = " Password must be at least 10 characters.";
        isValid = false;
    } else if (!uppercaseRegex.test(password)){
        errorSpan6.innerHTML = " Password must contain at least one uppercase letter.";
        isValid = false;
    } else if (!lowercaseRegex.test(password)) {
        errorSpan6.innerHTML = " Password must contain at least one lowercase letter.";
        isValid = false;
    } else if (!numberRegex.test(password)) {
        errorSpan6.innerHTML = " Password must contain at least one number.";
        isValid = false;
    }
    
    if (confirmPassword === "") {
        errorSpan7.innerHTML = " Please confirm your password.";
        isValid = false;
    } else if (password !== confirmPassword) {
        errorSpan7.innerHTML = " Passwords do not match.";
        isValid = false;
    }
    for (let i = 0; i < interest.length; i++) {
        if (interest[i].checked) {
            interestChecked = true;
            break;
        }
    }
    if (!interestChecked) {
        errorSpan8.innerHTML = " Please select your interests";
        isValid = false;
    }
    for (let i = 0; i < sharing.length; i++) {
        if (sharing[i].checked) {
            sharingChecked = true;
            break;
        }
    }
    if (!sharingChecked) {
        errorSpan9.innerHTML = " Please select your preferences";
        isValid = false;
    }
    
    return isValid;
}