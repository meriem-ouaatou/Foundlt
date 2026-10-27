
// Récupérer le formulaire et ses éléments
const loginForm = document.getElementById("loginForm");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const message = document.getElementById("message");

// Vérifier le formulaire lors de l'envoi
loginForm.addEventListener("submit", function (event) {

    // Empêcher le rechargement de la page
    event.preventDefault();

    // Récupérer les valeurs saisies
    const email = emailInput.value.trim();
    const password = passwordInput.value;

    // Vérifier l'adresse universitaire
    const emailPattern = /^[A-Za-z0-9._%+-]+@uca\.ac\.ma$/;

    if (!emailPattern.test(email)) {
        message.textContent =
            "Veuillez utiliser votre email universitaire (@uca.ac.ma).";

        message.style.color = "#c0392b";
        return;
    }

    // Vérifier le mot de passe
    if (password.trim() === "") {
        message.textContent =
            "Veuillez saisir votre mot de passe.";

        message.style.color = "#c0392b";
        return;
    }

    // Afficher un message de confirmation
    message.textContent =
        "Le formulaire est valide !";

    message.style.color = "#285c4d";

});

