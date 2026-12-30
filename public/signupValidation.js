const message = document.getElementById("firstName");
const lastName = document.getElementById("lastName");
const username = document.getElementById("username");
const email = document.getElementById("email");
const password = document.getElementById("password");
const confirmPassword = document.getElementById("confirmPassword");

function messageCheck(e) {
    const MAX = 64;
    const name = e.target.value;
    const isInvalid = name.length > MAX;
    e.target.classList.toggle("invalid-form", isInvalid);
    e.target.setAttribute('aria-invalid', String(isInvalid));
}

function removeWhiteSpace(e) {
    e.target.value = e.target.value.replace(/\s+/g, "_");
}

function emailCheck(e) {
    const email = e.target.value;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const isValid = emailRegex.test(email);
    e.target.classList.toggle("invalid-form", !isValid);
    e.target.setAttribute('aria-invalid', String(!isValid));
}

function passwordCheck(e) {
    const password = e.target.value;
    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{12,}$/;
    const isValid = passwordRegex.test(password);
    e.target.classList.toggle("invalid-form", !isValid);
    e.target.setAttribute('aria-invalid', String(!isValid));
}

function confirmCheck() {
    if (confirmPassword.value === "") return;

    const isInvalid = confirmPassword.value !== password.value;
    confirmPassword.classList.toggle("invalid-form", isInvalid);
    confirmPassword.setAttribute("aria-invalid", String(isInvalid));
}

message.addEventListener("input", messageCheck)
lastName.addEventListener("input", messageCheck);
username.addEventListener("input", messageCheck);
username.addEventListener("input", removeWhiteSpace);
email.addEventListener("input", emailCheck)
password.addEventListener("input", confirmCheck);
confirmPassword.addEventListener("input", confirmCheck);
confirmPassword.addEventListener("input", confirmCheck);