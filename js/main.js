// Fonctions communes à toutes les pages
var racine = document.documentElement;

// 1. Mode clair / sombre
var boutonTheme = document.getElementById("theme");

function afficherNomTheme() {
    var sombre = racine.getAttribute("data-theme") == "sombre";
    boutonTheme.textContent = sombre ? "☀ Clair" : "☾ Sombre";
}

boutonTheme.addEventListener("click", function () {
    var nouveau = racine.getAttribute("data-theme") == "sombre" ? "clair" : "sombre";
    racine.setAttribute("data-theme", nouveau);
    try {
        localStorage.setItem("theme", nouveau);
    } catch (e) { }
    afficherNomTheme();
});
afficherNomTheme();

// 2. Menu pour téléphone
var boutonMenu = document.getElementById("menu");
var nav = document.querySelector("header nav");

boutonMenu.addEventListener("click", function () {
    var ouvert = nav.classList.toggle("ouvert");
    boutonMenu.setAttribute("aria-expanded", ouvert);
});

// 3. Bouton « retour en haut »
var haut = document.getElementById("haut");
window.addEventListener("scroll", function () {
    haut.hidden = window.scrollY < 300;
});
haut.addEventListener("click", function () {
    window.scrollTo({ top: 0 });
});

// 4. Apparition des blocs au défilement
if ("IntersectionObserver" in window) {
    var observateur = new IntersectionObserver(function (entrees) {
        entrees.forEach(function (entree) {
            if (entree.isIntersecting) {
                entree.target.classList.add("visible");
                observateur.unobserve(entree.target);
            }
        });
    });
    document.querySelectorAll("main article, main .carte").forEach(function (bloc) {
        bloc.classList.add("cache");
        observateur.observe(bloc);
    });
}

// 5. Agrandir les photos
var photos = document.querySelectorAll("figure img");
if (photos.length > 0) {
    var fenetre = document.createElement("dialog");
    var grande = document.createElement("img");
    fenetre.appendChild(grande);
    document.body.appendChild(fenetre);
    fenetre.addEventListener("click", function () {
        fenetre.close();
    });

    function agrandir(photo) {
        grande.src = photo.src;
        grande.alt = photo.alt;
        fenetre.showModal();
    }
    photos.forEach(function (photo) {
        photo.tabIndex = 0;
        photo.addEventListener("click", function () { agrandir(photo); });
        photo.addEventListener("keydown", function (e) {
            if (e.key == "Enter") { agrandir(photo); }
        });
    });
}

// 6. Recherche d'une matière (page Matières et projets)
var recherche = document.getElementById("recherche");
if (recherche) {
    // ignore les majuscules et les accents
    function simplifier(texte) {
        return texte.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
    }
    recherche.addEventListener("input", function () {
        var mot = simplifier(recherche.value);
        var trouve = 0;
        document.querySelectorAll("tbody tr").forEach(function (ligne) {
            ligne.hidden = !simplifier(ligne.textContent).includes(mot);
            if (!ligne.hidden) { trouve++; }
        });
        document.getElementById("aucun").hidden = trouve > 0;
    });
}

// 7. Liens « page précédente / page suivante » (suit l'ordre du menu)
var liens = Array.from(document.querySelectorAll("header nav a"));
var position = liens.findIndex(function (lien) { return lien.hasAttribute("aria-current"); });
var suite = document.createElement("div");
suite.className = "suite";

function ajouterLien(lien, debut, fin, classe) {
    if (!lien) { return; }
    var a = document.createElement("a");
    a.href = lien.getAttribute("href");
    a.textContent = debut + lien.textContent + fin;
    a.className = classe;
    suite.appendChild(a);
}
ajouterLien(liens[position - 1], "← ", "", "avant");
ajouterLien(liens[position + 1], "", " →", "apres");
document.querySelector("main").appendChild(suite);

// 8. Mots qui changent sur la page d'accueil
var mot = document.getElementById("mot");
if (mot && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    var mots = ["la data", "le business", "la gestion de projets"];
    var numero = 0;
    setInterval(function () {
        numero = (numero + 1) % mots.length;
        mot.textContent = mots[numero];
    }, 2200);
}
