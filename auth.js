// auth.js - eenvoudige lokale login/loguit en gebruikersbeheer

function getUsers() {
    return JSON.parse(localStorage.getItem('dagboekUsers') || '{}');
}

function saveUsers(users) {
    localStorage.setItem('dagboekUsers', JSON.stringify(users));
}

async function hashPassword(password) {
    if (window.crypto && crypto.subtle && crypto.subtle.digest) {
        const encoder = new TextEncoder();
        const data = encoder.encode(password);
        const hashBuffer = await crypto.subtle.digest('SHA-256', data);
        const hashArray = Array.from(new Uint8Array(hashBuffer));
        return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
    }

    // Fallback: gebruik Base64 (niet veilig, maar werkt op oudere browsers / file://)
    return btoa(password);
}

function getCurrentUser() {
    return localStorage.getItem('dagboekCurrentUser');
}

function setCurrentUser(username) {
    localStorage.setItem('dagboekCurrentUser', username);
}

function clearCurrentUser() {
    localStorage.removeItem('dagboekCurrentUser');
}

function requireLogin() {
    if (!getCurrentUser()) {
        window.location.href = 'login.html';
    }
}

function buildUserPanel() {
    const currentUser = getCurrentUser();
    if (!currentUser) return;

    const sidebar = document.querySelector('.sidebar');
    if (!sidebar) return;

    let panel = sidebar.querySelector('.user-panel');
    if (!panel) {
        panel = document.createElement('div');
        panel.className = 'user-panel';
        sidebar.appendChild(panel);
    }

    panel.innerHTML = `
        <div class="user-info">
            <span>Ingelogd als <strong>${currentUser}</strong></span>
        </div>
        <button id="logoutBtn" class="logout-btn">Uitloggen</button>
    `;

    const logoutBtn = panel.querySelector('#logoutBtn');
    logoutBtn.addEventListener('click', () => {
        clearCurrentUser();
        window.location.href = 'login.html';
    });
}
