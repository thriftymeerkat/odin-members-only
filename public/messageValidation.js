const message = document.getElementById("message");

function messageCheck(e) {
    const MAX = 280;
    const m = e.target.value;
    e.target.classList.toggle("invalid-form", m.length > MAX);
}

message.addEventListener("input", messageCheck)