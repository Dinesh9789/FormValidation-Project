document.getElementById("myForm").addEventListener("submit",function(e){
    
    e.preventDefault();  //form reload prevent

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let mobile = document.getElementById("mobile").value.trim();
    let password = document.getElementById("password").value.trim();
    let confirmPassword = document.getElementById("confirmPassword").value.trim();

    let valid = true;
    
    //clear old errors
    document.getElementById("nameError").innerText = "";
    document.getElementById("emailError").innerText = "";
    document.getElementById("mobileError").innerText = "";
    document.getElementById("passwordError").innerText = "";
    document.getElementById("confirmError").innerText = "";

    // NAME VALIDATION
    if(name === ""){
        document.getElementById("nameError").innerText ="Name is required";
        valid = false;
    }

    // EMAIL VALIDATION(Regex)
    let emailPattern =/^[^ ]+@[^ ]+\.[a-z]{2,3}$/
    if(!email.match(emailPattern)){
        document.getElementById("emailError").innerText ="Email is required ";
        valid = false;
    }

    // Mobile number validation
    let mobilePattern = /^[0-9]{10}$/;
    if(!mobile.match(mobilePattern)){
        document.getElementById("mobileError").innerText="mobile is required";
        valid = false;
    }
    
    // password validation
    if(password.length < 6){
        document.getElementById("passwordError").innerText ="password must br 6+ chars";
        valid = false;
    }
    
    // confirmPassword validation
    if(password !== confirmPassword){
        document.getElementById("confirmError").innerText ="password doesn't match";
        valid = false;
    }

    // Final check
    if(valid){
        alert("Form Submitted successfully");
    } 




});

