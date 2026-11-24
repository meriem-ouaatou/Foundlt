/* Connexion.js — inscription / connexion (démo, données dans localStorage)
   Interface : onglets, âge, niveau d'études (version d'Assia).
   Session et profil : partagés avec toutes les pages via base.js (Base.login). */


// =====================================
// 1. ELEMENTS HTML
// =====================================

const welcomeSection = document.getElementById("welcomeSection");
const loginSection = document.getElementById("loginSection");
const registerSection = document.getElementById("registerSection");

const messageBox = document.getElementById("messageBox");


// =====================================
// 2. NAVIGATION
// =====================================

function showSection(section) {

    welcomeSection.hidden = true;
    loginSection.hidden = true;
    registerSection.hidden = true;

    messageBox.hidden = true;

    section.hidden = false;

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}


// Welcome -> Login

document.getElementById("goToLogin").addEventListener("click", function () {
    showSection(loginSection);
});


// Welcome -> Register

document.getElementById("goToRegister").addEventListener("click", function () {
    showSection(registerSection);
});


// Login -> Register

document.getElementById("showRegister").addEventListener("click", function (event) {
    event.preventDefault();
    showSection(registerSection);
});


// Register -> Login

document.getElementById("showLogin").addEventListener("click", function (event) {
    event.preventDefault();
    showSection(loginSection);
});


// Return to Welcome

document.getElementById("backToWelcome").addEventListener("click", function () {
    showSection(welcomeSection);
});

document.getElementById("backToWelcomeRegister").addEventListener("click", function () {
    showSection(welcomeSection);
});


// =====================================
// 3. MESSAGE
// =====================================

function showMessage(message, type) {

    messageBox.textContent = message;
    messageBox.hidden = false;

    if (type === "success") {

        messageBox.style.backgroundColor = "#D4EDDA";
        messageBox.style.color = "#155724";

    } else {

        messageBox.style.backgroundColor = "#F8D7DA";
        messageBox.style.color = "#721C24";

    }
}


// =====================================
// 4. EMAIL VALIDATION
// =====================================

function isValidUniversityEmail(email) {

    const emailPattern = /^[a-zA-Z0-9._%+-]+@uca\.ac\.ma$/;

    return emailPattern.test(email);

}


// =====================================
// 5. SHOW / HIDE PASSWORD
// =====================================

document.querySelectorAll(".toggle-password").forEach(function (button) {

    button.addEventListener("click", function () {

        const input = document.getElementById(button.dataset.target);
        const icon = button.querySelector("i");

        if (input.type === "password") {

            input.type = "text";
            icon.classList.remove("fa-eye");
            icon.classList.add("fa-eye-slash");

        } else {

            input.type = "password";
            icon.classList.remove("fa-eye-slash");
            icon.classList.add("fa-eye");

        }

    });

});


// =====================================
// 6. REGISTER
// =====================================

const registerForm = document.getElementById("registerForm");

registerForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const fullName = document.getElementById("fullName").value.trim();

    const age = Number(document.getElementById("age").value);

    const studyLevel = document.getElementById("studyLevel").value;

    const email = document.getElementById("registerEmail").value.trim().toLowerCase();

    const password = document.getElementById("registerPassword").value;

    const confirmPassword = document.getElementById("confirmPassword").value;


    // Email validation

    if (!isValidUniversityEmail(email)) {

        showMessage("Veuillez utiliser votre email universitaire (@uca.ac.ma).", "error");
        return;

    }


    // Age validation

    if (!Number.isInteger(age) || age < 16) {

        showMessage("Veuillez saisir un âge valide.", "error");
        return;

    }


    // Password validation

    if (password.length < 6) {

        showMessage("Le mot de passe doit contenir au moins 6 caractères.", "error");
        return;

    }


    // Confirm password

    if (password !== confirmPassword) {

        showMessage("Les deux mots de passe ne correspondent pas.", "error");
        return;

    }


    // Get existing users

    let users = JSON.parse(localStorage.getItem("foundletsUsers")) || [];


    // Check existing email

    const existingUser = users.find(function (user) {
        return user.email === email;
    });

    if (existingUser) {

        showMessage("Cette adresse email est déjà utilisée.", "error");
        return;

    }


    // New user

    const newUser = {

        fullName: fullName,
        age: age,
        studyLevel: studyLevel,
        email: email,
        password: password

    };


    // Save user

    users.push(newUser);

    localStorage.setItem("foundletsUsers", JSON.stringify(users));


    showMessage("Votre compte a été créé avec succès !", "success");

    registerForm.reset();


    // Go to login

    setTimeout(function () {

        showSection(loginSection);

        document.getElementById("loginEmail").value = email;

        showMessage("Connectez-vous avec votre nouveau compte.", "success");

    }, 1300);

});


// =====================================
// 7. LOGIN
// =====================================

const loginForm = document.getElementById("loginForm");

loginForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const email = document.getElementById("loginEmail").value.trim().toLowerCase();

    const password = document.getElementById("loginPassword").value;


    // Email validation

    if (!isValidUniversityEmail(email)) {

        showMessage("Veuillez utiliser votre email universitaire.", "error");
        return;

    }


    // Get users

    const users = JSON.parse(localStorage.getItem("foundletsUsers")) || [];


    // Find user

    const user = users.find(function (u) {

        return u.email === email && u.password === password;

    });


    if (!user) {

        showMessage("Email ou mot de passe incorrect.", "error");
        return;

    }


    // Save connected profile

    const profile = {

        fullName: user.fullName,
        age: user.age,
        studyLevel: user.studyLevel,
        email: user.email

    };

    localStorage.setItem("fl-profil", JSON.stringify(profile));


    // Remember me

    if (document.getElementById("rememberMe").checked) {

        localStorage.setItem("fl-remember", "true");

    } else {

        localStorage.removeItem("fl-remember");

    }


    showMessage("Connexion réussie ! Bienvenue " + user.fullName, "success");


    // Redirect

    setTimeout(function () {

        window.location.href = "acceuil.html";

    }, 1300);

});


// =====================================
// 8. FORGOT PASSWORD
// =====================================

document.getElementById("forgotPassword").addEventListener("click", function (event) {

    event.preventDefault();

    alert("Veuillez contacter l'administration pour récupérer votre mot de passe.");

});


// =====================================
// 9. GOOGLE LOGIN
// =====================================

document.getElementById("googleLogin").addEventListener("click", function () {

    alert("La connexion Google sera intégrée ultérieurement.");

});