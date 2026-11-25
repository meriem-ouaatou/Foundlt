/* Connexion.js — inscription / connexion (démo, données dans localStorage)
   Interface : onglets, âge, niveau d'études (version d'Assia).
   Session et profil : partagés avec toutes les pages via base.js (Base.login). */

// 1. ELEMENTS HTML
const welcomeSection = document.getElementById("welcomeSection");
const loginSection = document.getElementById("loginSection");
const registerSection = document.getElementById("registerSection");
const messageBox = document.getElementById("messageBox");


// =====================================
// 2. NAVIGATION BETWEEN SECTIONS
// =====================================

function showSection(section) {

    if (welcomeSection) welcomeSection.hidden = true;
    if (loginSection) loginSection.hidden = true;
    if (registerSection) registerSection.hidden = true;

    if (messageBox) messageBox.hidden = true;

    if (section === "welcome" && welcomeSection) {
        welcomeSection.hidden = false;
    }

    else if (section === "login" && loginSection) {
        loginSection.hidden = false;
    }

    else if (section === "register" && registerSection) {
        registerSection.hidden = false;
    }
}


// =====================================
// 3. DISPLAY MESSAGES
// =====================================

function showMessage(message, type = "success") {

    if (!messageBox) {
        alert(message);
        return;
    }

    messageBox.textContent = message;
    messageBox.hidden = false;

    messageBox.style.padding = "12px";
    messageBox.style.margin = "15px 0";
    messageBox.style.borderRadius = "8px";
    messageBox.style.textAlign = "center";

    if (type === "success") {

        messageBox.style.backgroundColor = "#d4edda";
        messageBox.style.color = "#155724";
        messageBox.style.border = "1px solid #c3e6cb";

    } else {

        messageBox.style.backgroundColor = "#f8d7da";
        messageBox.style.color = "#721c24";
        messageBox.style.border = "1px solid #f5c6cb";
    }
}


// =====================================
// 4. EMAIL VALIDATION
// =====================================

function validEmail(email) {

    const emailPattern = /^[a-zA-Z0-9._%+-]+@uca\.ac\.ma$/i;

    return emailPattern.test(email);
}


// =====================================
// 5. PASSWORD VISIBILITY
// =====================================

document.querySelectorAll(".toggle-password").forEach(button => {

    button.addEventListener("click", function () {

        const targetId = this.dataset.target;
        const passwordInput = document.getElementById(targetId);

        if (!passwordInput) return;

        if (passwordInput.type === "password") {

            passwordInput.type = "text";

            this.classList.remove("fa-eye");
            this.classList.add("fa-eye-slash");

        } else {

            passwordInput.type = "password";

            this.classList.remove("fa-eye-slash");
            this.classList.add("fa-eye");
        }
    });
});


// =====================================
// 6. REGISTER ACCOUNT
// =====================================

const registerForm = document.getElementById("registerForm");

if (registerForm) {

    registerForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const fullName = document.getElementById("fullName").value.trim();
        const age = document.getElementById("age").value;
        const studyLevel = document.getElementById("studyLevel").value;

        const email = document.getElementById("registerEmail").value.trim().toLowerCase();

        const password = document.getElementById("registerPassword").value;
        const confirmPassword = document.getElementById("confirmPassword").value;


        // Vérification des champs

        if (!fullName || !age || !studyLevel || !email || !password || !confirmPassword) {

            showMessage("Veuillez remplir tous les champs.", "error");
            return;
        }


        // Vérification de l'adresse universitaire

        if (!validEmail(email)) {

            showMessage(
                "Veuillez utiliser votre adresse e-mail universitaire (@uca.ac.ma).",
                "error"
            );

            return;
        }


        // Vérification de l'âge

        if (Number(age) <= 0 || !Number.isFinite(Number(age))) {

            showMessage("Veuillez saisir un âge valide.", "error");
            return;
        }


        // Vérification du mot de passe

        if (password.length < 6) {

            showMessage(
                "Le mot de passe doit contenir au moins 6 caractères.",
                "error"
            );

            return;
        }


        // Confirmation du mot de passe

        if (password !== confirmPassword) {

            showMessage(
                "Les deux mots de passe ne correspondent pas.",
                "error"
            );

            return;
        }


        // Récupération des utilisateurs

        let users = [];

        try {

            users = JSON.parse(localStorage.getItem("foundletsUsers")) || [];

            if (!Array.isArray(users)) {
                users = [];
            }

        } catch (error) {

            showMessage("Une erreur est survenue. Veuillez réessayer.", "error");
            return;
        }


        // Vérification si le compte existe déjà

        const existingUser = users.find(function (user) {

            return user.email.toLowerCase() === email;

        });

        if (existingUser) {

            showMessage(
                "Cette adresse e-mail possède déjà un compte.",
                "error"
            );

            return;
        }


        // Création du compte

        const newUser = {
            fullName: fullName,
            age: age,
            studyLevel: studyLevel,
            email: email,
            password: password
        };


        // Enregistrement du compte

        try {

            users.push(newUser);

            localStorage.setItem("foundletsUsers", JSON.stringify(users));

        } catch (error) {

            showMessage(
                "Impossible de créer le compte. Veuillez réessayer.",
                "error"
            );

            return;
        }


        // Message de succès

        showMessage(
            "تم إنشاء حسابك بنجاح! يمكنك الآن تسجيل الدخول.",
            "success"
        );


        // Vider le formulaire

        registerForm.reset();


        // Passage à la connexion après 2,5 secondes

        setTimeout(function () {

            showSection("login");

            const loginEmail = document.getElementById("loginEmail");

            if (loginEmail) {
                loginEmail.value = email;
            }

            showMessage(
                "Votre compte a été créé avec succès. Connectez-vous maintenant.",
                "success"
            );

        }, 2500);

    });
}


