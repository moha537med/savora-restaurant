import {showMessage , validateName , validateEmail} from "./data.js"

const form = document.querySelector('.reservation form');

const inputs = form.querySelectorAll("input, textarea");

inputs.forEach(input => {

    input.addEventListener("input", () => {

        const parent = input.parentElement;
        const message = parent.querySelector(".error-message");

        if (message) {
            message.remove();
        }

        input.style.border = "";
        input.classList.remove("error")
    });

});

//  form validation and its message  
form.addEventListener("submit", (e)=> {
    e.preventDefault();

    const fullName = form.querySelector("#fullName");
    const email = form.querySelector("#emailAddress");
    const dateInput = form.querySelector("#date");
    const timeInput = form.querySelector("#time");
    const guests = form.querySelector("#guests");
    const spacialRequests = form.querySelector("#spacialRequests");

    [fullName , email , dateInput , timeInput , guests , spacialRequests].forEach(item => {
        if(item.value === ""){
            item.classList.add("error")
        }
    })

    if (!validateName(fullName) ) {
        return;
    }

    if (!validateEmail(email)) {
        return;
    }
    

    let today = new Date();
    let selectedDate = new Date(dateInput.value);

    if (!validateDate(dateInput.value, today, selectedDate , dateInput)) {
        return;
    }

    if (!validateTime(timeInput.value, selectedDate , timeInput)) {
        return;
    }

    if (!guests.value) {
        showMessage("Please select how many is number of guests ?", "error", guests);
        return;
    }
    

    if(spacialRequests.value.trim() && spacialRequests.value.trim().length > 500){
        showMessage("Please enter letters less than 500", "error",spacialRequests);
        return;
    }

    showMessage("reservation table has been done ✅", "success");

    [fullName , email , dateInput , timeInput , guests , spacialRequests].forEach(item => item.value = "")
    
})

// check length of letters in spacial requests input
form.querySelector("#spacialRequests").addEventListener("input" , ()=> {
    form.querySelector("#spacialRequestsLength").textContent = `Letters : ${form.querySelector("#spacialRequests").value.trim().length}`;
})



// validation for date
function validateDate(dateInput, today, selectedDate , element) {
    if (!dateInput) {
        showMessage( "Please select your reservation date", "error",element);
        return false;
    }

    today.setHours(0, 0, 0, 0);
    selectedDate.setHours(0, 0, 0, 0);

    if (isNaN(selectedDate.getTime())) {
        showMessage( "Please enter a valid date","error", "date","date-div");
        return false;
    }

    if (selectedDate.getTime() < today.getTime()) {
        showMessage( "Please do not select a date in the past", "error",element);
        return false;
    }

    return true;
}


// validation for time
function validateTime(timeInput, selectedDate , element) {
    
    if (!timeInput) {
        showMessage("Please select your reservation time", "error",element);
        return false;
    }

    const [hours, minutes] = timeInput.split(":").map(Number);
    const totalMinutes = hours * 60 + minutes;

    const openingTime = 11 * 60;
    let closingTime;

    if (selectedDate.getDay() >= 1 && selectedDate.getDay() <= 4) {
        closingTime = 23 * 60;
    } else {
        closingTime = 24 * 60;
    }

    if (totalMinutes < openingTime || totalMinutes >= closingTime) {
        showMessage( "Please choose a time between 11:00 AM and closing time", "error",element);
        return false;
    }

    return true;
}
