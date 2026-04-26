// Theme switcher script

// Get the theme toggle switch
const themeToggle = document.getElementById('theme-toggle');

// Function to get the current theme from localStorage or default to 'light'
function getCurrentTheme() {
    return localStorage.getItem('theme') || 'light';
}

// Function to set the theme
function setTheme(theme) {
    document.body.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
    // Update toggle visual state
    if (theme === 'dark') {
        themeToggle.classList.add('active');
    } else {
        themeToggle.classList.remove('active');
    }
}

// Function to toggle the theme
function toggleTheme() {
    const currentTheme = getCurrentTheme();
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
}

// Initialize the theme on page load
document.addEventListener('DOMContentLoaded', () => {
    const savedTheme = getCurrentTheme();
    setTheme(savedTheme);
});

// Add event listener to the toggle switch
themeToggle.addEventListener('click', toggleTheme);