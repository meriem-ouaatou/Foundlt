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

// Validation de l'email académique
function validEmail(email) {
    return /^[a-zA-Z0-9._%+-]+@uca\.ma$/i.test(email);
}

// Création de compte - démonstration
registerForm.addEventListener("submit", function(e) {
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

    localStorage.setItem("foundletsUser", JSON.stringify({
        name: name,
        email: email,
        password: password
    }));

    alert("Compte créé avec succès !");
    registerForm.reset();
    showLogin();
});

// Connexion - démonstration
loginForm.addEventListener("submit", function(e) {
    e.preventDefault();

    const email = document.getElementById("loginEmail").value.trim();
    const password = document.getElementById("loginPassword").value;

    if (!validEmail(email)) {
        alert("Email académique invalide.");
        return;
    }

    const savedUser = JSON.parse(localStorage.getItem("foundletsUser") || "null");

    if (savedUser && savedUser.email === email &&
        savedUser.password === password) {

        alert("Bienvenue " + savedUser.name + " !");
        window.location.href = "home.html";

    } else {
        alert("Compte introuvable ou informations incorrectes.");
    }
});

// Google - bouton visuel seulement
document.getElementById("googleButton").addEventListener("click", function() {
    alert("La connexion Google sera bientôt disponible !");
});
