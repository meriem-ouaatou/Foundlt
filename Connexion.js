/* Connexion.js — inscription / connexion (démo, données dans localStorage)
   Après inscription OU connexion, la session est partagée avec toutes les pages (base.js) :
   la navbar affiche alors le profil de l'utilisateur au lieu de "Se connecter / Créer un compte". */

// Page demandée avant la connexion (ex. ?next=declarer.html) — nom de fichier .html uniquement
const nextParam = new URLSearchParams(window.location.search).get("next");
const nextPage = nextParam && /^[\w-]+\.html$/i.test(nextParam) ? nextParam : null;

const loginForm = document.getElementById("loginForm");
const registerForm = document.getElementById("registerForm");

function showRegister() {
    loginForm.classList.add("hidden");
    registerForm.classList.remove("hidden");

    document.getElementById("loginText").classList.add("hidden");
    document.getElementById("registerText").classList.remove("hidden");

    document.getElementById("formTitle").textContent = "Créer un compte";
    document.getElementById("formSubtitle").textContent =
        "Rejoignez la communauté Foundlets";
}

function showLogin() {
    registerForm.classList.add("hidden");
    loginForm.classList.remove("hidden");

    document.getElementById("registerText").classList.add("hidden");
    document.getElementById("loginText").classList.remove("hidden");

    document.getElementById("formTitle").textContent = "Bienvenue !";
    document.getElementById("formSubtitle").textContent =
        "Connectez-vous à votre espace universitaire";
}

function togglePassword(id) {
    const input = document.getElementById(id);
    input.type = input.type === "password" ? "text" : "password";
}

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

// Validation de l'email académique
function validEmail(email) {
    return /^[a-zA-Z0-9._%+-]+@uca\.ma$/i.test(email);
}

// Crée le profil de l'utilisateur (page Profil) s'il n'existe pas encore pour cet email
function ensureProfile(name, email, password) {
    let P = null;
    try { P = JSON.parse(localStorage.getItem("fl-profil")); } catch (e) {}
    if (P && P.email && P.email.toLowerCase() === email.toLowerCase()) return;
    localStorage.setItem("fl-profil", JSON.stringify({
        av: '🔬', xp: 0, since: Date.now(), name: name, email: email, phone: "", fac: "", pw: password, pubs: []
    }));
}

// Création de compte -> connecté tout de suite -> page Profil
registerForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const name = document.getElementById("fullName").value.trim();
    const email = document.getElementById("registerEmail").value.trim();
    const password = document.getElementById("registerPassword").value;
    const confirm = document.getElementById("confirmPassword").value;

    if (!validEmail(email)) {
        alert("Veuillez utiliser votre email académique @uca.ma");
        return;
    }

    if (password !== confirm) {
        alert("Les mots de passe ne correspondent pas.");
        return;
    }

    const users = getUsers();
    if (users[email.toLowerCase()]) {
        alert("Un compte existe déjà avec cet email. Connectez-vous.");
        return;
    }
    users[email.toLowerCase()] = { name: name, email: email, password: password };
    saveUsers(users);

    Base.login({ name: name, email: email });      // range le profil de l'ancien utilisateur, charge celui-ci
    ensureProfile(name, email, password);      // la navbar affiche maintenant son profil
    window.location.href = nextPage || "Profil.html";
});

// Connexion -> accueil (la navbar affiche le profil)
loginForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const email = document.getElementById("loginEmail").value.trim();
    const password = document.getElementById("loginPassword").value;

    if (!validEmail(email)) {
        alert("Email académique invalide.");
        return;
    }

    const savedUser = getUsers()[email.toLowerCase()] || null;

    if (savedUser && savedUser.password === password) {

        Base.login({ name: savedUser.name, email: savedUser.email });
        ensureProfile(savedUser.name, savedUser.email, savedUser.password);
        window.location.href = nextPage || "acceuil.html";

    } else {
        alert("Compte introuvable ou informations incorrectes.");
    }
});

// Google - bouton visuel seulement
document.getElementById("googleButton").addEventListener("click", function () {
    alert("La connexion Google sera bientôt disponible !");
});

// Déjà connecté ? inutile de revoir le formulaire : on va sur son profil
if (Base.user()) {
    window.location.replace(nextPage || "Profil.html");
}
// Lien "Créer un compte" de la navbar : connexion.html#register
if (window.location.hash === "#register") {
    showRegister();
}

// Arrivé ici depuis une page réservée : on explique pourquoi
if (nextPage && !Base.user()) {
    document.getElementById("formSubtitle").textContent =
        "Connectez-vous pour consulter les objets ou faire une déclaration";
}