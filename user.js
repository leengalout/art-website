window.onload = () => {
    const users = JSON.parse(localStorage.getItem('users')) || [];
    const list = document.getElementById('userList');

    if (users.length === 0) {
        list.innerHTML = '<li class="empty-message">لا يوجد مستخدمون مسجلون بعد</li>';
        return;
    }
    
    users.forEach(user => {
        const li = document.createElement('li');
        li.innerHTML = `<span class="user-icon">👤</span> ${user.username} | <span class="email-icon">✉️</span> ${user.email}`;
        list.appendChild(li);
    });
};