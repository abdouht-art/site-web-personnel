/* =====================================================================
   stages.js : bouton « Voir les détails » (page stages.html)
   ===================================================================== */

// Affiche le bloc s'il est caché, le cache s'il est affiché,
// et change le texte du bouton (propriété textContent).
function afficherMasquer(idBloc, idBouton) {
    var bloc = document.getElementById(idBloc);
    var bouton = document.getElementById(idBouton);

    if (bloc.style.display == "none") {
        bloc.style.display = "";
        bouton.textContent = "Masquer les détails";
    } else {
        bloc.style.display = "none";
        bouton.textContent = "Voir les détails";
    }
}

// Prépare l'expérience numéro « numero » :
//  - cache ses détails au chargement de la page
//    (si JavaScript est désactivé, les détails restent donc visibles) ;
//  - associe le clic sur son bouton à la fonction afficherMasquer().
function preparerExperience(numero) {
    var idBloc = "details-experience" + numero;
    var idBouton = "bouton-experience" + numero;

    document.getElementById(idBloc).style.display = "none";
    document.getElementById(idBouton).addEventListener("click", () => afficherMasquer(idBloc, idBouton));
}

// Une seule expérience pour l'instant ; pour en ajouter une 2ème dans le HTML
// (id="details-experience2" et id="bouton-experience2"), ajouter : preparerExperience(2);
preparerExperience(1);
