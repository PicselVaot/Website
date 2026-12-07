// Chargé de façon bloquante dans le <head> : applique le thème avant
// le premier affichage (pas de flash blanc en mode sombre).
//
// Ordre : cookie « theme » (partagé par tous les *.picselvaot.fr)
//       → ancien choix en localStorage → préférence du système.
(function () {
  var match = document.cookie.match(/(?:^|;\s*)theme=(light|dark)/);
  var theme = match ? match[1] : null;

  if (!theme) {
    try {
      theme = localStorage.getItem("theme");
    } catch (e) {}
  }

  if (theme !== "light" && theme !== "dark") {
    theme =
      window.matchMedia &&
      window.matchMedia("(prefers-color-scheme: dark)").matches
        ? "dark"
        : "light";
  }

  document.documentElement.setAttribute("data-theme", theme);
})();
