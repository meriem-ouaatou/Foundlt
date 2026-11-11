// 1. University Email Validation

function isUniversityEmail(email) {
    return /^[A-Z0-9._%+-]+@uca\.ac\.ma$/i.test(email);
}


// 2. Login and Signup Forms

const loginForm = document.getElementById("loginForm");
const signupForm = document.getElementById("signupForm");

const loginTab = document.getElementById("loginTab");
const signupTab = document.getElementById("signupTab");


// 3. Switch Between Forms

function showLogin() {
    loginForm.style.display = "block";
    signupForm.style.display = "none";

    loginTab.classList.add("active");
    signupTab.classList.remove("active");
}

function showSignup() {
    loginForm.style.display = "none";
    signupForm.style.display = "block";

    signupTab.classList.add("active");
    loginTab.classList.remove("active");
}

loginTab.addEventListener("click", showLogin);
signupTab.addEventListener("click", showSignup);

document.getElementById("goSignup").addEventListener("click", function(e) {
    e.preventDefault();
    showSignup();
});

document.getElementById("goLogin").addEventListener("click", function(e) {
    e.preventDefault();
    showLogin();
});


// 4. Login

loginForm.addEventListener("submit", function(e) {
    e.preventDefault();

    const email = document.getElementById("loginEmail").value.trim();
    const password = document.getElementById("loginPassword").value;

    if (!isUniversityEmail(email)) {
        alert("Veuillez utiliser votre adresse universitaire (@uca.ac.ma).");
        return;
    }

    if (password.trim() === "") {
        alert("Veuillez saisir votre mot de passe.");
        return;
    }

    sessionStorage.setItem("userEmail", email);

    window.location.href = "home.html";
});


// 5. Signup

signupForm.addEventListener("submit", function(e) {
    e.preventDefault();

    const firstName = document.getElementById("firstName").value.trim();
    const lastName = document.getElementById("lastName").value.trim();
    const email = document.getElementById("signupEmail").value.trim();
    const password = document.getElementById("signupPassword").value;
    const confirmPassword = document.getElementById("confirmPassword").value;

    if (!isUniversityEmail(email)) {
        alert("Veuillez utiliser votre adresse universitaire (@uca.ac.ma).");
        return;
    }

    if (password.length < 6) {
        alert("Le mot de passe doit contenir au moins 6 caractères.");
        return;
    }

    if (password !== confirmPassword) {
        alert("Les mots de passe ne correspondent pas !");
        return;
    }

    if (!firstName || !lastName) {
        alert("Veuillez remplir tous les champs.");
        return;
    }

    sessionStorage.setItem("userEmail", email);
    sessionStorage.setItem("userName", firstName + " " + lastName);

    alert("Inscription réussie ! Vous pouvez maintenant vous connecter.");

    document.getElementById("loginEmail").value = email;

    showLogin();
});


// 6. Forgot Password (Demo)

document.querySelector(".forgot").addEventListener("click", function(e) {
    e.preventDefault();

    const email = document.getElementById("loginEmail").value.trim();

    if (!isUniversityEmail(email)) {
        alert("Veuillez saisir une adresse universitaire valide.");
        return;
    }

    alert("Fonctionnalité de démonstration.");
});


// 7. Google Login (Demo)

document.querySelectorAll(".google-btn").forEach(button => {
    button.addEventListener("click", function() {
        alert("Connexion Google - Mode démonstration.");
    });
});