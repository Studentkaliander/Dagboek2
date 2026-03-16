document.addEventListener('DOMContentLoaded', function () {
    if (getCurrentUser()) {
        window.location.href = 'index.html';
        return;
    }

    const authForm = document.getElementById('authForm');
    const usernameInput = document.getElementById('username');
    const passwordInput = document.getElementById('password');
    const submitBtn = document.getElementById('submitBtn');
    const errorMessage = document.getElementById('errorMessage');

    const loginModeBtn = document.getElementById('loginModeBtn');
    const registerModeBtn = document.getElementById('registerModeBtn');

    let mode = 'login';

    function setMode(newMode) {
        mode = newMode;
        const isLogin = newMode === 'login';
        submitBtn.textContent = isLogin ? 'Inloggen' : 'Registreren';

        loginModeBtn.classList.toggle('active', isLogin);
        registerModeBtn.classList.toggle('active', !isLogin);
        errorMessage.classList.add('hidden');
    }

    function showError(message) {
        errorMessage.textContent = message;
        errorMessage.classList.remove('hidden');
    }

    loginModeBtn.addEventListener('click', () => setMode('login'));
    registerModeBtn.addEventListener('click', () => setMode('register'));

    authForm.addEventListener('submit', async function (e) {
        e.preventDefault();
        errorMessage.classList.add('hidden');

        const username = usernameInput.value.trim();
        const password = passwordInput.value;

        if (!username || !password) {
            showError('Vul zowel gebruikersnaam als wachtwoord in.');
            return;
        }

        const users = getUsers();
        const hashed = await hashPassword(password);

        if (mode === 'login') {
            if (!users[username]) {
                showError('Gebruiker bestaat niet. Maak eerst een account aan.');
                return;
            }
            if (users[username] !== hashed) {
                showError('Wachtwoord onjuist. Probeer het opnieuw.');
                return;
            }

            setCurrentUser(username);
            window.location.href = 'index.html';
            return;
        }

        // register
        if (users[username]) {
            showError('Gebruikersnaam is al in gebruik. Kies een andere.');
            return;
        }

        users[username] = hashed;
        saveUsers(users);
        setCurrentUser(username);
        window.location.href = 'index.html';
    });
});
