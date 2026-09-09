import { 
    orders , users ,showMessage  ,updateOrdersCount , confirmOrder 
    , validateName , validateEmail , validatePassword, 
    validateConfirmPassword , validatePhone
} from "./data.js";

const ordersContainer = document.querySelector(".orders");
const totalSection = document.querySelector(".total-section");

const modal = document.querySelector(".modal");
const modalAuthForm = document.querySelector(".authForm");


const checkoutForm = document.querySelector(".checkout-form");
const phoneInput = document.getElementById("phone");
const orderTypeInput = document.getElementById("orderType");
const addressInput = document.getElementById("address");
const orderNotesInput = document.getElementById("orderNotes");



const confirmOrderBtn = document.getElementById("confirmOrder");


// 
let formState = "register";

function showOrders() {

    ordersContainer.innerHTML = "";

    if (orders.length === 0) {
        ordersContainer.innerHTML = `
            <div class="empty-orders orders-state">
                <h2>Your Order List Is Empty</h2>
                <p>Looks like you haven't added anything yet.</p>
                <a href="menu.html" class="primary">Explore Our Menu</a>
            </div>
        `;
        totalSection.style.display = "none";

        return;
    }
    
    document.querySelector(".orders-heading").style.display='block';
    document.querySelector(".orders-heading").textContent=`Your Order List(${orders.length})`;
    
    orders.forEach(order => {
        ordersContainer.innerHTML += `
            <div class="card" data-id="${order.id}">

                <img src="${order.image ? order.image : "images/hreo-2.jpeg"}" alt="${order.name}" loading="lazy" >
                <h3>${order.name}</h3>

                <div class="info">
                    <p>Price : ${order.isSpecialOffer ? `<del>$${order.price.toFixed(2)}</del> <strong>$${(order.price * 0.8).toFixed(2)}</strong>` : 
                    `<strong>$${order.price.toFixed(2)}</strong>`}</p>

                    <div class="editPrice">
                        <span class="decrease">-</span>
                        <span class="itemNum">
                            ${order.quantity}
                        </span>
                        <span class="increase">+</span>
                    </div>
                </div>

                <p class="itemTotal"> 
                    Total: <strong>$${order.isSpecialOffer ?((order.price * 0.8) * order.quantity).toFixed(2) : 
                        (order.price * order.quantity).toFixed(2)}</strong>
                </p>

                <button class="secondary removeOrder"> Remove </button>

                ${order.isSpecialOffer ? `<span class="offer-badge badge">🔥 Offer 20%</span>` : ""}

            </div>
        `;
        
    });

    totalSection.style.display = "flex";
    updateTotalPrice();
}

showOrders();
console.log(orders)

const currentUser = JSON.parse(localStorage.getItem("currentUser"));
if(currentUser){
    checkoutForm.style.display="flex";
}

registerModal(modal);

const inputs = modal.querySelectorAll("input");

inputs.forEach(input => {
    input.addEventListener("input", () => {
        const parent = input.parentElement;
        const message = parent.querySelector(".error-message");

        if (message) {
            message.remove();
        }

        input.style.border = "none";
        input.classList.remove("error");
    })
})

ordersContainer.addEventListener("click" , (e)=> {

    const card = e.target.closest(".card");
    if(!card){
        return;
    }

    const cardId = Number(card.dataset.id);

    const order = orders.find(order => order.id === cardId);

    if(!order){
        return;
    }

    if(e.target.classList.contains("increase")){
        order.quantity++;
    }

    if(e.target.classList.contains("decrease")){
        if(order.quantity > 1){
            order.quantity--;
        }
    }

    
    if(e.target.classList.contains("removeOrder")){
        let index = orders.findIndex(order => order.id === cardId);
        orders.splice(index , 1)
        updateOrdersCount();
        if(orders.length ===0 ){
            document.querySelector(".orders-heading").style.display='none';
        }
    }

    localStorage.setItem("orders" , JSON.stringify(orders));
    showOrders();
    updateTotalPrice()
})

