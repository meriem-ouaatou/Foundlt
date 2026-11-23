/* Connexion.js — inscription / connexion (démo, données dans localStorage)
   Interface : onglets, âge, niveau d'études (version d'Assia).
   Session et profil : partagés avec toutes les pages via base.js (Base.login). */

// Page demandée avant la connexion (ex. ?next=declarer.html) — nom de fichier .html uniquement
const nextParam = new URLSearchParams(window.location.search).get("next");
const nextPage = nextParam && /^[\w-]+\.html$/i.test(nextParam) ? nextParam : null;

// Éléments
const loginForm = document.getElementById("loginForm");
const registerForm = document.getElementById("registerForm");
const loginTab = document.getElementById("loginTab");
const registerTab = document.getElementById("registerTab");
const messageBox = document.getElementById("messageBox");


// Messages
function showMessage(message, type) {
    messageBox.textContent = message;
    messageBox.className = "message-box show " + type;
}
function hideMessage() {
    messageBox.className = "message-box";
}


// Changer de formulaire
function showLogin() {
    loginForm.classList.remove("hidden");
    registerForm.classList.add("hidden");
    loginTab.classList.add("active");
    registerTab.classList.remove("active");
    hideMessage();
}
function showRegister() {
    registerForm.classList.remove("hidden");
    loginForm.classList.add("hidden");
    registerTab.classList.add("active");
    loginTab.classList.remove("active");
    hideMessage();
}

loginTab.addEventListener("click", showLogin);
registerTab.addEventListener("click", showRegister);
document.getElementById("goRegister").addEventListener("click", function (e) { e.preventDefault(); showRegister(); });
document.getElementById("goLogin").addEventListener("click", function (e) { e.preventDefault(); showLogin(); });


// ===== Comptes : plusieurs utilisateurs, rangés par email dans « foundletsUsers » =====
function getUsers() {
    let users = {};
    try { users = JSON.parse(localStorage.getItem("foundletsUsers") || "{}") || {}; } catch (e) {}
    // ancien format (un seul compte) : on le récupère une fois
    try {
        const old = JSON.parse(localStorage.getItem("foundletsUser") || "null");
        if (old && old.email) {
            const k = old.email.toLowerCase();
            if (!users[k]) users[k] = old;
            localStorage.removeItem("foundletsUser");
            localStorage.setItem("foundletsUsers", JSON.stringify(users));
        }
    } catch (e) {}
    return users;
}
function saveUsers(users) { localStorage.setItem("foundletsUsers", JSON.stringify(users)); }

// Email académique : @uca.ac.ma (et @uca.ma, accepté aussi par la page Déclarer)
function validEmail(email) {
    return /^[a-zA-Z0-9._%+-]+@uca(\.ac)?\.ma$/i.test(email);
}

// Crée le profil (page Profil) s'il n'existe pas encore pour cet email
function ensureProfile(name, email, password, level) {
    let P = null;
    try { P = JSON.parse(localStorage.getItem("fl-profil")); } catch (e) {}
    if (P && P.email && P.email.toLowerCase() === email.toLowerCase()) return;
    localStorage.setItem("fl-profil", JSON.stringify({
        av: '🔬', xp: 0, since: Date.now(), name: name, email: email, phone: "", fac: level || "", pw: password, pubs: []
    }));
}


// Connexion -> accueil (la navbar affiche le profil)
loginForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const email = document.getElementById("loginEmail").value.trim();
    const password = document.getElementById("loginPassword").value;

    if (!validEmail(email)) {
        showMessage("Veuillez utiliser votre adresse email académique (@uca.ac.ma).", "error");
        return;
    }

    const savedUser = getUsers()[email.toLowerCase()] || null;

    if (savedUser && savedUser.password === password) {
        Base.login({ name: savedUser.name, email: savedUser.email });   // range l'ancien profil, charge celui-ci
        ensureProfile(savedUser.name, savedUser.email, savedUser.password, savedUser.level);
        window.location.href = nextPage || "acceuil.html";
    } else {
        showMessage("Compte introuvable ou informations incorrectes.", "error");
    }
});


// Création de compte -> connecté tout de suite -> page Profil
registerForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const username = document.getElementById("username").value.trim();
    const age = document.getElementById("age").value;
    const level = document.getElementById("level").value;
    const email = document.getElementById("registerEmail").value.trim();
    const password = document.getElementById("registerPassword").value;

    if (!username || !age || !level) {
        showMessage("Veuillez remplir tous les champs.", "error");
        return;
    }
    if (!validEmail(email)) {
        showMessage("Veuillez saisir une adresse email universitaire valide (@uca.ac.ma).", "error");
        return;
    }
    if (password.length < 8) {
        showMessage("Le mot de passe doit contenir au moins 8 caractères.", "error");
        return;
    }

    const users = getUsers();
    if (users[email.toLowerCase()]) {
        showMessage("Un compte existe déjà avec cet email. Connectez-vous.", "error");
        return;
    }
    users[email.toLowerCase()] = { name: username, email: email, password: password, age: age, level: level };
    saveUsers(users);

    Base.login({ name: username, email: email });
    ensureProfile(username, email, password, level);
    window.location.href = nextPage || "Profil.html";
});


// Afficher / masquer le mot de passe
document.querySelectorAll(".toggle-password").forEach(function (button) {
    button.addEventListener("click", function () {
        const input = document.getElementById(this.dataset.target);
        if (input.type === "password") {
            input.type = "text";
            this.textContent = "Masquer";
        } else {
            input.type = "password";
            this.textContent = "Afficher";
        }
    });
});


// Connexion sociale (visuel seulement)
document.querySelectorAll(".social-btn").forEach(function (button) {
    button.addEventListener("click", function () {
        showMessage("Cette fonctionnalité sera disponible très prochainement !", "success");
    });
});


// Déjà connecté ? inutile de revoir le formulaire : on va sur son profil
if (Base.user()) {
    window.location.replace(nextPage || "Profil.html");
}

// Lien « Créer un compte » de la navbar : Connexion.html#register
if (window.location.hash === "#register") {
    showRegister();
}

// Arrivé ici depuis une page réservée : on explique pourquoi
if (nextPage && !Base.user()) {
    const sub = document.querySelector(".auth-header p");
    if (sub) sub.textContent = "Connectez-vous pour consulter les objets ou faire une déclaration";
}