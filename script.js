const personList = document.getElementById('personList');
const pairsList = document.getElementById('pairsList');
const addBtn = document.getElementById('addBtn');
const generateBtn = document.getElementById('generateBtn');
const newPersonInput = document.getElementById('newPerson');
const newLevelSelect = document.getElementById('newLevel');
const levelFilterCheckbox = document.getElementById('levelFilter');

// Liste statique initiale
let people = [
    { name: "MAAMI", level: 5 },
    { name: "BANAOUI", level: 4 },
    { name: "SARHIR", level: 4 },
    { name: "YOUSFI", level: 4 },
    { name: "LAHMAMSSI", level: 4 },
    { name: "AIT AHMED", level: 3 },
    { name: "DADDA", level: 3 },
    { name: "GOUNANE", level: 3 },
    { name: "EL KHOUZIRI", level: 3 },
    { name: "BADR", level: 3 },
    { name: "A.AITTALB", level: 2 },
    { name: "ZITANE", level: 2 },
    { name: "FARID", level: 2 },
    { name: "ABDESSAMAD", level: 1 },
    { name: "HASSAN", level: 1 }
];

// Afficher la liste
function renderList() {
    personList.innerHTML = '';
    people.forEach((person, index) => {
        const div = document.createElement('div');
        div.className = 'person-item';
        div.innerHTML = `
            <input type="checkbox" id="p${index}" value="${person.name}">
            <label for="p${index}">${person.name} (Lv ${person.level})</label>
        `;
        personList.appendChild(div);
    });
}

// Ajouter une personne
addBtn.addEventListener('click', () => {
    const name = newPersonInput.value.trim();
    const level = parseInt(newLevelSelect.value);

    if (!name) return alert("Veuillez entrer un nom.");
    if (people.find(p => p.name.toLowerCase() === name.toLowerCase())) {
        return alert("Ce nom existe déjà !");
    }

    people.push({ name, level });
    renderList();
    newPersonInput.value = '';
});

// Vérifie si deux niveaux sont incompatibles selon les règles
function isIncompatible(levelA, levelB) {
    if (levelA === levelB && levelA >= 4) return true; // deux forts du même niveau
    if ((levelA === 4 && levelB === 5) || (levelA === 5 && levelB === 4)) return true; // 4 ↔ 5
    return false;
}

// Générer les binômes
generateBtn.addEventListener('click', () => {
    const selected = Array.from(document.querySelectorAll('input[type="checkbox"]:checked'))
        .map(el => el.value);

    if (selected.length < 2) {
        alert("Sélectionne au moins 2 personnes !");
        return;
    }

    const selectedPeople = people.filter(p => selected.includes(p.name));
    let shuffled = selectedPeople.sort(() => Math.random() - 0.5);
    const applyFilter = levelFilterCheckbox.checked;
    const pairs = [];

    while (shuffled.length > 0) {
        const personA = shuffled.shift();
        let partner = null;

        if (shuffled.length > 0) {
            if (applyFilter) {
                // Trouver un partenaire compatible
                const index = shuffled.findIndex(p => !isIncompatible(personA.level, p.level));
                if (index !== -1) {
                    partner = shuffled.splice(index, 1)[0];
                } else {
                    // Aucun compatible strictement trouvé
                    partner = shuffled.shift();
                }
            } else {
                partner = shuffled.shift();
            }
        }

        pairs.push({ a: personA, b: partner || null });
    }

    // Vérification finale du respect des règles
    if (applyFilter) {
        const invalidPairs = pairs.filter(p => p.b && isIncompatible(p.a.level, p.b.level));
        if (invalidPairs.length > 0) {
            alert("⚠️ Impossible de créer tous les binômes sans enfreindre les règles de niveau !");
        }
    }

    // Affichage
    pairsList.innerHTML = '';
    pairs.forEach(({ a, b }) => {
        const div = document.createElement('div');
        div.className = 'pair';
        div.textContent = `${a.name} (Lv ${a.level}) ❤️ ${b ? `${b.name} (Lv ${b.level})` : "⚠️ Pas de binôme"}`;
        pairsList.appendChild(div);
    });
});

// Initialisation
renderList();