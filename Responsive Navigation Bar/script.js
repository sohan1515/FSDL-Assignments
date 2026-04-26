const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');
const dropdowns = document.querySelectorAll('.dropdown');
const darkModeToggles = document.querySelectorAll('.dark-mode-toggle');
const loginBtns = document.querySelectorAll('.login-btn, .login-link');

hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});

dropdowns.forEach(dropdown => {
    const dropbtn = dropdown.querySelector('.dropbtn');
    const dropdownContent = dropdown.querySelector('.dropdown-content');

    dropbtn.addEventListener('click', (e) => {
        e.preventDefault();
        dropdownContent.style.display = dropdownContent.style.display === 'block' ? 'none' : 'block';
    });
});

darkModeToggles.forEach(toggle => {
    toggle.addEventListener('click', () => {
        document.body.classList.toggle('dark');
        const isDark = document.body.classList.contains('dark');
        toggle.textContent = isDark ? '☀️' : '🌙';
    });
});

loginBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        alert('Login functionality not implemented yet.');
    });
});