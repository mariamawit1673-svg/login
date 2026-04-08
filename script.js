document.getElementById("loginForm").addEventListener("submit", function(e) {
  e.preventDefault();

  const phone = document.getElementById("phone").value.trim();
  const password = document.getElementById("password").value.trim();
  const message = document.getElementById("message");

  // Simple validation
  if (phone === "" || password === "") {
    message.style.color = "red";
    message.textContent = "Please fill in all fields.";
    return;
  }

  // Example login logic (replace with backend API)
  if (phone === "0916733334" && password === "maria") {
    message.style.color = "green";
    message.textContent = "Login successful!";
  } else {
    message.style.color = "red";
    message.textContent = "Invalid phone or password.";
  }
});