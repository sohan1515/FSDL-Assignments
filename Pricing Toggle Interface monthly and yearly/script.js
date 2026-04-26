document.addEventListener('DOMContentLoaded', function() {
    // Pricing toggle
    const toggle = document.getElementById('toggle');
    const amounts = document.querySelectorAll('.amount');
    const periods = document.querySelectorAll('.period');

    function updatePrices() {
        const isYearly = toggle.checked;
        amounts.forEach(amount => {
            amount.textContent = isYearly ? amount.dataset.yearly : amount.dataset.monthly;
        });
        periods.forEach(period => {
            period.textContent = isYearly ? '/year' : '/month';
        });
    }

    toggle.addEventListener('change', updatePrices);

    // Modal functionality
    const loginBtn = document.getElementById('login-btn');
    const loginModal = document.getElementById('login-modal');
    const signupModal = document.getElementById('signup-modal');
    const closeBtns = document.querySelectorAll('.close');
    const switchToSignup = document.getElementById('switch-to-signup');
    const switchToLogin = document.getElementById('switch-to-login');
    const loginForm = document.getElementById('login-form');
    const signupForm = document.getElementById('signup-form');

    loginBtn.onclick = function() {
        loginModal.style.display = 'block';
    }

    closeBtns.forEach(btn => {
        btn.onclick = function() {
            loginModal.style.display = 'none';
            signupModal.style.display = 'none';
        }
    });

    window.onclick = function(event) {
        if (event.target == loginModal) {
            loginModal.style.display = 'none';
        }
        if (event.target == signupModal) {
            signupModal.style.display = 'none';
        }
        if (event.target == document.getElementById('payment-modal')) {
            document.getElementById('payment-modal').style.display = 'none';
        }
    }

    switchToSignup.onclick = function(e) {
        e.preventDefault();
        loginModal.style.display = 'none';
        signupModal.style.display = 'block';
    }

    switchToLogin.onclick = function(e) {
        e.preventDefault();
        signupModal.style.display = 'none';
        loginModal.style.display = 'block';
    }

    // Simulate authentication
    loginForm.onsubmit = function(e) {
        e.preventDefault();
        // Simulate login
        alert('Logged in successfully!');
        loginModal.style.display = 'none';
        // Update UI to show logged in state
        loginBtn.textContent = 'Logout';
        loginBtn.onclick = function() {
            alert('Logged out!');
            loginBtn.textContent = 'Login';
            loginBtn.onclick = function() {
                loginModal.style.display = 'block';
            };
        };
    }

    signupForm.onsubmit = function(e) {
        e.preventDefault();
        // Simulate signup
        alert('Signed up successfully!');
        signupModal.style.display = 'none';
        loginBtn.textContent = 'Logout';
        loginBtn.onclick = function() {
            alert('Logged out!');
            loginBtn.textContent = 'Login';
            loginBtn.onclick = function() {
                loginModal.style.display = 'block';
            };
        };
    }

    // Plan selection and dashboard
    const selectButtons = document.querySelectorAll('.plan button');
    const pricingContainer = document.querySelector('.pricing-container');
    const dashboard = document.getElementById('dashboard');
    const selectedPlanSpan = document.getElementById('selected-plan');
    const billingCycleSpan = document.getElementById('billing-cycle');

    selectButtons.forEach(button => {
        button.addEventListener('click', function() {
            const planName = this.parentElement.querySelector('h2').textContent;
            selectedPlanSpan.textContent = planName;
            billingCycleSpan.textContent = toggle.checked ? 'Yearly' : 'Monthly';
            document.getElementById('payment-modal').style.display = 'block';
        });
    });

    const paymentForm = document.getElementById('payment-form');
    paymentForm.onsubmit = function(e) {
        e.preventDefault();
        alert('Payment processed successfully!');
        document.getElementById('payment-modal').style.display = 'none';
        pricingContainer.style.display = 'none';
        dashboard.style.display = 'block';
    };

    // Dashboard buttons
    document.getElementById('manage-billing').onclick = function() {
        alert('Billing management coming soon!');
    };

    document.getElementById('upgrade-plan').onclick = function() {
        dashboard.style.display = 'none';
        pricingContainer.style.display = 'block';
    };

    // FAQ accordion
    const faqQuestions = document.querySelectorAll('.faq-question');
    faqQuestions.forEach(question => {
        question.addEventListener('click', function() {
            const answer = this.nextElementSibling;
            answer.style.display = answer.style.display === 'block' ? 'none' : 'block';
        });
    });
});