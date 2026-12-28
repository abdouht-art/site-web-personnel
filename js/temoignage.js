/* =====================================================================
   temoignage.js : ajout d'un témoignage (page temoignage.html)
   Remarque : le site n'a pas de serveur ni de base de données,
   le témoignage ajouté disparaît donc si on recharge la page.
   ===================================================================== */

var curseur = document.getElementById("noteIIT");

// ---------- 1. Afficher la valeur du curseur (input type="range") ----------
function afficherNote() {
    document.getElementById("valeurNote").textContent = curseur.value;
}

curseur.addEventListener("change", afficherNote);     // valeur modifiée (clavier ou souris)
curseur.addEventListener("mousemove", afficherNote);  // pendant que la souris bouge sur le curseur


// ---------- 2. Transformer une note (1 à 5) en étoiles ----------
function etoiles(note) {
    var resultat = "";
    for (var i = 1; i <= 5; i++) {
        if (i <= note) {
            resultat += "&#9733;";   // étoile pleine
        } else {
            resultat += "&#9734;";   // étoile vide
        }
    }
    return resultat;
}


// ---------- 3. Publier le témoignage ----------
function publierTemoignage() {
    var auteur = document.getElementById("auteur").value;
    var niveau = document.getElementById("promotion").value;
    var note = parseInt(curseur.value);
    var avis = document.getElementById("avis").value;

    // Vérification : le nom et l'avis sont obligatoires
    if (auteur == "" || avis == "") {
        alert("Merci d'indiquer votre nom et votre avis avant de publier.");
        return;
    }

    if (confirm("Voulez-vous publier votre témoignage ?") == false) {
        return;
    }

    // Création du nouveau témoignage et ajout à la fin de la liste (innerHTML +=)
    var nouveau = "<article class='temoignage'>" +
                      "<h3>" + auteur + " – " + niveau + " <span class='etoiles'>" + etoiles(note) + "</span></h3>" +
                      "<p>« " + avis + " »</p>" +
                  "</article>";
    document.getElementById("listeTemoignages").innerHTML += nouveau;

    // On vide le formulaire et on remercie le visiteur
    document.getElementById("auteur").value = "";
    document.getElementById("avis").value = "";
    document.getElementById("invitation").textContent = "Merci " + auteur + " pour votre témoignage !";
}

document.getElementById("boutonPublier").addEventListener("click", publierTemoignage);
