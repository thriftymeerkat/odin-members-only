const username = document.getElementById("username");

function removeWhiteSpace(e) {
    e.target.value = e.target.value.replace(/\s+/g, "_");
}

username.addEventListener('input', removeWhiteSpace);
