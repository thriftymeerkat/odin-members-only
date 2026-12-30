const firstName = document.getElementById("firstName");
const lastName = document.getElementById("lastName");
const username = document.getElementById("username");
const email = document.getElementById("email");
const password = document.getElementById("password");
const confirmPassword = document.getElementById("confirmPassword");

function nameCheck(e) {
    const name = e.target.value;
    e.target.classList.toggle("invalid-form", name.length > 64);
}

function removeWhiteSpace(e) {
    e.target.value = e.target.value.replace(/\s+/g, "_");
}

function emailCheck(e) {
    const email = e.target.value;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const isValid = emailRegex.test(email);
    e.target.classList.toggle("invalid-form", !isValid);
}

function passwordCheck(e) {
    const password = e.target.value;
    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{12,}$/;
    const isValid = passwordRegex.test(password);
    e.target.classList.toggle("invalid-form", !isValid);
}

function confirmCheck(e) {
    const p = password.value
    const confirm = e.target.value;
    e.target.classList.toggle("invalid-form", confirm !== p);
}

firstName.addEventListener("input", nameCheck)
lastName.addEventListener("input", nameCheck);
username.addEventListener("input", nameCheck);
username.addEventListener("input", removeWhiteSpace);
email.addEventListener("input", emailCheck)
password.addEventListener("input", passwordCheck);
confirmPassword.addEventListener("input", confirmCheck);