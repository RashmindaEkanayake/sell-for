// Auth Logic
const USERS_KEY = 'sellfor_users';
const SESSION_KEY = 'sellfor_session';

// Initialize default admin and user if not exists
function initUsers() {
    if (!localStorage.getItem(USERS_KEY)) {
        const defaultUsers = [
            { id: 1, name: 'Admin Account', email: 'admin@sellfor.com', password: 'password', role: 'admin' },
            { id: 2, name: 'Customer', email: 'user@sellfor.com', password: 'password', role: 'customer' }
        ];
        localStorage.setItem(USERS_KEY, JSON.stringify(defaultUsers));
    }
}

function getUsers() {
    initUsers();
    return JSON.parse(localStorage.getItem(USERS_KEY));
}

function getCurrentUser() {
    const session = localStorage.getItem(SESSION_KEY);
    return session ? JSON.parse(session) : null;
}

function loginUser(email, password) {
    const users = getUsers();
    const user = users.find(u => u.email === email && u.password === password);
    if (user) {
        localStorage.setItem(SESSION_KEY, JSON.stringify(user));
        return true;
    }
    return false;
}

function signupUser(name, email, password) {
    const users = getUsers();
    if (users.find(u => u.email === email)) {
        return false; // Email config exists
    }
    const newUser = {
        id: Date.now(),
        name,
        email,
        password,
        role: 'customer' // Default role
    };
    users.push(newUser);
    localStorage.setItem(USERS_KEY, JSON.stringify(users));

    // Auto login
    localStorage.setItem(SESSION_KEY, JSON.stringify(newUser));
    return true;
}

function logoutUser() {
    localStorage.removeItem(SESSION_KEY);
    window.location.reload();
}

function requireAdmin() {
    const user = getCurrentUser();
    if (!user || user.role !== 'admin') {
        window.location.href = 'index.html';
    }
}

// UI UPDATE LOGIC FOR NAVBAR
document.addEventListener('DOMContentLoaded', () => {
    initUsers();

    // Auth Dropdown UI Setup
    const authBtn = document.getElementById('auth-menu-button');
    const authDropdown = document.getElementById('auth-dropdown-menu');

    const unauthView = document.getElementById('auth-unauthenticated');
    const authView = document.getElementById('auth-authenticated');
    const userNameEl = document.getElementById('auth-user-name');
    const userRoleEl = document.getElementById('auth-user-role');
    const adminLinkEl = document.getElementById('auth-admin-link');
    const logoutBtn = document.getElementById('auth-logout');
    const authAvatar = document.getElementById('auth-user-avatar');

    if (authBtn && authDropdown) {
        // Toggle dropdown
        authBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            authDropdown.classList.toggle('hidden');
        });

        // Close on outside click
        document.addEventListener('click', (e) => {
            if (!authBtn.contains(e.target) && !authDropdown.contains(e.target)) {
                authDropdown.classList.add('hidden');
            }
        });

        // Update UI based on state
        const currentUser = getCurrentUser();
        if (currentUser) {
            unauthView.classList.add('hidden');
            authView.classList.remove('hidden');
            userNameEl.textContent = currentUser.name;
            userRoleEl.textContent = currentUser.role;

            // Generate avatar from initials
            const initial = currentUser.name.charAt(0).toUpperCase();
            authAvatar.src = `https://ui-avatars.com/api/?name=${initial}&background=ec5b13&color=fff&bold=true`;

            if (currentUser.role === 'admin') {
                adminLinkEl.classList.remove('hidden');
            } else {
                adminLinkEl.classList.add('hidden');
            }

            logoutBtn.addEventListener('click', () => {
                logoutUser();
            });
        } else {
            unauthView.classList.remove('hidden');
            authView.classList.add('hidden');
            authAvatar.src = 'https://ui-avatars.com/api/?name=Guest&background=94a3b8&color=fff';
        }
    }
});
