// =========================
// LOGIN & SIGN UP ANIMATION
// =========================

const container = document.querySelector(".container");

const showSignup = document.getElementById("showSignup");
const showLogin = document.getElementById("showLogin");

if(showSignup){
    showSignup.addEventListener("click", () =>{
        container.classList.add("active");
    });
}

if(showLogin){
    showLogin.addEventListener("click", () =>{
        container.classList.remove("active");
    });
}


// =========================
// LOGIN BUTTON
// =========================

const loginBtn = document.getElementById("login");

if(loginBtn){

    loginBtn.addEventListener("click", ()=>{

        alert("Login Successful!");

        window.location.href="index.html";

    });

}


// =========================
// SIGN UP BUTTON
// =========================

const signupBtn = document.querySelector(".signup button");

if(signupBtn){

    signupBtn.addEventListener("click", ()=>{

        alert("Account Created Successfully!");

        container.classList.remove("active");

    });

}


// =========================
// SHOP NOW BUTTON
// =========================

const shopBtn = document.querySelector(".shopBtn");

if(shopBtn){

    shopBtn.addEventListener("click", ()=>{

        alert("Welcome to ELVIS Store!");

    });

}


// =========================
// ADD TO CART BUTTONS
// =========================

const cartButtons = document.querySelectorAll(".card button");

cartButtons.forEach(button=>{

    button.addEventListener("click", ()=>{

        alert("Medicine Added to Cart");

    });

});
const sendButton = document.querySelector(".shopBtn");

if (sendButton && window.location.pathname.includes("contact")) {
    sendButton.addEventListener("click", () => {
        alert("Thank you! Your message has been sent.");
    });
}