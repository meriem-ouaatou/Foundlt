
// Animation des cartes de l'équipe

const teamCards = document.querySelectorAll(".team-card");

teamCards.forEach(card => {

    card.addEventListener("click", function(e) {

        // Ne pas déclencher l'animation
        // lorsqu'on clique sur un lien
        if (e.target.closest("a")) {
            return;
        }

        teamCards.forEach(otherCard => {

            if (otherCard !== card) {
                otherCard.classList.remove("selected");
            }

        });

        card.classList.toggle("selected");

    });

});