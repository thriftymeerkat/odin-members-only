const msgElement = document.getElementById("message");

function messageCheck(e) {
    const MAX = 280;
    const msgText = e.target.value;
    const isInvalid = msgText.length > MAX;
    e.target.classList.toggle("invalid-form", isInvalid);
    e.target.setAttribute('aria-invalid', String(isInvalid));
}

msgElement.addEventListener("input", messageCheck)