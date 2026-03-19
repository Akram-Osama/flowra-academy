// Sign Up Modal Functionality
document.addEventListener('DOMContentLoaded', function () {
    // Sign Up Modal
    const signupModal = document.getElementById('signup-modal');
    const signupBtn = document.getElementById('signup-btn');
    const signupCloseBtn = document.getElementById('signup-close');

    // Open signup modal when signup button is clicked
    signupBtn.addEventListener('click', function (e) {
        e.preventDefault();
        signupModal.style.display = 'flex';
        // Trigger animation
        setTimeout(() => signupModal.classList.add('show'), 10);
    });

    // Close signup modal when close button is clicked
    signupCloseBtn.addEventListener('click', function () {
        signupModal.classList.remove('show');
        // Hide after animation
        setTimeout(() => signupModal.style.display = 'none', 300);
    });

    // Close signup modal when clicking outside the modal content
    signupModal.addEventListener('click', function (e) {
        if (e.target === signupModal) {
            signupModal.classList.remove('show');
            setTimeout(() => signupModal.style.display = 'none', 300);
        }
    });

    // Sign In Modal
    const loginModal = document.getElementById('login-modal');
    const loginBtn = document.getElementById('login-btn');
    const loginCloseBtn = document.getElementById('login-close');

    // Open login modal when login button is clicked
    loginBtn.addEventListener('click', function (e) {
        e.preventDefault();
        loginModal.style.display = 'flex';
        // Trigger animation
        setTimeout(() => loginModal.classList.add('show'), 10);
    });

    // Close login modal when close button is clicked
    loginCloseBtn.addEventListener('click', function () {
        loginModal.classList.remove('show');
        // Hide after animation
        setTimeout(() => loginModal.style.display = 'none', 300);
    });

    // Close login modal when clicking outside the modal content
    loginModal.addEventListener('click', function (e) {
        if (e.target === loginModal) {
            loginModal.classList.remove('show');
            setTimeout(() => loginModal.style.display = 'none', 300);
        }
    });
});