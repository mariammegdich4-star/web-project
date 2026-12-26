// Chargé dans <head> : applique le thème avant l'affichage de la page
document.documentElement.classList.add("js");

var theme = null;
try {
    theme = localStorage.getItem("theme");
} catch (e) { }
if (!theme) {
    theme = window.matchMedia("(prefers-color-scheme: dark)").matches ? "sombre" : "clair";
}
document.documentElement.setAttribute("data-theme", theme);
