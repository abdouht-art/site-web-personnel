/* =====================================================================
   script.js : code JavaScript commun à TOUTES les pages du site
   Rôle : ouvrir / fermer le menu de navigation sur tablette et mobile.
   ===================================================================== */

// Sur un écran de moins de 1024 px de large, le CSS cache la liste du menu
// (display: none dans la media query). Un clic sur le bouton « Menu »
// affiche la liste (display: flex) ; un second clic la cache à nouveau.
function basculerMenu() {
    var menu = document.getElementById("menu");

    if (menu.style.display == "flex") {
        menu.style.display = "";      // on revient au style du fichier CSS (menu caché)
    } else {
        menu.style.display = "flex";  // on affiche le menu
    }
}

// Gestionnaire d'événement (2ème manière vue en cours : addEventListener)
var boutonMenu = document.getElementById("boutonMenu");
boutonMenu.addEventListener("click", basculerMenu);
