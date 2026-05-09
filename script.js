const passwordInput = document.getElementById("password");
const strengthText = document.getElementById("strength-text");
const meterFill = document.getElementById("meter-fill");
const meter = document.querySelector(".meter");

const checks = {
  length: document.getElementById("check-length"),
  uppercase: document.getElementById("check-uppercase"),
  lowercase: document.getElementById("check-lowercase"),
  number: document.getElementById("check-number"),
  special: document.getElementById("check-special"),
};

// Validates all password rules and returns a boolean map for each requirement.
function getValidationState(password) {
  return {
    length: password.length >= 8,
    uppercase: /[A-Z]/.test(password),
    lowercase: /[a-z]/.test(password),
    number: /\d/.test(password),
    special: /[^A-Za-z0-9]/.test(password),
  };
}

// Calculates total score based on number of passed requirements.
function getScore(validationState) {
  return Object.values(validationState).filter(Boolean).length;
}

// Maps score to strength label and style class.
function getStrengthLevel(score) {
  if (score <= 2) {
    return { label: "Weak", className: "weak" };
  }

  if (score <= 4) {
    return { label: "Medium", className: "medium" };
  }

  return { label: "Strong", className: "strong" };
}

// Updates checklist UI by marking each requirement as met or unmet.
function renderChecklist(validationState) {
  Object.entries(validationState).forEach(([rule, isMet]) => {
    checks[rule].classList.toggle("met", isMet);
  });
}

// Updates strength text and progress bar based on score.
function renderStrength(score, level) {
  const percentage = (score / 5) * 100;

  strengthText.textContent = level.label;
  strengthText.className = `strength-text ${level.className}`;

  meterFill.style.width = `${percentage}%`;
  meterFill.className = `meter-fill ${level.className}`;

  meter.setAttribute("aria-valuenow", String(Math.round(percentage)));
}

// Handles real-time analysis whenever the user types in the password field.
function handlePasswordInput() {
  const password = passwordInput.value;
  const validationState = getValidationState(password);
  const score = getScore(validationState);
  const level = getStrengthLevel(score);

  renderChecklist(validationState);
  renderStrength(score, level);
}

passwordInput.addEventListener("input", handlePasswordInput);
handlePasswordInput();
