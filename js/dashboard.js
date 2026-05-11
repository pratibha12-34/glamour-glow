// Dashboard Logic
document.addEventListener('DOMContentLoaded', () => {
    initDashboard();
});

function initDashboard() {
    const user = JSON.parse(localStorage.getItem('currentUser'));
    if (!user) {
        window.location.href = 'auth.html';
        return;
    }

    const title = document.getElementById('dashboard-title');
    title.innerText = `Welcome, ${user.name}`;

    if (user.role === 'admin') {
        renderAdminView();
    } else {
        renderUserView(user.email);
    }
}

function renderAdminView() {
    document.getElementById('admin-view').style.display = 'block';
    
    const bookings = JSON.parse(localStorage.getItem('bookings') || '[]');
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    
    // Update Stats
    document.getElementById('total-bookings').innerText = bookings.length;
    const revenue = bookings.reduce((sum, b) => sum + b.amount, 0);
    document.getElementById('total-revenue').innerText = `₹${revenue}`;
    document.getElementById('total-users').innerText = users.length + 1; // +1 for admin

    // Render Table
    const tbody = document.getElementById('bookings-body');
    tbody.innerHTML = bookings.map(b => `
        <tr>
            <td>${b.userName}</td>
            <td>${b.service}</td>
            <td>${b.date}</td>
            <td>₹${b.amount}</td>
            <td><span style="color: #4CAF50">●</span> ${b.status}</td>
        </tr>
    `).reverse().join('');

    // Charts
    initCharts(bookings);
}

function renderUserView(email) {
    document.getElementById('user-view').style.display = 'block';
    
    const bookings = JSON.parse(localStorage.getItem('bookings') || '[]');
    const userBookings = bookings.filter(b => b.userEmail === email);
    
    const enrollments = JSON.parse(localStorage.getItem('enrollments') || '[]');
    const userEnrollments = enrollments.filter(e => e.user === email);

    document.getElementById('user-bookings-count').innerText = userBookings.length;
    document.getElementById('user-courses-count').innerText = userEnrollments.length;

    const tbody = document.getElementById('user-bookings-body');
    tbody.innerHTML = userBookings.map(b => `
        <tr>
            <td>${b.service}</td>
            <td>${b.date}</td>
            <td>₹${b.amount}</td>
            <td><span style="color: #4CAF50">●</span> ${b.status}</td>
        </tr>
    `).reverse().join('');
}

function initCharts(bookings) {
    // Service Distribution Chart
    const serviceCounts = {};
    bookings.forEach(b => {
        serviceCounts[b.service] = (serviceCounts[b.service] || 0) + 1;
    });

    const ctx1 = document.getElementById('serviceChart').getContext('2d');
    new Chart(ctx1, {
        type: 'doughnut',
        data: {
            labels: Object.keys(serviceCounts),
            datasets: [{
                data: Object.values(serviceCounts),
                backgroundColor: ['#C9184A', '#FF758F', '#D4A853', '#590D22', '#FFB7C5']
            }]
        },
        options: { responsive: true, plugins: { legend: { position: 'bottom' } } }
    });

    // Weekly Appointments Chart (Dummy Data for visual)
    const ctx2 = document.getElementById('appointmentsChart').getContext('2d');
    new Chart(ctx2, {
        type: 'bar',
        data: {
            labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
            datasets: [{
                label: 'Appointments',
                data: [12, 19, 3, 5, 2, 15, 20],
                backgroundColor: 'rgba(201, 24, 74, 0.6)',
                borderColor: '#C9184A',
                borderWidth: 1
            }]
        },
        options: { scales: { y: { beginAtZero: true } } }
    });
}