// =====================================
// 7. LOGIN
// =====================================

const loginForm = document.getElementById("loginForm");

if (loginForm) {

    loginForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const email = document.getElementById("loginEmail").value.trim().toLowerCase();

        const password = document.getElementById("loginPassword").value;


        // Vérification des champs

        if (!email || !password) {

            showMessage(
                "Veuillez saisir votre adresse e-mail et votre mot de passe.",
                "error"
            );

            return;
        }


        // Vérification de l'adresse universitaire

        if (!validEmail(email)) {

            showMessage(
                "Veuillez utiliser votre adresse e-mail universitaire (@uca.ac.ma).",
                "error"
            );

            return;
        }


        // Récupération des utilisateurs

        let users = [];

        try {

            users = JSON.parse(localStorage.getItem("foundletsUsers")) || [];

            if (!Array.isArray(users)) {
                users = [];
            }

        } catch (error) {

            showMessage("Une erreur est survenue. Veuillez réessayer.", "error");
            return;
        }


        // Recherche du compte

        const user = users.find(function (u) {

            return u.email.toLowerCase() === email &&
                   u.password === password;

        });


        // Vérification du compte

        if (!user) {

            showMessage(
                "Adresse e-mail ou mot de passe incorrect.",
                "error"
            );

            return;
        }


        // Vérification de Base.js

        if (!window.Base || typeof window.Base.login !== "function") {

            showMessage(
                "Erreur : le système de connexion est indisponible. Vérifiez le chargement de base.js.",
                "error"
            );

            return;
        }


        // Enregistrement du profil

        // On garde le profil existant (XP, publications, avatar...) s'il appartient au même compte
        let existing = {};

        try {
            existing = JSON.parse(localStorage.getItem("fl-profil")) || {};
        } catch (error) {
            existing = {};
        }

        const sameAccount = existing.email &&
            existing.email.toLowerCase() === user.email.toLowerCase();

        const base = sameAccount ? existing : {};

        const profile = Object.assign({
            av: "🔬",
            xp: 0,
            phone: "",
            pubs: [],
            since: Date.now()
        }, base, {
            name: base.name || user.fullName,
            fullName: user.fullName,
            age: user.age,
            studyLevel: user.studyLevel,
            fac: base.fac || user.studyLevel,
            email: user.email,
            pw: user.password
        });

        try {

            localStorage.setItem("fl-profil", JSON.stringify(profile));

        } catch (error) {

            showMessage(
                "Impossible d'enregistrer votre profil.",
                "error"
            );

            return;
        }


        // Création de la session avec Base.js

        try {

            window.Base.login({
                name: user.fullName,
                email: user.email
            });

        } catch (error) {

            showMessage(
                "Une erreur est survenue pendant la connexion.",
                "error"
            );

            return;
        }


        // Message de succès

        showMessage(
            "تم تسجيل الدخول بنجاح! مرحباً بك في Foundlets.",
            "success"
        );


        // Redirection vers la page demandée

        setTimeout(function () {

            const params = new URLSearchParams(window.location.search);
            const next = params.get("next");

            const allowedPages = [
                "declarer.html",
                "objetperdues.html",
                "objettrouves.html"
            ];

            if (allowedPages.includes(next)) {

                window.location.replace(next);

            } else {

                window.location.replace("acceuil.html");
            }

        }, 1500);

    });
}


// =====================================
// 8. FORGOT PASSWORD
// =====================================

const forgotPassword = document.getElementById("forgotPassword");

if (forgotPassword) {

    forgotPassword.addEventListener("click", function (event) {

        event.preventDefault();

        showMessage(
            "Pour récupérer votre mot de passe, veuillez contacter l'administration.",
            "error"
        );

    });
}


// =====================================
// 9. GOOGLE LOGIN
// =====================================

const googleLogin = document.getElementById("googleLogin");

if (googleLogin) {

    googleLogin.addEventListener("click", function (event) {

        event.preventDefault();

        showMessage(
            "La connexion avec Google sera disponible prochainement. Merci pour votre patience !",
            "success"
        );

    });
}


// =====================================
// 10. NAVIGATION BUTTONS
// =====================================

// Welcome -> Login

const goToLogin = document.getElementById("goToLogin");

if (goToLogin) {

    goToLogin.addEventListener("click", function () {
        showSection("login");
    });
}


// Welcome -> Register

const goToRegister = document.getElementById("goToRegister");

if (goToRegister) {

    goToRegister.addEventListener("click", function () {
        showSection("register");
    });
}


// Login -> Register

const showRegister = document.getElementById("showRegister");

if (showRegister) {

    showRegister.addEventListener("click", function (event) {

        event.preventDefault();
        showSection("register");

    });
}


// Register -> Login

const showLogin = document.getElementById("showLogin");

if (showLogin) {

    showLogin.addEventListener("click", function (event) {

        event.preventDefault();
        showSection("login");

    });
}


// Login -> Welcome

const backToWelcome = document.getElementById("backToWelcome");

if (backToWelcome) {

    backToWelcome.addEventListener("click", function () {
        showSection("welcome");
    });
}


// Register -> Welcome

const backToWelcomeRegister = document.getElementById("backToWelcomeRegister");

if (backToWelcomeRegister) {

    backToWelcomeRegister.addEventListener("click", function () {
        showSection("welcome");
    });
}

// =====================================
// 11. OUVERTURE DIRECTE VIA LE LIEN (#register / #login)
// =====================================

function openFromHash() {

    const hash = window.location.hash.replace("#", "").toLowerCase();

    if (hash === "register") {
        showSection("register");
    }

    else if (hash === "login") {
        showSection("login");
    }
}

openFromHash();

window.addEventListener("hashchange", openFromHash);