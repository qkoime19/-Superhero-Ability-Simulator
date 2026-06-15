const loginForm = document.getElementById("loginForm");
const usernameInput = document.getElementById("username");
const passwordInput = document.getElementById("password");
const loginButton = document.getElementById("loginButton");
const attemptsText = document.getElementById("attempts");
const result = document.getElementById("result");

const maxAttempts = 3;
let failedAttempts = 0;

loginForm.addEventListener("submit", function (event) {
  event.preventDefault();

  if (failedAttempts >= maxAttempts) {
    return;
  }

  const username = usernameInput.value.trim();
  const password = passwordInput.value;

  if (username === "admin" && password === "1234") {
    result.className = "result success";
    result.textContent = "ACCESS GRANTED";
    failedAttempts = 0;
    updateAttempts();
  } else {
    failedAttempts++;
    result.className = "result error";
    result.textContent = "ACCESS DENIED";
    updateAttempts();

    if (failedAttempts >= maxAttempts) {
      loginButton.disabled = true;
      usernameInput.disabled = true;
      passwordInput.disabled = true;
      result.textContent = "SYSTEM LOCKED";
    }
  }
});

function updateAttempts() {
  const remainingAttempts = maxAttempts - failedAttempts;
  attemptsText.textContent = `Attempts remaining: ${remainingAttempts}`;
}
