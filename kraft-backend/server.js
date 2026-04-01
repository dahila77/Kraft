const express = require('express');
const app = express();
const PORT = 5000;

app.get('/', (req, res) => {
    res.send('Kraft Backend is running');
});

app.listen(PORT, () => {
    console.log('server running on port $ {PORT}');

});

console.log("Hello Sajana!");

function showMessage() {
  alert("sajana");
}

function changetext() {
  document.getElementById("text").innerHTML = "Sajana is a good girl";
}

document.addEventListener("DOMContentLoaded", function() {
  let btn = document.getElementById("toggleBtn");
  let skills = document.getElementById("skills");

  if (btn && skills) {
    btn.addEventListener("click", function () {
      if (skills.style.display === "none") {
        skills.style.display = "block";
      } else {
        skills.style.display = "none";
      }     
    });
  }

  let form = document.getElementById("contactform");

  if (form) {
    form.addEventListener("submit", function(event) {
        event.preventDefault();

        let name = document.getElementById ("fullname").value;
        let email= document.getElementById ("email").value;
        let phone= document.getElementById ("contactnumber").value;
        let address= document.getElementById("address").value;
        let message = document.getElementById("message"); 

        if (name === "" || email === "" || phone === "" || address === "") {
          message.innerHTML = "Please fill the required fields.";
          message.style.color = "red";
        }

        else if (!email.includes("@") || !email.includes(".")) {
            message.innerHTML = "Please enter a valid email address.";
            message.style.color ="red";
        }

        else if(!/^\d{10}$/.test(phone)){
            message.innerHTML = "Please enter a valid 10-digit phone number.";
            message.style.color = "red";
        }

        else{
          message.innerHTML = "Form submitted successfully!";
          message.style.color = "green";
        }

    });
  }
});




