
// Google Apps Script Web App URL
var scriptURL = "https://script.google.com/macros/s/AKfycbzoqPnPWNnxoZB9RPi2C-sNK9GggGjNVXvNbn5wIS9DpuoVTxLzm3uCuwSukp5np2c8/exec";

// Get the Enquiry Form
var form = document.getElementById("enquiryForm");

// When the form is submitted
form.addEventListener("submit", function(event) {

    // Prevent the page from refreshing
    event.preventDefault();

    // Get the phone number
    var phone = document.getElementById("phone").value.trim();

    // Check whether the phone number has exactly 10 digits
    if (!/^\d{10}$/.test(phone)) {

        alert("Please enter a valid 10-digit phone number.");
        return;

    }

    // Collect all form data
    var formData = {
        fullName: document.getElementById("name").value,
        email: document.getElementById("email").value,
        phone: phone,
        service: document.getElementById("service").value,
        message: document.getElementById("message").value
    };

    // Send form data to Google Sheets
    fetch(scriptURL, {
        method: "POST",
        mode: "no-cors",
        headers: {
            "Content-Type": "text/plain;charset=utf-8"
        },
        body: JSON.stringify(formData)
    })

    .then(function() {

        // Show success message
        alert("Thank you! Your enquiry has been submitted successfully.");

        // Clear all form fields
        form.reset();

    })

    .catch(function(error) {

        // Show error message
        alert("Something went wrong. Please try again.");

        console.error("Error:", error);

    });

});
