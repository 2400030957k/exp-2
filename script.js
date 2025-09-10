const form = document.getElementById("registrationForm");    const usersList = document.getElementById("users"); 
   // Show stored users on page load    window.onload = () => { 
     displayUsers(); 
   }; 
    form.addEventListener("submit", function(event) {       event.preventDefault(); // Stop form submission 
      document.querySelectorAll(".error").forEach(el => el.innerText = "");       let valid = true; 
 
      // Validation 
      let name = document.getElementById("name").value.trim();       let email = document.getElementById("email").value.trim();       let password = document.getElementById("password").value;       let confirmPassword = document.getElementById("confirmPassword").value; 
      let age = document.getElementById("age").value;       let phone = document.getElementById("phone").value;       let gender = document.getElementById("gender").value;       let terms = document.getElementById("terms").checked; 
 
      // Name       if (name === "") { 
        document.getElementById("nameError").innerText = "Name is required!";         valid = false; 
      } 
 
      // Email 
      let emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;       if (!email.match(emailPattern)) { 
        document.getElementById("emailError").innerText = "Enter a valid email!";         valid = false; 
      } 
 
      // Password       if (password.length < 6) { 
        document.getElementById("passwordError").innerText = "Password must be at least 6 characters!"; 
       valid = false; 
     } 
     // Confirm Password   if (password !== confirmPassword) { 
    document.getElementById("confirmError").innerText = "Passwords do not match!";     valid = false; 
  }
     // Age 
     if (age === "" || age < 18) { 
       document.getElementById("ageError").innerText = "You must be 18 or older!";        valid = false; 
     } 
     // Phone       let phonePattern = /^[0-9]{10}$/;       if (!phone.match(phonePattern)) { 
        document.getElementById("phoneError").innerText = "Enter a valid 10-digit phone number!"; 
        valid = false; 
      } 
 
      // Gender       if (gender === "") { 
        document.getElementById("genderError").innerText = "Please select your gender!";         valid = false; 
      } 
 
      // Terms       if (!terms) { 
        document.getElementById("termsError").innerText = "You must agree to continue!";         valid = false; 
      } 
 
      // Save to localStorage if valid 
      if (valid) { 
        let user = { name, email, age, phone, gender }; 
         
        // Get existing users or empty array 
        let users = JSON.parse(localStorage.getItem("users")) || []; 
 
        // Check if email already exists         if (users.some(u => u.email === email)) { 
          alert("User with this email already exists!");           return; 
        } 
 
       users.push(user); 
       localStorage.setItem("users", JSON.stringify(users));        alert("Registration Successful "); 
    form.reset(); 
    displayUsers(); 
  } 
});
   // Function to display users    function displayUsers() {      usersList.innerHTML = ""; 
     let users = JSON.parse(localStorage.getItem("users")) || [];      users.forEach(user => { 
       let li = document.createElement("li");        li.textContent = ${user.name} (${user.email}) - ${user.gender}, Age: ${user.age}, Phone: ${user.phone}; 
        usersList.appendChild(li); 
      }); 
    }
