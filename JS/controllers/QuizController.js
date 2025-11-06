// On importe le modèle Quiz (logique des questions/réponses) et le composant d'affichage
import Quiz from "../models/Quiz.js";
import { QuizComposant } from '../composant/QuizComposant.js'




/*
1. Il reçoit les questions que app.js a récupérées et crée le quiz.

2. Il affiche chaque question une par une à l’écran.

3. Quand tu cliques sur une réponse, il vérifie si c’est juste ou faux.

4. Il compte les bonnes et mauvaises réponses et passe à la question suivante.

5. Quand toutes les questions sont finies, il montre le score final avec un bouton pour recommencer.

👉 En résumé : QuizController.js gère toute la logique du jeu pendant la partie. 
*/






let quiz;                                                                         // Variable pour garder une instance du quiz courant

export const QuizController = {
                                                                                  // Méthode pour démarrer un quiz avec les questions reçues
  startQuiz(quizData) {
    quiz = new Quiz(quizData);                                                    // Crée un nouveau quiz avec les questions
    this.renderCurrentQuestion();                                                 // Affiche la première question

    const quizContainer = document.getElementById('quiz-container');

                                                                                  // Écoute les clics dans le container du quiz
    quizContainer.addEventListener('click', (event) => {
      const target = event.target;

                                                                                  // Si l'utilisateur clique sur un bouton de réponse
      if (target.matches('button[data-answer]')) {
        const userAnswer = target.getAttribute('data-answer');                    // Récupère la réponse choisie
        quiz.answerCurrentQuestion(userAnswer);                                   // Enregistre la réponse

                                                                                  // Si le quiz est terminé, affiche les résultats
        if (quiz.isFinished()) {
          quizContainer.innerHTML = QuizComposant.renderResult(quiz.correctCount, quiz.incorrectCount);
        } else {
                                                                                  // Sinon affiche la question suivante
          this.renderCurrentQuestion();
        }
      }

                                                                                  // Si l'utilisateur clique sur le bouton recommencer
      if (target.id === 'restart-btn') {
        location.reload();                                                        // Recharge la page (remet tout à zéro)
      }
    });
  },



  

                                                                                  // Méthode pour afficher la question courante
  renderCurrentQuestion() {
    const container = document.getElementById('quiz-container');
    const currentQuestion = quiz.getCurrentQuestion();
                                                                                  // Utilise le composant pour rendre la question HTML
    container.innerHTML = QuizComposant.renderQuestion(currentQuestion, quiz.currentIndex);
  }
};
