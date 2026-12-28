# Site web personnel d'Abderahmen Hatit – Mini-projet Programmation Web I

Mini-projet de **Programmation Web I** (1ère année Génie Informatique, IIT – 2026/2027) :
création d'un site web personnel en **HTML5**, **CSS3** et **JavaScript**, en utilisant
uniquement les notions vues en cours.

**Site en ligne :** https://abdouht-art.github.io/site-web-personnel/

## Pages du site

| Page | Contenu |
|------|---------|
| `index.html` | Accueil : titre, menu, biographie, réseaux sociaux, vidéo de présentation |
| `parcours.html` | Parcours académique (frise chronologique) et diplômes en images |
| `competences.html` | Compétences : langages de programmation, web, outils et langues (filtre en JavaScript) |
| `stages.html` | Stages et expériences de projet : lieu, durée, objectif (détails affichés en JavaScript) |
| `evenements.html` | Manifestations scientifiques, journées de formation et événements |
| `matieres.html` | Matières étudiées (tableau avec fusion de cellules), projet et exercices |
| `passions.html` | Passion (gaming), sports, qualités et citations (JavaScript) |
| `quiz.html` | Quiz de 12 questions noté sur 20 avec la liste des réponses correctes |
| `temoignage.html` | Témoignage sur l'IIT, évaluation et formulaire d'avis |
| `contact.html` | Formulaire de contact qui envoie un e-mail (`mailto:`) |

## Arborescence

```
site-web-personnel/
├── index.html  ← page d'accueil
├── parcours.html  ← parcours académique et diplômes
├── competences.html  ← compétences informatiques
├── stages.html  ← stages et expériences
├── evenements.html  ← manifestations et événements
├── matieres.html  ← matières étudiées et projets
├── passions.html  ← passions, sports et qualités
├── quiz.html  ← quiz de 12 questions
├── temoignage.html  ← témoignage sur l'IIT
├── contact.html  ← formulaire de contact
├── README.md  ← présentation du projet
├── css/  ← feuille de style unique
│   └── style.css  ← mise en forme de toutes les pages
├── js/  ← scripts JavaScript
│   ├── competences.js  ← filtre des compétences
│   ├── contact.js  ← compteur et préparation du mail
│   ├── passions.js  ← citations qui défilent
│   ├── quiz.js  ← correction et note du quiz
│   ├── script.js  ← menu mobile (toutes les pages)
│   ├── stages.js  ← bouton « Voir les détails »
│   └── temoignage.js  ← ajout d'un témoignage
├── images/  ← images du site
│   ├── diplomes/
│   │   ├── baccalaureat.jpg
│   │   ├── certificat.jpg
│   │   └── prepa.jpg
│   ├── icones/
│   │   ├── email.png
│   │   └── github.png
│   ├── passions/
│   │   └── gaming.jpg
│   └── profil.png
└── videos/  ← vidéo de présentation
    ├── poster.jpg
    ├── presentation.mp4
    └── presentation.webm
```

## Notions utilisées

- **HTML5** : balises sémantiques (`header`, `nav`, `main`, `section`, `article`, `aside`, `footer`),
  listes (`ul`, `ol`), liens (`a`, ancres, `mailto:`, `target="_blank"`), images (`img`, `figure`,
  `figcaption`), vidéo (`video`, `source`), `iframe`, tableaux (`caption`, `thead`, `tbody`, `tfoot`,
  `rowspan`, `colspan`), formulaires (`fieldset`, `legend`, `label`, `input`, `select`, `optgroup`,
  `textarea`, attributs `required`, `pattern`, `placeholder`, `autofocus`).
- **CSS3** : feuille de style externe unique, sélecteurs (balise, classe, id, descendant, `+`, attribut,
  `*`), pseudo-classes (`:hover`, `:focus`), couleurs `rgb`/`rgba`, dégradés, ombres, bordures arrondies,
  modèle des boîtes, `float`, positionnement (`relative`, `absolute`, `fixed`, `z-index`), Flexbox
  (`display: flex`, `flex`, `gap`, `flex-direction`) et media queries.
- **JavaScript** : variables, tableaux, objets, conditions (`if`, `switch`), boucles (`for`), fonctions,
  `getElementById`, `querySelectorAll`, `innerHTML`, `textContent`, `value`, `checked`, styles en JS,
  événements (`onclick`, `onchange`, `onsubmit`, `onreset`, `addEventListener`), `alert` et `confirm`.

## Voir le site

Ouvrir `index.html` dans un navigateur (aucune installation nécessaire).

## Hébergement sur GitHub Pages

1. Créer un dépôt sur GitHub et y déposer **le contenu** de ce dossier (`index.html` à la racine).
2. Dans le dépôt : **Settings → Pages → Branch : `main` / `(root)` → Save**.
3. Le site est en ligne après une ou deux minutes, ici : https://abdouht-art.github.io/site-web-personnel/
