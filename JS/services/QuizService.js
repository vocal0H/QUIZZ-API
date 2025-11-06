


/* 
Le fichier QuizService.js s’occupe de parler à l’API Open Trivia pour récupérer les données

1. Il demande la liste des catégories disponibles sur Internet

2. Il renvoie ces catégories à app.js pour remplir le menu déroulant

3. Il gère aussi les erreurs si la connexion échoue (retourne un tableau vide)

👉 En résumé : QuizService.js est le “messager” entre ton application et l’API pour obtenir les données 
*/










export async function fetchCategories() {
                                                                                      // URL de l'API qui donne la liste des catégories
  const url = 'https://opentdb.com/api_category.php';

  try {
    const response = await fetch(url);                                                // Appel réseau pour récupérer les données
    if (!response.ok) throw new Error(`HTTP error! Status: ${response.status}`);      // Si erreur HTTP, on déclenche une erreur
    const data = await response.json();                                               // On convertit la réponse en JSON
    return data.trivia_categories;                                                    // On retourne uniquement la liste des catégories
  } catch (error) {
    console.error('Erreur lors du fetch des catégories :', error);
    return [];                                                                        // En cas d’erreur, on renvoie un tableau vide
  }
}
