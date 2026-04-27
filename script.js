let menuIcon = document.querySelector('#menu-icon');
let navbar = document.querySelector('.navbar');

// TOGGLE MENU
menuIcon.onclick = () => {
    menuIcon.classList.toggle('bx-x');
    navbar.classList.toggle('active');
};

// CLOSE MENU AFTER CLICK (important for mobile)
document.querySelectorAll('.navbar a').forEach(link => {
    link.onclick = () => {
        menuIcon.classList.remove('bx-x');
        navbar.classList.remove('active');
    };
});