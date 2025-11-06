# Projet Quiz

## Description

Ce projet est une application web qui permet de faire un quiz en ligne. L'utilisateur peut choisir le nombre de questions, la catégorie, la difficulté et le type des questions (vrai/faux ou choix multiples). Les questions sont récupérées dynamiquement depuis une API gratuite.

---

## Fonctionnement global

1. **Page d’accueil (formulaire)**  
   L’utilisateur choisit les paramètres du quiz (nombre de questions, catégorie, difficulté, type).

2. **Récupération des catégories**  
   Le site récupère automatiquement la liste des catégories disponibles via une API externe.

3. **Démarrage du quiz**  
   Quand l’utilisateur lance le quiz, les questions sont demandées à l’API en fonction des choix.

4. **Affichage des questions**  
   Chaque question apparaît une par une avec ses choix de réponses.

5. **Réponses de l’utilisateur**  
   L’utilisateur clique sur une réponse. Le quiz mémorise si la réponse est bonne ou mauvaise.

6. **Fin du quiz**  
   Après la dernière question, le résultat (nombre de bonnes et mauvaises réponses) s’affiche.

7. **Recommencer**  
   L’utilisateur peut recommencer le quiz avec un nouveau choix de paramètres.

---

## Organisation des fichiers

- **index.html** : la structure HTML de la page avec le formulaire de configuration et la zone d’affichage du quiz.
- **css/style.css** : styles pour rendre la page jolie, lisible et responsive (adaptée aux mobiles).
- **js/app.js** : point d’entrée principal, qui récupère les catégories, écoute le formulaire et démarre le quiz.
- **js/controllers/QuizController.js** : contrôle le déroulement du quiz, les réponses et l’affichage des questions/résultats.
- **js/models/Question.js** : classe représentant une question, avec ses réponses et la génération du code HTML associé.
- **js/models/Quiz.js** : classe qui gère la liste des questions, les réponses de l’utilisateur, et l’avancement du quiz.
- **js/composant/QuizComposant.js** : fonctions pour générer le HTML des questions et des résultats.
- **js/services/QuizService.js** : service qui récupère les catégories depuis l’API externe.

---

## Technologies utilisées

- **HTML** : structure de la page.
- **CSS** : styles visuels.
- **JavaScript (ES6 modules)** : logique du quiz, communication avec l’API, affichage dynamique.
- **API Open Trivia Database** : pour récupérer les catégories et les questions du quiz.

---

## Points importants à comprendre

- L’API permet d’avoir des questions à jour dans plein de catégories et difficultés.
- Le quiz affiche une question à la fois, pour garder la concentration.
- Le code est séparé en modules (modèles, contrôleurs, composants) pour bien organiser la logique.
- Le CSS rend le site clair et agréable à utiliser sur ordinateur et mobile.

---

## Pour aller plus loin

- Ajouter un timer pour répondre dans un temps limité.
- Enregistrer les scores dans le navigateur ou sur un serveur.
- Ajouter un système d’utilisateur avec connexion.
- Améliorer l’interface avec des animations supplémentaires.

---

## Comment lancer le projet

1. Ouvre le fichier `index.html` dans un navigateur moderne.
2. Choisis les options du quiz.
3. Clique sur "Démarrer le quiz" et amuse-toi !

---

C’est tout ! Bon courage et amuse-toi bien avec ton quiz 😊
