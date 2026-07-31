// Wait until the HTML content is fully parsed and loaded
document.addEventListener("DOMContentLoaded", () => {
    
    // Select HTML elements by their unique IDs
    const btn = document.getElementById("interactive-btn");
    const msg = document.getElementById("response-msg");

    // Add a click listener to the button
    btn.addEventListener("click", () => {
        // Update the message text when clicked
        msg.textContent = "🚀 Awesome! Your JavaScript function is working perfectly.";
    });

});
