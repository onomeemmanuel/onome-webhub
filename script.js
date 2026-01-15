// LOGIN PAGE (login.html)
document.getElementById("loginForm").addEventListener("submit", function(event) {
  event.preventDefault();

  const username = document.getElementById("username").value;
  const password = document.getElementById("password").value;

  // Replace with your own credentials
  if (username === "admin" && password === "1234") {
    // Go to dashboard first
    window.location.href = "dashboard.html";
  } else {
    alert("Invalid username or password!");
  }
});

// DASHBOARD PAGE (dashboard.html)
setTimeout(function() {
  window.location.href = "./index.html";   // if index.html is in the same folder
  // OR
  // window.location.href = "../index.html"; // if index.html is one folder up
  // OR
  // window.location.href = "/index.html";   // if index.html is at the root
}, 3000);
; // waits 3 seconds before redirecting
 //     LOAD MAIN WEBSITE
    
