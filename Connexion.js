/* Connexion.js — inscription / connexion (démo, données dans localStorage)
   Interface : onglets, âge, niveau d'études (version d'Assia).
   Session et profil : partagés avec toutes les pages via base.js (Base.login). */

```javascript
// =====================================
// 1. PAGE DEMANDÉE AVANT LA CONNEXION
// =====================================

const params = new URLSearchParams(window.location.search);
const requestedPage = params.get("next");

const allowedPages = [
    "acceuil.html",
    "objetperdues.html",
    "objettrouves.html",
    "declarer.html",
    "profil.html",
    "Profil.html"
];

const nextPage = allowedPages.find(
    page => page.toLowerCase() === (requestedPage || "").toLowerCase()
) || null;


// =====================================
// 2. ÉLÉMENTS HTML
// =====================================

const loginForm = document.getElementById("loginForm");
const registerForm = document.getElementById("registerForm");

const loginTab = document.getElementById("loginTab");
const registerTab = document.getElementById("registerTab");

const messageBox = document.getElementById("messageBox");


// =====================================
// 3. MESSAGES
// =====================================

function showMessage(message, type) {
    if (!messageBox) return;

    messageBox.textContent = message;
    messageBox.className = "message-box show " + type;
}

function hideMessage() {
    if (!messageBox) return;

    messageBox.className = "message-box";
}


// =====================================
// 4. CHANGER DE FORMULAIRE
// =====================================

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

if (loginTab) {
    loginTab.addEventListener("click", showLogin);
}

if (registerTab) {
    registerTab.addEventListener("click", showRegister);
}

const goRegister = document.getElementById("goRegister");
const goLogin = document.getElementById("goLogin");

if (goRegister) {
    goRegister.addEventListener("click", function(e) {
        e.preventDefault();
        showRegister();
    });
}

if (goLogin) {
    goLogin.addEventListener("click", function(e) {
        e.preventDefault();
        showLogin();
    });
}


// =====================================
// 5. GESTION DES UTILISATEURS
// =====================================

function getUsers() {
    let users = {};

    try {
        users = JSON.parse(
            localStorage.getItem("foundletsUsers") || "{}"
        ) || {};
    } catch (e) {
        users = {};
    }

    // Récupération de l'ancien format
    try {
        const oldUser = JSON.parse(
            localStorage.getItem("foundletsUser") || "null"
        );

        if (oldUser && oldUser.email) {
            const key = oldUser.email.toLowerCase();

            if (!users[key]) {
                users[key] = oldUser;
            }

            localStorage.setItem(
                "foundletsUsers",
                JSON.stringify(users)
            );

            localStorage.removeItem("foundletsUser");
        }
    } catch (e) {}

    return users;
}

function saveUsers(users) {
    localStorage.setItem(
        "foundletsUsers",
        JSON.stringify(users)
    );
}


// =====================================
// 6. VALIDATION DE L'EMAIL
// =====================================

function validEmail(email) {
    const regex = /^[a-zA-Z0-9._%+-]+@uca\.ac\.ma$/i;
    return regex.test(email);
}


// =====================================
// 7. CRÉATION DU PROFIL
// =====================================

function ensureProfile(name, email, level) {
    let profile = null;

    try {
        profile = JSON.parse(
            localStorage.getItem("fl-profil")
        );
    } catch (e) {}

    if (
        profile &&
        profile.email &&
        profile.email.toLowerCase() === email.toLowerCase()
    ) {
        return;
    }

    localStorage.setItem(
        "fl-profil",
        JSON.stringify({
            av: "🔬",
            xp: 0,
            since: Date.now(),
            name: name,
            email: email,
            phone: "",
            fac: level || "",
            pubs: []
        })
    );
}


// =====================================
// 8. CONNEXION
// =====================================

if (loginForm) {

    loginForm.addEventListener("submit", function(e) {

        e.preventDefault();

        const email = document.getElementById("loginEmail").value.trim();
        const password = document.getElementById("loginPassword").value;

        if (!validEmail(email)) {
            showMessage(
                "Veuillez utiliser votre adresse email académique (@uca.ac.ma).",
                "error"
            );
            return;
        }

        if (password.length < 8) {
            showMessage(
                "Le mot de passe doit contenir au moins 8 caractères.",
                "error"
            );
            return;
        }

        const users = getUsers();
        const savedUser = users[email.toLowerCase()];

        if (!savedUser || savedUser.password !== password) {
            showMessage(
                "Compte introuvable ou informations incorrectes.",
                "error"
            );
            return;
        }

        if (!window.Base || typeof Base.login !== "function") {
            showMessage(
                "Erreur : le système de connexion est indisponible.",
                "error"
            );
            return;
        }

        Base.login({
            name: savedUser.name,
            email: savedUser.email
        });

        ensureProfile(
            savedUser.name,
            savedUser.email,
            savedUser.level
        );

        showMessage(
            "Connexion réussie ! Bienvenue sur FoundIt.",
            "success"
        );

        setTimeout(function() {
            window.location.href = nextPage || "acceuil.html";
        }, 1200);

    });
}


// =====================================
// 9. INSCRIPTION
// =====================================

if (registerForm) {

    registerForm.addEventListener("submit", function(e) {

        e.preventDefault();

        const username = document.getElementById("username").value.trim();
        const age = document.getElementById("age").value;
        const level = document.getElementById("level").value;
        const email = document.getElementById("registerEmail").value.trim();
        const password = document.getElementById("registerPassword").value;

        // Vérification des champs
        if (!username || !age || !level || !email || !password) {
            showMessage(
                "Veuillez remplir tous les champs.",
                "error"
            );
            return;
        }

        // Vérification de l'email
        if (!validEmail(email)) {
            showMessage(
                "Veuillez saisir une adresse universitaire valide (@uca.ac.ma).",
                "error"
            );
            return;
        }

        // Vérification du mot de passe
        if (password.length < 8) {
            showMessage(
                "Le mot de passe doit contenir au moins 8 caractères.",
                "error"
            );
            return;
        }

        // Vérification de l'âge
        if (Number(age) <= 0) {
            showMessage(
                "Veuillez saisir un âge valide.",
                "error"
            );
            return;
        }

        // Vérification de l'existence du compte
        const users = getUsers();

        if (users[email.toLowerCase()]) {
            showMessage(
                "Un compte existe déjà avec cet email. Connectez-vous.",
                "error"
            );
            return;
        }

        // Enregistrement du compte
        users[email.toLowerCase()] = {
            name: username,
            email: email,
            password: password,
            age: age,
            level: level
        };

        saveUsers(users);

        // Vérification du système Base
        if (!window.Base || typeof Base.login !== "function") {
            showMessage(
                "Erreur : le système de connexion est indisponible.",
                "error"
            );
            return;
        }

        // Connexion automatique
        Base.login({
            name: username,
            email: email
        });

        // Création du profil
        ensureProfile(username, email, level);

        showMessage(
            "Votre compte a été créé avec succès !",
            "success"
        );

        setTimeout(function() {
            window.location.href = "profil.html";
        }, 1200);

    });
}


// =====================================
// 10. AFFICHER / MASQUER LE MOT DE PASSE
// =====================================

document.querySelectorAll(".toggle-password").forEach(function(button) {

    button.addEventListener("click", function() {

        const input = document.getElementById(this.dataset.target);

        if (!input) return;

        if (input.type === "password") {
            input.type = "text";
            this.textContent = "Masquer";
        } else {
            input.type = "password";
            this.textContent = "Afficher";
        }

    });

});


// =====================================
// 11. CONNEXION SOCIALE
// =====================================

document.querySelectorAll(".social-btn").forEach(function(button) {

    button.addEventListener("click", function() {

        showMessage(
            "Cette fonctionnalité sera disponible très prochainement !",
            "success"
        );

    });

});


// =====================================
// 12. UTILISATEUR DÉJÀ CONNECTÉ
// =====================================

if (window.Base && typeof Base.user === "function") {

    if (Base.user()) {
        window.location.replace(nextPage || "profil.html");
    }

}


// =====================================
// 13. OUVRIR DIRECTEMENT L'INSCRIPTION
// =====================================

if (window.location.hash === "#register") {
    showRegister();
}


// =====================================
// 14. MESSAGE POUR LES PAGES PROTÉGÉES
// =====================================

if (nextPage && (!window.Base || !Base.user())) {

    const subtitle = document.querySelector(".auth-header p");

    if (subtitle) {
        subtitle.textContent =
            "Connectez-vous pour consulter les objets ou faire une déclaration.";
    }

}
```