import {showMessage , validateName , validateEmail , validatePhone} from "./data.js"

// contact.js
const form = document.getElementById("form"); 
const fullNameInput = document.getElementById("fullName"); 
const emailInput = document.getElementById("email"); 
const phoneInput = document.getElementById("phoneNumber");
const subjectInput = document.getElementById("subject");
const messageInput = document.getElementById("message");

const faqQuestions = document.querySelectorAll(".faq-question");

faqQuestions.forEach(question => { 

    question.addEventListener("click", () => { 

        const answer = question.parentElement.querySelector(".faq-answer"); 

        question.parentElement.classList.toggle("active"); 

        if (question.parentElement.classList.contains("active")) {
            answer.style.maxHeight = `${answer.scrollHeight}px`; 
        } 
        else { 
            answer.style.maxHeight = "0"; 
        } 
        
    }); 

});


const inputs = form.querySelectorAll("input, textarea");

inputs.forEach(input => {

    input.addEventListener("input", () => {

        const parent = input.parentElement;
        const message = parent.querySelector(".error-message");

        if (message) {
            message.remove();
        }

        input.style.border = "none";

    });

});





phoneInput.addEventListener("input" , ()=> {
    let phone = phoneInput.value.split("");

    phoneInput.value = phone.filter(n => n !== " ").filter(n => !isNaN(n)).join("");
})




// validation for subject input
function validateSubject(element){
    let subject = element.value.trim();

    if(!subject){
        showMessage("please enter your subject" , "error" , element);
        return false;
    }

    return true;
}

// validation for message input
function validateMessage(element){
    let msg = element.value.trim();
    if(!msg){
        showMessage("please enter your message" , "error" , element);
        return false;
    }
    
    if(msg.length < 10){
        showMessage("Your message must contain at least 10 characters." , "error" , element);
        return false;
    }

    return true;
}

// form submitting
form.addEventListener("submit" , (e) => {
    e.preventDefault();

    [fullNameInput , emailInput , phoneInput , subjectInput , messageInput].forEach(item => {
        if(item.value === ""){
            item.classList.add("error")
        }
    })

    if(!validateName(fullNameInput)){
        return;
    }

    if (!validateEmail(emailInput)) {
        return;
    }
    if(!validatePhone(phoneInput)){
        return;
    }

    if(!validateSubject(subjectInput)){
        return;
    }

    if(!validateMessage(messageInput)){
        return;
    }

    showMessage("Your message has been sent successfully!, We'll get back to you as soon as possible.","success")

    inputs.forEach(input => input.value="")

})




