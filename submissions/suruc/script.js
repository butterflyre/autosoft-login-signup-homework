const loginTab = document.getElementById("login-tab");
const signupTab = document.getElementById("signup-tab");

const form = document.getElementById("auth-form");
const title = document.getElementById("form-title");
const subtitle = document.getElementById("form-subtitle");
const submitBtn = document.getElementById("submit-btn");

const nameField = document.getElementById("name-field");
const confirmField = document.getElementById("confirm-field");

let isSignup = false;

function switchForm(signup) {
    isSignup = signup;

    loginTab.classList.toggle("active", !signup);
    signupTab.classList.toggle("active", signup);

    nameField.hidden = !signup;
    confirmField.hidden = !signup;

    title.textContent = signup ? "Create Account" : "Welcome Back!";
    subtitle.textContent = signup
        ? "Join us and get started."
        : "Login to continue your journey.";

    submitBtn.textContent = signup ? "Create Account" : "Login";

    form.reset();
    clearErrors();
}

loginTab.addEventListener("click", () => switchForm(false));
signupTab.addEventListener("click", () => switchForm(true));

function clearErrors() {
    document.querySelectorAll(".error").forEach(error => {
        error.textContent = "";
    });

    document.getElementById("message").textContent = "";
}

function showError(id, message) {
    document.getElementById(id).textContent = message;
}

form.addEventListener("submit", function(event) {
    event.preventDefault();
    clearErrors();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;
    const confirmPassword =
        document.getElementById("confirm-password").value;

    let valid = true;

    if (isSignup && name.length < 2) {
        showError("name-error", "Please enter your full name.");
        valid = false;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
        showError("email-error", "Please enter a valid email.");
        valid = false;
    }

    if (password.length < 8) {
        showError("password-error",
            "Password must contain at least 8 characters.");
        valid = false;
    }

    if (isSignup && password !== confirmPassword) {
        showError("confirm-error", "Passwords do not match.");
        valid = false;
    }

    if (!valid) return;

    document.getElementById("message").textContent =
        isSignup
        ? "Sign up form validated successfully!"
        : "Login form validated successfully!";
});