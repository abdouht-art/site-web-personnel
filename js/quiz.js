/* =====================================================================
   quiz.js : correction du quiz (page quiz.html)
   Fonctionnement :
     1. Les bonnes réponses sont rangées dans un tableau d'objets.
     2. Au clic sur « Valider », on vérifie chaque question.
     3. On affiche la note sur 20 et la liste des réponses correctes.
   ===================================================================== */

// ---------- 1. Les bonnes réponses ----------
// Une case du tableau = une question, décrite par un objet :
//   nom    : la valeur de l'attribut name des champs de la question
//   type   : "radio", "checkbox", "select" ou "number"
//   bonne  : la bonne réponse (pour "checkbox" : l'état attendu de chaque case)
//   points : le barème de la question (le total fait 20 points)
//   texte  : la bonne réponse écrite en clair, affichée dans la correction
var questions = [
    { nom: "q1",  type: "radio",    bonne: "a", points: 1.5,
      texte: "HTML signifie HyperText Markup Language." },
    { nom: "q2",  type: "radio",    bonne: "b", points: 1.5,
      texte: "Le menu de navigation se place dans la balise &lt;nav&gt;." },
    { nom: "q3",  type: "select",   bonne: "background-color", points: 1.5,
      texte: "La couleur de fond se change avec background-color." },
    { nom: "q4",  type: "checkbox", bonne: [true, false, true, false, true], points: 2,
      texte: "&lt;header&gt;, &lt;article&gt; et &lt;footer&gt; sont sémantiques (pas &lt;div&gt; ni &lt;span&gt;)." },
    { nom: "q5",  type: "radio",    bonne: "b", points: 1.5,
      texte: "On cible un identifiant avec # : #menu." },
    { nom: "q6",  type: "number",   bonne: 6, points: 2,
      texte: "Il existe 6 niveaux de titres : de &lt;h1&gt; à &lt;h6&gt;." },
    { nom: "q7",  type: "radio",    bonne: "c", points: 1.5,
      texte: "La méthode est document.getElementById()." },
    { nom: "q8",  type: "checkbox", bonne: [true, true, true, false], points: 2,
      texte: "alert(), confirm() et prompt() affichent une boîte de dialogue." },
    { nom: "q9",  type: "select",   bonne: "target", points: 1.5,
      texte: "L'attribut target=\"_blank\" ouvre le lien dans un nouvel onglet." },
    { nom: "q10", type: "radio",    bonne: "b", points: 1.5,
      texte: "\"2\" + 3 donne la chaîne \"23\" (le nombre est converti en texte)." },
    { nom: "q11", type: "radio",    bonne: "d", points: 1.5,
      texte: "Les coins s'arrondissent avec border-radius." },
    { nom: "q12", type: "checkbox", bonne: [true, true, false, true, false], points: 2,
      texte: "margin, padding et border font partie du modèle des boîtes." }
];


// ---------- 2. Fonctions utiles ----------

// Renvoie true si le visiteur a répondu à la question q.
// formulaire[q.nom] donne le(s) champ(s) qui portent ce name
// (comme formulaire.choix dans l'exemple des boutons radio du cours).
function aRepondu(formulaire, q) {
    var champ = formulaire[q.nom];

    if (q.type == "radio" || q.type == "checkbox") {
        for (var i = 0; i < champ.length; i++) {
            if (champ[i].checked) {
                return true;
            }
        }
        return false;
    }
    // liste déroulante ou nombre : répondu si la valeur n'est pas vide
    return champ.value != "";
}

// Renvoie true si la réponse donnée à la question q est correcte.
function estCorrecte(formulaire, q) {
    var champ = formulaire[q.nom];

    switch (q.type) {
        case "radio":
            // la case cochée doit avoir la bonne valeur
            for (var i = 0; i < champ.length; i++) {
                if (champ[i].checked && champ[i].value == q.bonne) {
                    return true;
                }
            }
            return false;

        case "checkbox":
            // chaque case doit être dans l'état attendu (cochée ou non cochée)
            for (var j = 0; j < champ.length; j++) {
                if (champ[j].checked != q.bonne[j]) {
                    return false;
                }
            }
            return true;

        case "number":
            // parseInt() convertit le texte saisi en nombre entier
            return parseInt(champ.value) == q.bonne;

        default:
            // "select" : on compare la valeur choisie
            return champ.value == q.bonne;
    }
}

