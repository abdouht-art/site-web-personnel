/* =====================================================================
   competences.js : filtrer les compétences par catégorie
   (page competences.html)
   ===================================================================== */

// Tableau contenant les id des sections de compétences
var categories = ["programmation", "web", "outils", "langues"];

// Affiche uniquement la catégorie demandée ("tout" = toutes les catégories)
function filtrer(categorie) {
    // 1) on affiche ou on cache chaque section
    for (var i = 0; i < categories.length; i++) {
        var section = document.getElementById(categories[i]);

        if (categorie == "tout" || categorie == categories[i]) {
            section.style.display = "";       // visible (style par défaut)
        } else {
            section.style.display = "none";   // cachée
        }
    }

    // 2) on remet tous les boutons de filtre dans leur style normal...
    var boutons = document.querySelectorAll(".filtre");
    for (var j = 0; j < boutons.length; j++) {
        boutons[j].style.backgroundColor = "";
        boutons[j].style.color = "";
    }

    // 3) ...puis on colore le bouton qui vient d'être cliqué
    var boutonActif = document.getElementById("filtre-" + categorie);
    boutonActif.style.backgroundColor = "#2c5282";
    boutonActif.style.color = "white";
}

// La fonction filtrer() a un paramètre : on l'enveloppe dans une
// fonction fléchée () => ... (voir la remarque du cours sur addEventListener)
document.getElementById("filtre-tout").addEventListener("click", () => filtrer("tout"));
document.getElementById("filtre-programmation").addEventListener("click", () => filtrer("programmation"));
document.getElementById("filtre-web").addEventListener("click", () => filtrer("web"));
document.getElementById("filtre-outils").addEventListener("click", () => filtrer("outils"));
document.getElementById("filtre-langues").addEventListener("click", () => filtrer("langues"));

// État de départ : tout est affiché et le bouton « Tout afficher » est actif
filtrer("tout");