// total price for all orders function
function updateTotalPrice() {
    const totalPrice = totalSection.querySelector(".totalPrice");    
    totalPrice.textContent = `Total Price : $${JSON.parse(localStorage.getItem("orders")).
        map(order => order.isSpecialOffer ? (order.price * 0.8) * order.quantity : order.price * order.quantity).
        reduce((acc, curr) => acc + curr, 0).toFixed(2)}`;    
}


confirmOrderBtn.addEventListener("click", () => {

    if (orders.length === 0) {
        alert("Your order is empty.");
        return;
    }

    const currentUser = JSON.parse(localStorage.getItem("currentUser"));
    checkoutForm.style.display="flex";

    // User is not logged in
    if (!currentUser) {
        modal.style.display = "flex";
        return;
    }

    

    // User is logged in -> validate checkout
    if (!validateCheckout()) {
        return;
    }

    completeOrder(currentUser);
});


// when order has been completed 
function completeOrder(currentUser) {

    const customerData = {
        userId: currentUser.id,
        phone: phoneInput.value.trim(),
        orderType: orderTypeInput.value,
        address:
            orderTypeInput.value === "delivery"
                ? addressInput.value.trim()
                : "",
        notes: orderNotesInput.value.trim()
    };

    const confirmedOrder = confirmOrder(customerData);

    if (!confirmedOrder) {
        return;
    }

    console.log("Order completed:", confirmedOrder);

    checkoutForm.style.display = "none";
    totalSection.style.display = "none";
    document.querySelector(".orders-heading").style.display='none';

    ordersContainer.innerHTML = `
        <div class="order-success orders-state">
            <h2>Order Confirmed! 🎉</h2>

            <p>Your order has been successfully placed.</p>

            <p>
                Order ID:
                <strong>${confirmedOrder.id}</strong>
            </p>

            <p>
                Total:
                <strong>$${confirmedOrder.total.toFixed(2)}</strong>
            </p>

            <a href="menu.html" class="primary">
                Continue Browsing
            </a>
        </div>
    `;

    updateOrdersCount();
}



function registerModal(modal){

    modal.addEventListener("click", (e) => {

        // Close modal by close button or click on modal container
        if(e.target.id === "closeModal" || e.target === modal){
            modal.style.display = "none";
        }

        // Switch Register / Login
        if(e.target.classList.contains("changeForm")){
            formState = formState === "register" ? "login" : "register";
            changeForm();
        }

    });

}


function changeForm(){
    if(formState === "register"){
        modalAuthForm.innerHTML=`
                <button type="button" id="closeModal" >&times;</button>

                <h2>Register Form</h2>
                <p>
                    Please Fill All Fields To Complete Orders Operation
                </p>

                <div class="form-field">
                    <label for="fullName">Full Name</label>

                    <input type="text" id="fullName" placeholder="Ex: example@gmail.com" >
                </div>

                <div class="form-field">
                    <label for="email">Email Address</label>

                    <input type="text" id="email" placeholder="Ex: example@gmail.com" >
                </div>

                <div class="form-field">
                    <label for="password">Password</label>

                    <input type="password" id="password" placeholder="Choose a password" >
                </div>

                <div class="form-field">
                    <label for="confirmPassword">Confirm Password</label>

                    <input type="password" id="confirmPassword" placeholder="Confirm password" >
                </div>
                
                <span id="changeForm" class="changeForm">I already have an account</span>

                <button type="submit" id="register" class="secondary" >Register</button>
        `

    } 
    else if(formState === "login") {
        modalAuthForm.innerHTML=`
                <button type="button" id="closeModal" >&times;</button>

                <h2>Login Form</h2>
                <p>
                    Please Fill All Fields To Complete Orders Operation
                </p>

                <div class="form-field">
                    <label for="email">Email Address</label>

                    <input type="text" id="email" placeholder="Ex: example@gmail.com" >
                </div>

                <div class="form-field">
                    <label for="password">Password</label>

                    <input type="password" id="password" placeholder="Choose a password" >
                </div>

                <span id="changeForm"  class="changeForm">I have not account</span>

                <button type="submit" id="login" class="secondary" >Login</button>
        `;

    }

    const inputs = modal.querySelectorAll("input");

    inputs.forEach(input => {
        input.addEventListener("input", () => {
            const parent = input.parentElement;
            const message = parent.querySelector(".error-message");

            if (message) {
                message.remove();
            }

            input.style.border = "none";
            input.classList.remove("error");
        })
    })

}




