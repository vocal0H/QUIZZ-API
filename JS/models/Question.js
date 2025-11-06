


// 1. Il stocke le texte de la question, la bonne réponse et les mauvaises réponses.
// 2. Il mélange les réponses pour qu’elles n’apparaissent pas toujours dans le même ordre.

// 3. Il génère le code HTML pour afficher la question et ses boutons de réponse.
// 4. Il sait aussi décoder les caractères spéciaux (comme &quot; → ").
//   👉 En résumé : Question.js s’occupe d’une seule question — son contenu et son affichage.






export default class Question {
                                                                   // Le constructeur crée un objet question avec son texte, bonne réponse, mauvaises réponses, et type
  constructor(question, correctAnswer, incorrectAnswers, type) {
    this.question = question;
    this.correctAnswer = correctAnswer;
    this.incorrectAnswers = incorrectAnswers;
    this.type = type;
  }

                                                                    // Méthode pour mélanger les réponses afin qu'elles n'apparaissent pas toujours dans le même ordre
  getShuffledAnswers() {
    const answers = [...this.incorrectAnswers, this.correctAnswer]; // On met toutes les réponses ensemble
    return answers.sort(() => Math.random() - 0.5);                 // Mélange aléatoire
  }

                                                                    // Génère le code HTML complet pour afficher la question + réponses
  getQuestionHTML(index) {
    let buttonsHTML = '';

    if (this.type === 'boolean') {
                                                                    // Si c'est vrai/faux, on affiche deux boutons
      buttonsHTML = `
        <div class="buttons">
          <button data-answer="True">Vrai</button>
          <button data-answer="False">Faux</button>
        </div>
      `;
    } else if (this.type === 'multiple') {
                                                                    // Sinon, c'est un QCM, on récupère les réponses mélangées et on crée un bouton pour chaque
      const answers = this.getShuffledAnswers();
      buttonsHTML = `
        <div class="buttons">
          ${answers.map(answer => `
            <button data-answer="${answer}">${answer}</button>
          `).join('')}
        </div>
      `;
    }

                                                                    // Retourne le code HTML complet pour la question, avec son numéro (index+1)
    return `
      <div class="question-container" data-index="${index}">
        <p><strong>Question ${index + 1} :</strong> ${this.decodeHTML(this.question)}</p>
        ${buttonsHTML}
      </div>
    `;
  }

                                                                    // Méthode pour décoder les caractères HTML spéciaux (ex: &quot;)
  decodeHTML(html) {
    const txt = document.createElement('textarea');
    txt.innerHTML = html;
    return txt.value;
  }
}
