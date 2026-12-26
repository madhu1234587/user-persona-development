// User Persona Project - Interactive Features

// Welcome message
window.addEventListener("load", function () {
    console.log("User Persona Development Project Loaded!");
});

// Show user profile details
function showMessage() {
    alert("Welcome to maha lakshmi's User Persona Profile!");
}

// Calculate monthly savings
function calculateSavings() {
    let income = 35000;
    let expenses = 25000;
    let savings = income - expenses;

    document.getElementById("savings").innerText =
        "Monthly Savings: ₹" + savings;
}