/* =====================================================================
   contact.js : formulaire de contact (page contact.html)
   Le formulaire utilise action="mailto:..." et method="get" :
   à l'envoi, le navigateur ouvre le logiciel de messagerie du visiteur.
   Seuls les champs qui ont un attribut name sont ajoutés au mail :
     - name="subject" : le sujet du mail
     - name="body"    : le texte du mail (zone cachée remplie ici)
   Les autres champs (nom, e-mail, ...) n'ont volontairement pas de name :
   leur contenu est regroupé par JavaScript dans le texte du mail.
   ===================================================================== */

// ---------- 1. Compteur de caractères du message ----------
var zoneMessage = document.getElementById("message");
var compteur = document.getElementById("compteur");

function compterCaracteres() {
    var nb = zoneMessage.value.length;     // nombre de caractères saisis
    compteur.textContent = nb + " / 500 caractères";

    if (nb > 450) {
        compteur.style.color = "#c53030";  // en rouge quand on approche de la limite
    } else {
        compteur.style.color = "";
    }
}

// événement keyup : une touche du clavier vient d'être relâchée
zoneMessage.addEventListener("keyup", compterCaracteres);


// ---------- 2. Préparation du mail (événement onsubmit du formulaire) ----------
// Cette fonction est appelée juste avant l'envoi, une fois que le navigateur
// a vérifié les champs obligatoires (required), l'e-mail et le téléphone (pattern).
function preparerMessage() {
    var nom = document.getElementById("nom").value;
    var prenom = document.getElementById("prenomContact").value;
    var email = document.getElementById("email").value;
    var telephone = document.getElementById("telephone").value;
    var message = document.getElementById("message").value;

    // Recherche du bouton radio coché (comme formulaire.choix[i].checked dans le cours)
    var formulaire = document.getElementById("formContact");
    var connu = "non précisé";
    for (var i = 0; i < formulaire.connu.length; i++) {
        if (formulaire.connu[i].checked) {
            connu = formulaire.connu[i].value;
        }
    }

    if (telephone == "") {
        telephone = "non renseigné";
    }

    // Construction du texte du mail ("\n" = retour à la ligne)
    var texte = "Nom : " + prenom + " " + nom + "\n" +
                "E-mail : " + email + "\n" +
                "Téléphone : " + telephone + "\n" +
                "A connu le site par : " + connu + "\n\n" +
                message;

    document.getElementById("corps").value = texte;
    document.getElementById("confirmation").textContent =
        "Merci " + prenom + " ! Votre logiciel de messagerie va s'ouvrir pour envoyer le message.";
}


// ---------- 3. Bouton « Effacer » (événement reset) ----------
function effacerFormulaire() {
    compteur.textContent = "0 / 500 caractères";
    compteur.style.color = "";
    document.getElementById("confirmation").textContent = "";
}

document.getElementById("formContact").addEventListener("reset", effacerFormulaire);
