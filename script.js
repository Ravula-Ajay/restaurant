// Login Function
function loginUser(event) {
  event.preventDefault();
  let username = document.getElementById("username").value;
  let password = document.getElementById("password").value;

  if(username === "user" && password === "1234") {
    alert("Login Successful!");
    window.location.href = "index.html";
  } else {
    alert("Invalid Credentials!");
  }
}

// Payment Function
function processPayment(event) {
  event.preventDefault();
  let cardNumber = document.getElementById("cardNumber").value;

  if(cardNumber.length >= 12) {
    alert("Payment Successful!");
    window.location.href = "index.html";
  } else {
    alert("Invalid Card Number!");
  }
}
