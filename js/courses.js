// Community Feed Logic
document.addEventListener('DOMContentLoaded', () => {
    loadFeed();
});

function loadFeed() {
    const feedContainer = document.getElementById('feed-container');
    const posts = JSON.parse(localStorage.getItem('posts') || '[]');
    
    // Add some default posts if empty
    if (posts.length === 0) {
        posts.push({
            id: 1,
            author: 'Glamour Glow Admin',
            text: 'Welcome to our community! Share your beauty journey here.',
            likes: 12,
            comments: 3,
            date: new Date().toLocaleDateString()
        });
    }

    feedContainer.innerHTML = posts.map(post => `
        <div class="post-card">
            <div class="post-header">
                <div class="avatar">${post.author.charAt(0)}</div>
                <div>
                    <h4 style="color: var(--dark)">${post.author}</h4>
                    <span style="font-size: 0.8rem; color: var(--gray)">${post.date}</span>
                </div>
            </div>
            <div class="post-content">${post.text}</div>
            <div class="post-actions">
                <div class="action-btn" onclick="likePost(${post.id})">
                    <i class="material-icons">favorite_border</i>
                    <span>${post.likes}</span>
                </div>
                <div class="action-btn">
                    <i class="material-icons">chat_bubble_outline</i>
                    <span>${post.comments}</span>
                </div>
                <div class="action-btn">
                    <i class="material-icons">share</i>
                </div>
            </div>
        </div>
    `).reverse().join('');
}

function createPost() {
    const user = JSON.parse(localStorage.getItem('currentUser'));
    if (!user) {
        showToast('Please login to post!', 'error');
        return;
    }
    
    const text = document.getElementById('post-text').value;
    if (!text) return;

    const posts = JSON.parse(localStorage.getItem('posts') || '[]');
    const newPost = {
        id: Date.now(),
        author: user.name,
        text: text,
        likes: 0,
        comments: 0,
        date: new Date().toLocaleDateString()
    };
    
    posts.push(newPost);
    localStorage.setItem('posts', JSON.stringify(posts));
    document.getElementById('post-text').value = '';
    loadFeed();
    showToast('Posted successfully!');
}

function likePost(id) {
    const posts = JSON.parse(localStorage.getItem('posts') || '[]');
    const post = posts.find(p => p.id === id);
    if (post) {
        post.likes++;
        localStorage.setItem('posts', JSON.stringify(posts));
        loadFeed();
    }
}

function enroll(courseName) {
    const user = JSON.parse(localStorage.getItem('currentUser'));
    if (!user) {
        showToast('Please login to enroll!', 'error');
        return;
    }
    
    const enrollments = JSON.parse(localStorage.getItem('enrollments') || '[]');
    enrollments.push({
        user: user.email,
        course: courseName,
        date: new Date().toLocaleDateString()
    });
    localStorage.setItem('enrollments', JSON.stringify(enrollments));
    showToast(`Enrolled in ${courseName}!`);
}
