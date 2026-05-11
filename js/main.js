// Shared Utilities & Global Logic
document.addEventListener('DOMContentLoaded', () => {
    initNavbar();
    checkAuthStatus();
});

// Navbar Scroll Effect
function initNavbar() {
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
}

// Authentication Check
function checkAuthStatus() {
    const user = JSON.parse(localStorage.getItem('currentUser'));
    const navAuthBtns = document.getElementById('nav-auth-btns');
    
    if (user && navAuthBtns) {
        navAuthBtns.innerHTML = `
            <span style="margin-right: 1rem; font-weight: 600; color: var(--dark)">Hi, ${user.name.split(' ')[0]}</span>
            <button onclick="logout()" class="btn btn-outline" style="padding: 0.5rem 1.5rem">Logout</button>
        `;
    }
}

function logout() {
    localStorage.removeItem('currentUser');
    window.location.href = 'index.html';
}

// Toast Notification System
function showToast(message, type = 'success') {
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        background: ${type === 'success' ? '#4CAF50' : '#F44336'};
        color: white;
        padding: 1rem 2rem;
        border-radius: 10px;
        box-shadow: 0 10px 20px rgba(0,0,0,0.1);
        z-index: 9999;
        animation: slideIn 0.3s ease-out;
    `;
    toast.innerText = message;
    document.body.appendChild(toast);
    
    setTimeout(() => {
        toast.style.animation = 'slideOut 0.3s ease-in';
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

// Simple animations for toast
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn { from { transform: translateX(100%); opacity: 0; } to { transform: translateX(0); opacity: 1; } }
    @keyframes slideOut { from { transform: translateX(0); opacity: 1; } to { transform: translateX(100%); opacity: 0; } }
`;
document.head.appendChild(style);
