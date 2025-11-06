


/* 1.  Il crée le code HTML pour montrer une question avec ses boutons de réponse
   2.  Il crée aussi le HTML des résultats quand le quiz est terminé (score + bouton “Recommencer”)
       Il ne gère aucune logique, juste ce que l’utilisateur voit
      👉 En résumé : QuizComposant.js affiche le quiz et les résultats — c’est la “vue” du projet
  */






export const QuizComposant = {
                                                                // Génère le HTML pour afficher une question
  renderQuestion(question, index) {
    return question.getQuestionHTML(index);
  },

                                                                // Génère le HTML pour afficher les résultats du quiz
  renderResult(correct, incorrect) {
    return `
      <div class="results">
        <h2>Quiz terminé !</h2>
        <p>Réponses correctes : ${correct}</p>
        <p>Réponses incorrectes : ${incorrect}</p>
        <button id="restart-btn">Recommencer</button>
      </div>
    `;
  }
};
