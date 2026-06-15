const loginForm = document.getElementById("loginForm");
const usernameInput = document.getElementById("username");
const passwordInput = document.getElementById("password");
const loginButton = document.getElementById("loginButton");
const attemptsText = document.getElementById("attempts");
const result = document.getElementById("result");
const capsWarning = document.getElementById("capsWarning");
const strengthFill = document.getElementById("strengthFill");
const strengthText = document.getElementById("strengthText");
const ipAddress = document.getElementById("ipAddress");
const scanStatus = document.getElementById("scanStatus");

const maxAttempts = 3;
let failedAttempts = 0;
let isScanning = false;
const securityMessages = [
  "BIOMETRIC FAILED",
  "FIREWALL ACTIVE",
  "IP TRACKED",
];

ipAddress.textContent = createFakeIpAddress();

loginForm.addEventListener("submit", function (event) {
  event.preventDefault();

  if (failedAttempts >= maxAttempts || isScanning) {
    return;
  }

  const username = usernameInput.value.trim();
  const password = passwordInput.value;

  startScan();

  setTimeout(function () {
    checkLogin(username, password);
  }, 700);
});

passwordInput.addEventListener("keydown", showCapsLockWarning);
passwordInput.addEventListener("keyup", showCapsLockWarning);
passwordInput.addEventListener("blur", function () {
  capsWarning.hidden = true;
});

passwordInput.addEventListener("input", updatePasswordStrength);

function checkLogin(username, password) {
  finishScan();

  if (username === "admin" && password === "1234") {
    result.className = "result success";
    result.textContent = "ACCESS GRANTED";
    failedAttempts = 0;
    updateAttempts();
  } else {
    failedAttempts++;
    const randomMessage = getRandomSecurityMessage();
    result.className = "result error";
    result.textContent = `ACCESS DENIED: ${randomMessage}`;
    updateAttempts();

    if (failedAttempts >= maxAttempts) {
      loginButton.disabled = true;
      usernameInput.disabled = true;
      passwordInput.disabled = true;
      result.textContent = "SYSTEM LOCKED";
    }
  }
}

function startScan() {
  isScanning = true;
  loginButton.disabled = true;
  result.className = "result loading";
  result.textContent = "SCANNING...";
  scanStatus.textContent = "Scanning credentials";
}

function finishScan() {
  isScanning = false;
  scanStatus.textContent = "Scan complete";

  if (failedAttempts < maxAttempts) {
    loginButton.disabled = false;
  }
}

function updateAttempts() {
  const remainingAttempts = maxAttempts - failedAttempts;
  attemptsText.textContent = `Attempts remaining: ${remainingAttempts}`;
}

function getRandomSecurityMessage() {
  const randomIndex = Math.floor(Math.random() * securityMessages.length);
  return securityMessages[randomIndex];
}

function showCapsLockWarning(event) {
  capsWarning.hidden = !event.getModifierState("CapsLock");
}

function updatePasswordStrength() {
  const password = passwordInput.value;
  let score = 0;

  if (password.length >= 4) {
    score++;
  }

  if (/[0-9]/.test(password)) {
    score++;
  }

  if (/[a-zA-Z]/.test(password)) {
    score++;
  }

  strengthFill.className = "strength-fill";

  if (password.length === 0) {
    strengthText.textContent = "Strength: empty";
  } else if (score <= 1) {
    strengthFill.classList.add("weak");
    strengthText.textContent = "Strength: weak";
  } else if (score === 2) {
    strengthFill.classList.add("medium");
    strengthText.textContent = "Strength: medium";
  } else {
    strengthFill.classList.add("strong");
    strengthText.textContent = "Strength: strong";
  }
}

function createFakeIpAddress() {
  const first = Math.floor(Math.random() * 223) + 1;
  const second = Math.floor(Math.random() * 256);
  const third = Math.floor(Math.random() * 256);
  const fourth = Math.floor(Math.random() * 256);

  return `${first}.${second}.${third}.${fourth}`;
}
