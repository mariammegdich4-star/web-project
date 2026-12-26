var formulaireContact = document.getElementById("contact");
var erreur = document.getElementById("erreur");

function envoyer(evenement) {
    evenement.preventDefault();
    var nom = document.getElementById("nom").value.trim();
    var sujet = document.getElementById("sujet").value.trim();
    var message = document.getElementById("message").value.trim();
    if (nom == "" || sujet == "" || message == "") {
        erreur.textContent = "Remplissez tous les champs.";
    } else {
        erreur.textContent = "";
        // ouvre Gmail avec le message déjà rempli
        open("https://mail.google.com/mail/?view=cm&fs=1&to=mariammegdich4@gmail.com" +
            "&su=" + encodeURIComponent(sujet) +
            "&body=" + encodeURIComponent(message + "\n\n" + nom), "_blank");
    }
}

formulaireContact.addEventListener("submit", envoyer);
