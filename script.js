
// Google Apps Script Web App URL
var scriptURL = "https://script.google.com/macros/s/AKfycbzoqPnPWNnxoZB9RPi2C-sNK9GggGjNVXvNbn5wIS9DpuoVTxLzm3uCuwSukp5np2c8/exec";

// Get the Enquiry Form
var form = document.getElementById("enquiryForm");

// Get the Submit Button
var submitButton = form.querySelector('button[type="submit"]');

// Store original button text
var originalButtonText = submitButton.textContent.trim();

// Create a status message
var statusMessage = document.createElement("p");

statusMessage.setAttribute("role", "status");
statusMessage.setAttribute("aria-live", "polite");

form.appendChild(statusMessage);

// Prevent duplicate submissions
var isSubmitting = false;

// When the form is submitted
form.addEventListener("submit", function(event) {

    // Prevent the page from refreshing
    event.preventDefault();

    // Prevent another submission while processing
    if (isSubmitting) {
        return;
    }

    // Get the phone number
    var phone = document.getElementById("phone").value.trim();

    // Check whether the phone number has exactly 10 digits
    if (!/^\d{10}$/.test(phone)) {

        statusMessage.textContent =
            "Please enter a valid 10-digit phone number.";

        return;
    }

    // Collect all form data
    var formData = {
        fullName: document.getElementById("name").value.trim(),
        email: document.getElementById("email").value.trim(),
        phone: phone,
        service: document.getElementById("service").value,
        message: document.getElementById("message").value.trim()
    };

    // Start submission
    isSubmitting = true;

    // Disable button
    submitButton.disabled = true;

    // Change button text
    submitButton.textContent = "Submitting...";

    // Show loading message
    statusMessage.textContent = "Sending your enquiry...";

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

        // no-cors does not confirm that Google saved the data
        statusMessage.textContent =
            "Request sent. Please verify that your enquiry appears in Google Sheets.";

        // Clear all form fields
        form.reset();

    })

    .catch(function(error) {

        // Show error message
        statusMessage.textContent =
            "Unable to send your enquiry. Please try again.";

        console.error("Submission error:", error);

    })

    .finally(function() {

        // Allow submission again
        isSubmitting = false;

        // Enable button
        submitButton.disabled = false;

        // Restore original button text
        submitButton.textContent = originalButtonText;

    });

});
