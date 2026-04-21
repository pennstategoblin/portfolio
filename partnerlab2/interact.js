/* 
Create a JavaScript file that updates the user greeting, brief message, 
and background color of the page based on the options that the user selects when the button is clicked.  
Remember to link your JavaScript file to your HTML file.
*/

let submitBtn = document.getElementById("submit-btn");
submitBtn.addEventListener("click", function() {
    let nameInput = document.getElementById("nameInput").value;
    let greeting = document.getElementById("greeting");
    greeting.textContent = "Hello, " + nameInput + "!";
    
    let message = document.getElementById("message");
    message.textContent = messageInput.value;
    let colorSelect = document.getElementById("colorSelect");
    let selectedColor = colorSelect.value;
    document.body.style.backgroundColor = selectedColor;
});