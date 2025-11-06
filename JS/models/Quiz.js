import Question from './Question.js';





/*
Quiz.js s’occupe de gérer tout le quiz complet (la partie entière).

1. Il transforme la liste des questions reçues en objets Question.

2. Il sait quelle question afficher en ce moment grâce à un compteur.

3. Il vérifie si la réponse est bonne ou mauvaise et met à jour le score.

4. Il passe à la question suivante jusqu’à la fin du quiz.

5. Il peut aussi dire si le quiz est terminé.

👉 En résumé : Quiz.js gère la partie entière — les questions, le score et la progression. 

*/





export default class Quiz {
  constructor(questions) {
                                                                            // On transforme la liste brute de questions en objets Question
    this.questions = questions.map(q =>
      new Question(q.question, q.correct_answer, q.incorrect_answers, q.type)
    );

    this.currentIndex = 0;                                                    // Index de la question courante
    this.correctCount = 0;                                                    // Nombre de bonnes réponses
    this.incorrectCount = 0;                                                  // Nombre de mauvaises réponses
  }

                                                                              // Retourne la question courante (objet Question)
  getCurrentQuestion() {
    return this.questions[this.currentIndex];
  }

                                                                              // Enregistre la réponse de l'utilisateur à la question courante
  answerCurrentQuestion(answer) {
    const current = this.getCurrentQuestion();

    if (answer === current.correctAnswer) {
      this.correctCount++;                                                    // Compte +1 si la réponse est bonne
    } else {
      this.incorrectCount++;                                                  // Sinon +1 de mauvaise réponse
    }

    this.currentIndex++;                                                      // Passe à la question suivante
  }

                                                                              // Indique si le quiz est fini (toutes questions répondues)
  isFinished() {
    return this.currentIndex >= this.questions.length;
  }
}
