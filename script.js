const loginForm = document.getElementById("loginForm");
const usernameInput = document.getElementById("username");
const passwordInput = document.getElementById("password");
const result = document.getElementById("result");

loginForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const username = usernameInput.value.trim();
  const password = passwordInput.value;

  if (username === "admin" && password === "1234") {
    result.className = "result success";
    result.textContent = "ACCESS GRANTED";
  } else {
    result.className = "result error";
    result.textContent = "ACCESS DENIED";
  }
});
