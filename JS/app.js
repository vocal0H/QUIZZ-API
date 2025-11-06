// On importe deux modules externes qui aident à récupérer les catégories et gérer le quiz
import { fetchCategories } from './services/QuizService.js';
import { QuizController } from './controllers/QuizController.js';





/*
1. Va chercher la liste des catégories de questions sur Internet (API).

2. Remplit le menu déroulant pour que l’utilisateur puisse choisir une catégorie.

3. Quand tu cliques sur “Démarrer le quiz”, il récupère les paramètres que tu as choisis (nombre, catégorie, difficulté…).

4. Il demande les questions à l’API, cache le formulaire et affiche le quiz.

5. Enfin, il donne les questions au QuizController, qui s’occupe d’afficher et gérer les réponses.

👉 En résumé : app.js prépare le jeu et lance la partie !

*/



                                                                              // Quand la page est complètement chargée                                                   
window.addEventListener('DOMContentLoaded', async () => {

                                                                              // On récupère le <select> des catégories
  const categorySelect = document.getElementById('category');

                                                                              // On demande à l'API de nous donner toutes les catégories disponibles
  const categories = await fetchCategories();

                                                                              // On ajoute en premier une option pour "Toutes catégories"

  categorySelect.innerHTML = '<option value="">Toutes catégories</option>';

                                                                              // Pour chaque catégorie reçue, on crée une option dans la liste déroulante

  categories.forEach(cat => {
    const option = document.createElement('option');
    option.value = cat.id;                                                    // ID pour filtrer après
    option.textContent = cat.name;                                            // Nom affiché à l'utilisateur
    categorySelect.appendChild(option);
  });




/////////////////////////////////////////////////////////////////////////////////////////////////



                                                                                  // On récupère le formulaire pour configurer le quiz
  const form = document.getElementById('quizConfigForm');

                                                                                  // On écoute l'envoi du formulaire (quand l'utilisateur clique sur Démarrer)
  form.addEventListener('submit', async (e) => {
    e.preventDefault();                                                           // Empêche la page de se recharger

                                                                                  // On récupère les valeurs choisies par l'utilisateur
    const amount = form.amount.value;
    const category = form.category.value;
    const difficulty = form.difficulty.value;
    const type = form.type.value;

                                                                                  // On construit l'URL pour demander les questions à l'API selon les filtres
    let url = `https://opentdb.com/api.php?amount=${amount}`;
    if (category) url += `&category=${category}`;
    if (difficulty) url += `&difficulty=${difficulty}`;
    if (type) url += `&type=${type}`;

                                                                                  // On cache l'écran de départ (formulaire)
    document.getElementById('start-screen').classList.add('hidden');

                                                                                  // On montre le container du quiz et on affiche un message de chargement
    const quizContainer = document.getElementById('quiz-container');
    quizContainer.classList.remove('hidden');
    quizContainer.innerHTML = `<p>Chargement des questions...</p>`;

    try {
                                                                                  // On récupère les questions de l'API
      const response = await fetch(url);
      const data = await response.json();

                                                                                  // Si aucune question reçue, on affiche un message d'erreur
      if (!data.results.length) {
        quizContainer.innerHTML = `<p>Aucune question trouvée avec ces paramètres.</p>`;
        return;
      }

                                                                                  // Sinon, on lance le quiz avec les questions reçues
      QuizController.startQuiz(data.results);
    } catch (err) {
                                                                                  // En cas d'erreur (ex: problème réseau), on l'affiche
      quizContainer.innerHTML = `<p>Erreur lors du chargement du quiz.</p>`;
      console.error(err);
    }
  });
});
