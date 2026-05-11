// Razorpay Integration
function handlePayment(serviceName, amount) {
    const user = JSON.parse(localStorage.getItem('currentUser'));
    
    if (!user) {
        showToast('Please login to book a service!', 'error');
        setTimeout(() => window.location.href = 'auth.html', 1500);
        return;
    }

    const options = {
        "key": "rzp_test_UOnExxxxxxxxx", // Replace with real test key if needed
        "amount": amount * 100, // Amount in paise
        "currency": "INR",
        "name": "Glamour Glow Salon",
        "description": `Booking for ${serviceName}`,
        "image": "https://images.unsplash.com/photo-1560750588-73207b1ef5b8?w=100",
        "handler": function (response) {
            saveBooking(serviceName, amount, response.razorpay_payment_id);
        },
        "prefill": {
            "name": user.name,
            "email": user.email,
            "contact": "9876543210"
        },
        "theme": {
            "color": "#C9184A"
        }
    };

    const rzp1 = new Razorpay(options);
    rzp1.on('payment.failed', function (response){
        showToast('Payment Failed: ' + response.error.description, 'error');
    });
    rzp1.open();
}

function saveBooking(serviceName, amount, paymentId) {
    const user = JSON.parse(localStorage.getItem('currentUser'));
    const bookings = JSON.parse(localStorage.getItem('bookings') || '[]');
    
    const newBooking = {
        id: 'BK-' + Date.now(),
        userEmail: user.email,
        userName: user.name,
        service: serviceName,
        amount: amount,
        paymentId: paymentId,
        date: new Date().toLocaleString(),
        status: 'Confirmed'
    };
    
    bookings.push(newBooking);
    localStorage.setItem('bookings', JSON.stringify(bookings));
    
    showToast(`Payment Successful! ${serviceName} booked.`);
    setTimeout(() => window.location.href = 'dashboard.html', 2000);
}
