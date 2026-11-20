// Authentication Management for Codathor

const API_BASE_URL = window.location.origin.includes('localhost')
    ? 'http://localhost:5000/api'
    : '/api';

const Auth = {
    getUser() {
        const user = localStorage.getItem('codathor_user');
        return user ? JSON.parse(user) : null;
    },

    getToken() {
        return localStorage.getItem('codathor_token');
    },

    setUser(user, token) {
        localStorage.setItem('codathor_user', JSON.stringify(user));
        if (token) localStorage.setItem('codathor_token', token);
        this.updateUI();
    },

    logout() {
        localStorage.removeItem('codathor_user');
        localStorage.removeItem('codathor_token');
        this.updateUI();
        window.location.reload();
    },

    updateUI() {
        const user = this.getUser();
        const loginBtn = document.getElementById('login-btn');
        const registerBtn = document.getElementById('register-btn');
        const profileBtn = document.getElementById('profile-btn');
        const logoutBtn = document.getElementById('logout-btn');

        const mobileLoginBtn = document.getElementById('mobile-login-btn');
        const mobileRegisterBtn = document.getElementById('mobile-register-btn');
        const mobileProfileBtn = document.getElementById('mobile-profile-btn');
        const mobileLogoutBtn = document.getElementById('mobile-logout-btn');

        if (user) {
            if (loginBtn) loginBtn.style.display = 'none';
            if (registerBtn) registerBtn.style.display = 'none';
            if (profileBtn) profileBtn.style.display = 'inline-block';
            if (logoutBtn) logoutBtn.style.display = 'inline-block';

            if (mobileLoginBtn) mobileLoginBtn.style.display = 'none';
            if (mobileRegisterBtn) mobileRegisterBtn.style.display = 'none';
            if (mobileProfileBtn) mobileProfileBtn.style.display = 'block';
            if (mobileLogoutBtn) mobileLogoutBtn.style.display = 'block';
        } else {
            if (loginBtn) loginBtn.style.display = 'inline-block';
            if (registerBtn) registerBtn.style.display = 'inline-block';
            if (profileBtn) profileBtn.style.display = 'none';
            if (logoutBtn) logoutBtn.style.display = 'none';

            if (mobileLoginBtn) mobileLoginBtn.style.display = 'block';
            if (mobileRegisterBtn) mobileRegisterBtn.style.display = 'block';
            if (mobileProfileBtn) mobileProfileBtn.style.display = 'none';
            if (mobileLogoutBtn) mobileLogoutBtn.style.display = 'none';
        }
    },

    openModal(formType) {
        const modal = document.getElementById('authModal');
        const loginForm = document.getElementById('login-form');
        const registerForm = document.getElementById('register-form');
        if (!modal) return;

        modal.style.display = 'flex';
        if (formType === 'login') {
            if (loginForm) loginForm.style.display = 'block';
            if (registerForm) registerForm.style.display = 'none';
        } else {
            if (loginForm) loginForm.style.display = 'none';
            if (registerForm) registerForm.style.display = 'block';
        }
    },

    closeModal() {
        const modal = document.getElementById('authModal');
        if (modal) modal.style.display = 'none';
    },

    init() {
        this.updateUI();

        const modal = document.getElementById('authModal');
        const closeModalBtns = document.querySelectorAll('.close-modal');

        // Close modal on X click
        closeModalBtns.forEach(btn => {
            btn.addEventListener('click', () => this.closeModal());
        });

        // Close modal on backdrop click
        if (modal) {
            modal.addEventListener('click', (e) => {
                if (e.target === modal) this.closeModal();
            });
        }

        // Toggle between login ↔ register forms inside modal
        const showRegister = document.getElementById('show-register');
        const showLogin = document.getElementById('show-login');
        if (showRegister) showRegister.addEventListener('click', (e) => { e.preventDefault(); this.openModal('register'); });
        if (showLogin) showLogin.addEventListener('click', (e) => { e.preventDefault(); this.openModal('login'); });

        // Open modal from nav buttons
        const loginBtn = document.getElementById('login-btn');
        const mobileLoginBtn = document.getElementById('mobile-login-btn');
        const registerBtn = document.getElementById('register-btn');
        const mobileRegisterBtn = document.getElementById('mobile-register-btn');

        if (loginBtn) loginBtn.addEventListener('click', (e) => { e.preventDefault(); this.openModal('login'); });
        if (mobileLoginBtn) mobileLoginBtn.addEventListener('click', (e) => { e.preventDefault(); this.openModal('login'); });
        if (registerBtn) registerBtn.addEventListener('click', (e) => { e.preventDefault(); this.openModal('register'); });
        if (mobileRegisterBtn) mobileRegisterBtn.addEventListener('click', (e) => { e.preventDefault(); this.openModal('register'); });

        // Handle login form submit
        const loginForm = document.getElementById('loginForm');
        if (loginForm) {
            loginForm.addEventListener('submit', async (e) => {
                e.preventDefault();
                const email = document.getElementById('login-email').value;
                const password = document.getElementById('login-password').value;

                try {
                    const res = await fetch(`${API_BASE_URL}/auth/login`, {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({ email, password })
                    });
                    const data = await res.json();
                    if (data.success) {
                        this.setUser(data.user, data.token);
                        this.closeModal();
                        alert(`Welcome back, ${data.user.name}!`);
                    } else {
                        alert(data.message || 'Login failed');
                    }
                } catch (err) {
                    // Fallback for offline / no backend
                    this.setUser({ name: email.split('@')[0], email }, 'local-token');
                    this.closeModal();
                    alert(`Welcome back, ${email.split('@')[0]}!`);
                }
            });
        }

        // Handle register form submit
        const regForm = document.getElementById('registerForm');
        if (regForm) {
            regForm.addEventListener('submit', async (e) => {
                e.preventDefault();
                const name = document.getElementById('register-name').value;
                const email = document.getElementById('register-email').value;
                const password = document.getElementById('register-password').value;
                const confirmPassword = document.getElementById('register-confirm-password').value;

                if (password !== confirmPassword) {
                    alert('Passwords do not match!');
                    return;
                }

                try {
                    const res = await fetch(`${API_BASE_URL}/auth/register`, {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({ name, email, password })
                    });
                    const data = await res.json();
                    if (data.success) {
                        this.setUser(data.user, data.token);
                        this.closeModal();
                        alert(`Account created! Welcome, ${data.user.name}!`);
                    } else {
                        alert(data.message || 'Registration failed');
                    }
                } catch (err) {
                    // Fallback for offline / no backend
                    this.setUser({ name, email }, 'local-token');
                    this.closeModal();
                    alert(`Account created! Welcome, ${name}!`);
                }
            });
        }

        // Logout buttons
        const logoutBtn = document.getElementById('logout-btn');
        const mobileLogoutBtn = document.getElementById('mobile-logout-btn');
        if (logoutBtn) logoutBtn.addEventListener('click', (e) => { e.preventDefault(); this.logout(); });
        if (mobileLogoutBtn) mobileLogoutBtn.addEventListener('click', (e) => { e.preventDefault(); this.logout(); });
    }
};

document.addEventListener('DOMContentLoaded', () => {
    Auth.init();
});
