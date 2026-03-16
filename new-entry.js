document.addEventListener('DOMContentLoaded', function() {
    requireLogin();
    buildUserPanel();

    const form = document.getElementById('entryForm');
    const motivationDiv = document.getElementById('motivation');
    const motivationText = document.getElementById('motivationText');

    const dateInput = document.getElementById('date');
    dateInput.valueAsDate = new Date();

    const motivations = [
        "Goed dat je je gedachten hebt opgeschreven.",
        "Elke dag schrijven helpt je groeien.",
        "Je doet het goed, blijf doorgaan.",
        "Reflectie is de sleutel tot zelfverbetering.",
        "Dank je voor het delen van je innerlijke wereld."
    ];

    form.addEventListener('submit', function(e) {
        e.preventDefault();

        const date = document.getElementById('date').value;
        const emotion = document.querySelector('input[name="emotion"]:checked').value;
        const text = document.getElementById('text').value;

        const entry = { username: getCurrentUser(), date, emotion, text };

        // Opslaan in localStorage
        let entries = JSON.parse(localStorage.getItem('dagboekEntries')) || [];
        entries.push(entry);
        localStorage.setItem('dagboekEntries', JSON.stringify(entries));

        // Toon motiverende boodschap
        const randomMotivation = motivations[Math.floor(Math.random() * motivations.length)];
        motivationText.textContent = randomMotivation;
        motivationDiv.classList.remove('hidden');
        motivationDiv.classList.add('fade-in');

        // Na 3 seconden naar entries pagina
        setTimeout(() => {
            window.location.href = 'entries.html';
        }, 3000);
    });
});