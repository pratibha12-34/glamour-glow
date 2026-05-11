// Authentication Logic
function switchTab(tab) {
    const loginForm = document.getElementById('login-form');
    const registerForm = document.getElementById('register-form');
    const tabs = document.querySelectorAll('.auth-tab');
    
    tabs.forEach(t => t.classList.remove('active'));
    
    if (tab === 'login') {
        loginForm.style.display = 'block';
        registerForm.style.display = 'none';
        tabs[0].classList.add('active');
    } else {
        loginForm.style.display = 'none';
        registerForm.style.display = 'block';
        tabs[1].classList.add('active');
    }
}

// Handle Login
document.getElementById('login-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('login-email').value;
    const password = document.getElementById('login-password').value;
    
    // Admin Check
    if (email === 'admin@glamourglow.com' && password === 'Admin@123') {
        const user = { name: 'Admin Glow', email: email, role: 'admin' };
        localStorage.setItem('currentUser', JSON.stringify(user));
        showToast('Admin Login Successful!');
        setTimeout(() => window.location.href = 'dashboard.html', 1000);
        return;
    }
    
    // Regular User Check (from localStorage)
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const user = users.find(u => u.email === email && u.password === password);
    
    if (user) {
        localStorage.setItem('currentUser', JSON.stringify(user));
        showToast('Login Successful!');
        setTimeout(() => window.location.href = 'dashboard.html', 1000);
    } else {
        showToast('Invalid credentials!', 'error');
    }
});

// Handle Register
document.getElementById('register-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('reg-name').value;
    const email = document.getElementById('reg-email').value;
    const password = document.getElementById('reg-password').value;
    
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    
    if (users.find(u => u.email === email)) {
        showToast('User already exists!', 'error');
        return;
    }
    
    const newUser = { name, email, password, role: 'user', joined: new Date().toISOString() };
    users.push(newUser);
    localStorage.setItem('users', JSON.stringify(users));
    localStorage.setItem('currentUser', JSON.stringify(newUser));
    
    showToast('Account Created Successfully!');
    setTimeout(() => window.location.href = 'dashboard.html', 1000);
});