// Met à jour le texte « Progression : x / 12 ».
// Appelée par l'événement onchange du formulaire (à chaque réponse modifiée).
function mettreAJourProgression() {
    var formulaire = document.getElementById("formQuiz");
    var nbReponses = 0;

    for (var i = 0; i < questions.length; i++) {
        if (aRepondu(formulaire, questions[i])) {
            nbReponses++;
        }
    }
    document.getElementById("progression").textContent =
        "Progression : " + nbReponses + " / " + questions.length + " questions répondues";
}


// ---------- 3. Correction du quiz (bouton « Valider mes réponses ») ----------
function corrigerQuiz() {
    var formulaire = document.getElementById("formQuiz");
    var prenom = document.getElementById("prenom").value;

    // a) On compte les questions sans réponse et on demande confirmation
    var sansReponse = 0;
    for (var i = 0; i < questions.length; i++) {
        if (aRepondu(formulaire, questions[i]) == false) {
            sansReponse++;
        }
    }
    if (sansReponse > 0) {
        var continuer = confirm("Vous n'avez pas répondu à " + sansReponse +
                                " question(s).\nVoulez-vous quand même valider ?");
        if (continuer == false) {
            return;   // on arrête la fonction : le visiteur continue le quiz
        }
    }

    // b) On corrige chaque question, on calcule la note
    //    et on construit la liste des réponses correctes
    var note = 0;
    var correction = "";

    for (var k = 0; k < questions.length; k++) {
        var q = questions[k];
        var bloc = document.getElementById("bloc-" + q.nom);   // le fieldset de la question

        if (estCorrecte(formulaire, q)) {
            note += q.points;
            bloc.style.borderColor = "#2f855a";        // cadre vert
            bloc.style.backgroundColor = "#f0fff4";
            correction += "<li class='juste'>&#10004; <strong>Question " + (k + 1) + " :</strong> " + q.texte + "</li>";
        } else {
            bloc.style.borderColor = "#c53030";        // cadre rouge
            bloc.style.backgroundColor = "#fff5f5";
            correction += "<li class='faux'>&#10008; <strong>Question " + (k + 1) + " :</strong> " + q.texte + "</li>";
        }
    }

    // c) Une appréciation selon la note (structure if / else if / else)
    var appreciation;
    var couleur;
    if (note >= 16) {
        appreciation = "Excellent ! Vous maîtrisez parfaitement le développement web. &#127942;";
        couleur = "#2f855a";
    } else if (note >= 12) {
        appreciation = "Très bien ! Encore un petit effort pour atteindre l'excellence. &#128077;";
        couleur = "#2f855a";
    } else if (note >= 10) {
        appreciation = "C'est la moyenne : quelques révisions et ce sera parfait.";
        couleur = "#dd6b20";
    } else {
        appreciation = "Il faut revoir le cours… mais ne vous découragez pas ! &#128218;";
        couleur = "#c53030";
    }

    var titre = "Votre résultat";
    if (prenom != "") {
        titre = "Résultat de " + prenom;
    }

    // d) Affichage du résultat dans la zone <div id="resultat">
    document.getElementById("resultat").innerHTML =
        "<section class='carte-resultat'>" +
            "<h2>" + titre + "</h2>" +
            "<p class='note' id='note'>" + note + " / 20</p>" +
            "<div class='barre-score'><div class='remplissage-score' id='remplissage'></div></div>" +
            "<p class='centre'><strong>" + appreciation + "</strong></p>" +
            "<h3>Correction : liste des réponses correctes</h3>" +
            "<ol>" + correction + "</ol>" +
        "</section>";

    // e) Styles appliqués en JavaScript (couleur de la note et longueur de la barre)
    document.getElementById("note").style.color = couleur;
    document.getElementById("remplissage").style.width = (note * 100 / 20) + "%";
    document.getElementById("remplissage").style.backgroundColor = couleur;
}


// ---------- 4. Bouton « Recommencer » (événement onreset du formulaire) ----------
function reinitialiserQuiz() {
    document.getElementById("resultat").innerHTML = "";
    document.getElementById("progression").textContent =
        "Progression : 0 / " + questions.length + " questions répondues";

    // on enlève les couleurs vert / rouge des questions
    for (var i = 0; i < questions.length; i++) {
        var bloc = document.getElementById("bloc-" + questions[i].nom);
        bloc.style.borderColor = "";
        bloc.style.backgroundColor = "";
    }
}
