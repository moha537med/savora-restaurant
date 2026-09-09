import {  users, validateEmail, validatePassword, showMessage } from "./data.js";

// Selecting Elements
const adminLoginForm = document.getElementById("adminLoginForm");
const adminEmail = document.getElementById("adminEmail");
const adminPassword = document.getElementById("adminPassword");

const inputs = adminLoginForm.querySelectorAll("input");
    inputs.forEach(input => {
        input.addEventListener("input" ,()=> {
            const parent = input.parentElement;
            const message = parent.querySelector(".error-message");

            if (message) {
                message.remove();
            }

            input.style.border = "";
            input.classList.remove("error")
        })
    });


// Login
adminLoginForm.addEventListener("submit", (e) => {

    e.preventDefault();

    // Validate email
    if (!validateEmail(adminEmail)) {
        return;
    }

    // Validate password
    if (!validatePassword(adminPassword)) {
        return;
    }

    // Find user
    const user = users.find( user => user.email === adminEmail.value.trim() && user.password === adminPassword.value);


    // Wrong credentials
    if (!user) {

        showMessage( "Email or password is incorrect.", "error", adminPassword );
        return;
    }


    // Check admin role
    if (user.role !== "admin") {

        showMessage( "You don't have permission to access the admin dashboard.", "error", adminEmail );
        return;
    }


    // Save logged-in admin
    localStorage.setItem( "currentUser", JSON.stringify(user) );


    // Redirect to dashboard
    window.location.href = "admin-dashboard.html";

});


const browseRestaurant = document.querySelector(".browse-restaurant");

browseRestaurant.addEventListener("click", () => {

    sessionStorage.setItem(
        "restaurantEntered",
        "true"
    );

});