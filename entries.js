document.addEventListener('DOMContentLoaded', function() {
    requireLogin();
    buildUserPanel();

    const currentUser = getCurrentUser();
    const entriesList = document.getElementById('entriesList');
    const entries = JSON.parse(localStorage.getItem('dagboekEntries')) || [];
    const userEntries = entries.filter(entry => entry.username === currentUser);

    if (userEntries.length === 0) {
        entriesList.innerHTML = '<p>Je hebt nog geen entries. <a href="new-entry.html">Schrijf je eerste entry!</a></p>';
    } else {
        userEntries.reverse().forEach(entry => {
            const entryDiv = document.createElement('div');
            entryDiv.className = 'entry';
            entryDiv.innerHTML = `
                <h3>${entry.date} - ${entry.emotion}</h3>
                <p>${entry.text.replace(/\n/g, '<br>')}</p>
            `;
            entriesList.appendChild(entryDiv);
        });
    }
});