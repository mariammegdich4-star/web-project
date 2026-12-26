var bouton = document.getElementById("valider");
var formulaire = document.getElementById("quiz");
var resultat = document.getElementById("resultat");
var erreur = document.getElementById("erreur");
var progression = document.getElementById("progression");
var compteur = document.getElementById("compteur");
var questions = document.querySelectorAll("fieldset");

// met à jour la barre de progression
function avancer() {
    var total = formulaire.querySelectorAll("input:checked").length;
    progression.value = total;
    compteur.textContent = total + " / " + questions.length + " réponses";
}

// enlève les couleurs et la note
function nettoyer() {
    resultat.innerHTML = "";
    erreur.textContent = "";
    for (var i = 0; i < questions.length; i++) {
        questions[i].className = "";
    }
    formulaire.querySelectorAll(".bonne-reponse").forEach(function (label) {
        label.classList.remove("bonne-reponse");
    });
}

function corriger() {
    nettoyer();
    // on vérifie d'abord que tout est répondu
    for (var i = 0; i < questions.length; i++) {
        if (!questions[i].querySelector("input:checked")) {
            questions[i].className = "oubli";
            erreur.textContent = "Répondez à la question " + (i + 1) + ".";
            questions[i].scrollIntoView({ block: "center" });
            return;
        }
    }
    var note = 0;
    for (var k = 0; k < questions.length; k++) {
        var choix = questions[k].querySelectorAll("input");
        var bonne = Number(questions[k].getAttribute("data-correct"));
        if (choix[bonne].checked) {
            note++;
            questions[k].className = "juste";
        } else {
            questions[k].className = "faux";
        }
        choix[bonne].parentNode.classList.add("bonne-reponse");
    }
    var avis = "Continuez à réviser !";
    if (note >= 8) {
        avis = "Excellent !";
    } else if (note >= 5) {
        avis = "Pas mal !";
    }
    resultat.innerHTML = "<h2>Votre note : " + note + " / " + questions.length +
        "</h2><p>" + avis + " Les bonnes réponses sont en vert.</p>";
    resultat.scrollIntoView({ block: "center" });
}

bouton.addEventListener("click", corriger);
formulaire.addEventListener("change", avancer);
formulaire.addEventListener("reset", function () {
    nettoyer();
    // attendre que le formulaire soit vidé
    setTimeout(avancer, 0);
});
avancer();
