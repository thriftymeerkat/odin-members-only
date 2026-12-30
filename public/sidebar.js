// Prevents sidebar from animating out of screen when resizing the window
let resizeTimer;
window.addEventListener("resize", () => {
    document.body.classList.add("resize-animation-stopper");
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
        document.body.classList.remove("resize-animation-stopper");
    }, 400);
});

// Automatically unchecks the burger menu when resizing the window above 768px
const desktop = window.matchMedia('(min-width: 768px)');
const menuToggle = document.querySelector('.hamburger-menu input');

desktop.addEventListener('change', (event) => {
    if (event.matches) menuToggle.checked = false;
});