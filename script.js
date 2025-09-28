// This script initializes the Lucide icons and handles the interactive elements on the page.
lucide.createIcons();

// --- Login & Sign Up Modals ---
const loginBtn = document.getElementById('login-btn');
const loginModal = document.getElementById('login-modal');
const closeModalBtn = document.getElementById('close-modal-btn');
const loginForm = document.getElementById('login-form');
const loginMessage = document.getElementById('login-message');
const signupBtn = document.getElementById('signup-btn');
const signupModal = document.getElementById('signup-modal');
const closeSignupModalBtn = document.getElementById('close-signup-modal-btn');
const signupForm = document.getElementById('signup-form');
const signupMessage = document.getElementById('signup-message');

const correctUsername = 'admin';
const correctPassword = 'password123';

function openLoginModal() {
    loginModal.classList.remove('hidden');
    loginMessage.classList.add('hidden');
}

function closeLoginModal() {
    loginModal.classList.add('hidden');
    loginForm.reset();
}

function openSignupModal() {
    signupModal.classList.remove('hidden');
    signupMessage.classList.add('hidden');
}

function closeSignupModal() {
    signupModal.classList.add('hidden');
    signupForm.reset();
}

loginBtn.addEventListener('click', openLoginModal);
closeModalBtn.addEventListener('click', closeLoginModal);
signupBtn.addEventListener('click', openSignupModal);
closeSignupModalBtn.addEventListener('click', closeSignupModal);

document.addEventListener('click', (e) => {
    if (e.target === loginModal) {
        closeLoginModal();
    }
    if (e.target === signupModal) {
        closeSignupModal();
    }
});

loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const usernameInput = document.getElementById('username').value;
    const passwordInput = document.getElementById('password').value;
    if (usernameInput === correctUsername && passwordInput === correctPassword) {
        loginMessage.textContent = 'Login successful!';
        loginMessage.classList.remove('hidden', 'text-red-400');
        loginMessage.classList.add('text-lime-accent');
        setTimeout(() => {
            closeLoginModal();
        }, 1500);
    } else {
        loginMessage.textContent = 'Invalid username or password.';
        loginMessage.classList.remove('hidden', 'text-lime-accent');
        loginMessage.classList.add('text-red-400');
    }
});

signupForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const newUsername = document.getElementById('new-username').value;
    const newEmail = document.getElementById('new-email').value;
    const newPassword = document.getElementById('new-password').value;
    if (newUsername && newEmail && newPassword) {
        signupMessage.textContent = 'Account created successfully!';
        signupMessage.classList.remove('hidden', 'text-red-400');
        signupMessage.classList.add('text-lime-accent');
        setTimeout(() => {
            closeSignupModal();
            openLoginModal();
        }, 1500);
    } else {
        signupMessage.textContent = 'Please fill out all fields.';
        signupMessage.classList.remove('hidden', 'text-lime-accent');
        signupMessage.classList.add('text-red-400');
    }
});

// --- New Functionality: Pricing Toggle ---
const billingToggle = document.getElementById('billing-toggle');
const monthlyPrices = [49, 149, 'Custom']; // The third plan has a different price format
const annualPrices = [49 * 12 * 0.8, 149 * 12 * 0.8, 'Custom'];
const priceElements = document.querySelectorAll('#pricing .font-extrabold.font-montserrat');

billingToggle.addEventListener('change', () => {
    if (billingToggle.checked) { // Annual is checked
        priceElements[0].textContent = `$${annualPrices[0].toFixed(0)}`;
        priceElements[1].textContent = `$${annualPrices[1].toFixed(0)}`;
        priceElements[2].textContent = annualPrices[2];
        document.querySelector('#pricing .text-lg.text-gray-400').textContent = '/year';
        document.querySelector('#pricing .text-xl.text-gray-300').textContent = '/year';
        document.querySelector('#pricing .text-lg.text-gray-400:nth-of-type(2)').textContent = '/quote';

    } else { // Monthly is checked
        priceElements[0].textContent = `$${monthlyPrices[0]}`;
        priceElements[1].textContent = `$${monthlyPrices[1]}`;
        priceElements[2].textContent = monthlyPrices[2];
        document.querySelector('#pricing .text-lg.text-gray-400').textContent = '/month';
        document.querySelector('#pricing .text-xl.text-gray-300').textContent = '/month';
        document.querySelector('#pricing .text-lg.text-gray-400:nth-of-type(2)').textContent = '/quote';
    }
});

// --- New Functionality: Contact Form Submission ---
const contactForm = document.getElementById('contact-form');
const contactMessage = document.getElementById('contact-message');

contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // In a real application, you would send this data to a server.
    // Here, we just simulate a success message.
    
    contactMessage.textContent = 'Thank you for your message! We will get back to you shortly.';
    contactMessage.classList.remove('hidden', 'text-red-400');
    contactMessage.classList.add('text-lime-accent');
    
    // Reset the form after a short delay
    setTimeout(() => {
        contactForm.reset();
        contactMessage.classList.add('hidden');
    }, 3000);
});