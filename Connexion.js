// Elements
const loginForm = document.getElementById("loginForm");
const registerForm = document.getElementById("registerForm");

const loginTab = document.getElementById("loginTab");
const registerTab = document.getElementById("registerTab");

const messageBox = document.getElementById("messageBox");


// Show message
function showMessage(message, type) {
    messageBox.textContent = message;
    messageBox.className = "message-box show " + type;
}


// Hide message
function hideMessage() {
    messageBox.className = "message-box";
}


// Switch forms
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


// Navigation buttons
loginTab.addEventListener("click", showLogin);

registerTab.addEventListener("click", showRegister);

document.getElementById("goRegister").addEventListener("click", function(e) {
    e.preventDefault();
    showRegister();
});

document.getElementById("goLogin").addEventListener("click", function(e) {
    e.preventDefault();
    showLogin();
});


// Academic email validation
function validEmail(email) {
    const regex = /^[a-zA-Z0-9._%+-]+@uca\.ac\.ma$/i;
    return regex.test(email);
}


// Login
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

    // Create the user session
    if (!window.Base || typeof Base.login !== "function") {
        showMessage(
            "Erreur : le système de connexion est indisponible.",
            "error"
        );
        return;
    }

    const username = email.split("@")[0];

    Base.login({
        name: username,
        email: email
    });

    showMessage(
        "Connexion réussie ! Bienvenue sur FoundIt.",
        "success"
    );

    // Return to the requested page
    const params = new URLSearchParams(window.location.search);
    const next = params.get("next");

    const allowedPages = [
        "acceuil.html",
        "objetperdues.html",
        "objettrouves.html",
        "declarer.html",
        "profil.html"
    ];

    const destination = allowedPages.includes(next)
        ? next
        : "acceuil.html";

    setTimeout(function() {
        window.location.href = destination;
    }, 1200);
});


// Registration
registerForm.addEventListener("submit", function(e) {
    e.preventDefault();

    const username = document.getElementById("username").value.trim();
    const age = document.getElementById("age").value;
    const level = document.getElementById("level").value;
    const email = document.getElementById("registerEmail").value.trim();
    const password = document.getElementById("registerPassword").value;

    if (!validEmail(email)) {
        showMessage(
            "Veuillez saisir une adresse email universitaire valide (@uca.ac.ma).",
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

    if (!username || !age || !level) {
        showMessage(
            "Veuillez remplir tous les champs.",
            "error"
        );
        return;
    }

    showMessage(
        "Votre formulaire est valide ! La création du compte sera disponible prochainement.",
        "success"
    );
});


// Show / Hide password
document.querySelectorAll(".toggle-password").forEach(button => {
    button.addEventListener("click", function() {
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


// Social login
document.querySelectorAll(".social-btn").forEach(button => {
    button.addEventListener("click", function() {
        showMessage(
            "Cette fonctionnalité sera disponible très prochainement !",
            "success"
        );
    });
});