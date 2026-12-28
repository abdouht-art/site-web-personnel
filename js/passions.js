/* =====================================================================
   passions.js : citations qui défilent (page passions.html)
   ===================================================================== */

// Tableau d'objets : chaque citation a un texte et un auteur
var citations = [
    { texte: "La seule façon de faire du bon travail est d'aimer ce que vous faites.", auteur: "Steve Jobs" },
    { texte: "L'imagination est plus importante que le savoir.", auteur: "Albert Einstein" },
    { texte: "N'importe quel idiot peut écrire du code qu'un ordinateur comprend. Les bons programmeurs écrivent du code que les humains comprennent.", auteur: "Martin Fowler" },
    { texte: "D'abord, résolvez le problème. Ensuite, écrivez le code.", auteur: "John Johnson" },
    { texte: "La simplicité est la sophistication suprême.", auteur: "Léonard de Vinci" }
];

var indice = 0;   // numéro de la citation affichée (la première case vaut 0)

function citationSuivante() {
    // On passe à la citation suivante ; l'opérateur % (modulo)
    // permet de revenir à 0 après la dernière citation.
    indice = (indice + 1) % citations.length;

    var c = citations[indice];
    document.getElementById("citation").textContent = "« " + c.texte + " » – " + c.auteur;
    document.getElementById("compteurCitation").textContent =
        "Citation " + (indice + 1) + " / " + citations.length;
}

document.getElementById("boutonCitation").addEventListener("click", citationSuivante);