modal.addEventListener("submit", (e) => {
    e.preventDefault();

    //  ===== login =====
    if (formState === "login") {

        const email = document.getElementById("email");
        const password = document.getElementById("password");

        [ email , password ].forEach(input => {
            if(input.value === ""){
                input.classList.add("error")
            }
        })

        if (!email.value.trim()) {
            showMessage("Enter your email.", "error", email);
            return;
        }

        if (!password.value.trim()) {
            showMessage("Enter your password.", "error", password);
            return;
        }

        const user = users.find(user =>
            user.email === email.value.trim() &&
            user.password === password.value
        );

        if (!user) {
            showMessage("Email or password is incorrect.", "error", password);
            return;
        }

        localStorage.setItem("currentUser", JSON.stringify(user));

        console.log("Login successful:", user);

        checkoutForm.style.display= "flex"; 
    }

    //  ===== register =====
    if (formState === "register") { 
        const fullName = document.getElementById("fullName");
        const email = document.getElementById("email");
        const password = document.getElementById("password");
        const confirmPassword = document.getElementById("confirmPassword");
    
        const validName = validateName(fullName);
        const validEmail = validateEmail(email);
        const validPassword = validatePassword(password);
        const validConfirmPassword = validateConfirmPassword( password, confirmPassword);
    
        [fullName , email , password , confirmPassword].forEach(input => {
            if(input.value === ""){
                input.classList.add("error")
            }
        })
    
        if ( !validName || !validEmail || !validPassword || !validConfirmPassword ) {
            return;
        }
    
        const existingUser = users.find(user => user.email === email.value.trim());
        if(existingUser){
            showMessage("This email is already registered.", "error", email);
            return;
        }
    
    
        const newUser = {
            id: `USR-${Date.now()}`,
            fullName: fullName.value.trim(),
            email: email.value.trim(),
            password: password.value,
            role: "user"
        };
    
        users.push(newUser);
    
        localStorage.setItem("users", JSON.stringify(users));
        localStorage.setItem("currentUser", JSON.stringify(newUser));
    
        console.log("User registered:", newUser);

        checkoutForm.style.display= "flex";
    }

    modal.style.display = "none";
});



// ================= Order Type =================

checkoutForm.addEventListener("change", (e) => {

    if (e.target.id !== "orderType") {
        return;
    }

    const addressField = checkoutForm.querySelector("form .address-field");


    if (e.target.value === "delivery") {

        addressField.style.display = "block";

    } else {

        addressField.style.display = "none";

    }

});

if(phoneInput){
    phoneInput.addEventListener("input" , ()=> {
        let phone = phoneInput.value.split("");
    
        phoneInput.value = phone.filter(n => n !== " ").filter(n => !isNaN(n)).join("");
    })
}

if(checkoutForm){
    const inputs = checkoutForm.querySelectorAll("input , select , textarea");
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
}

function validateCheckout() {

    const orderType = orderTypeInput.value;
    const address = addressInput.value.trim();

    // Phone
    if(!validatePhone(phoneInput)){
        return false;
    }

    // Order Type
    if (!orderType) {
        showMessage( "Please select your order type.", "error", orderTypeInput );
        return false;
    }

    // Address
    if (orderType === "delivery" && !address) {
        showMessage("Please enter your delivery address.", "error", addressInput);
        return false;
    }

    // Notes
    if (orderNotesInput.value.length > 500) {
        showMessage( "Order notes must not exceed 500 characters.", "error", orderNotesInpu );
        return false;
    }

    return true;
}