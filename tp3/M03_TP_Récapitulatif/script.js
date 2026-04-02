console.log("__________________________________________________")
console.log("\tQUESTION 1")
//QUESTION 1 -- Lire JSON           
//				-- Vous avez un fichier JSON fourni il représente les choix de couleur de l'affichage de la page index.html
//              -- Créer la fonction `afficherChoix`
//					-- Elle indique un message par défaut dans la console : Voici le retour de la lecture du fichier -- Attention c'est en Asynchrone
//					-- Elle trace le json passé en paramètre
//              -- Créer la fonction `chargerChoix` 
//					-- Elle utilise fetch  pour lire le fichier json
//					-- Elle transforme la `response`en json
//					-- Et appelle la méthode `afficherChoix` sur les données JSON lues

//PROGRAMME PRINCIPAL 
function afficherChoix(data){
    
    console.log("Voici le retour de la lecture du fichier")
    console.log(data)

}

function chargerChoix(){
    fetch('choixCouleur.json').then(response => response.json()).then(data => afficherChoix(data)).catch(error => console.error("errur", error));
    
}



chargerChoix();

console.log("\n__________________________________________________")
console.log("\tQUESTION 2")
//QUESTION 2 -- Utilisation JSON    
//				-- Créer une fonction `chargerChoix2` (c'est une évolution de chargerChoix)
//					-- Elle prend en paramètre une fonction de callback
//					-- Elle utilise fetch  pour lire le fichier json
//					-- Elle transforme la `response`en json
//					-- Elle appelle la fonction de callback passée en paramètre sur les données JSON lues
//				-- Créer la fonction `changerCSS`	89
//					-- Elle prend en paramètre le JSON lu du fichier
//					-- Elle doit lire la valeur de l'attribut couleur
//					-- Elle manipule le CSS du body
//					-- Elle supprime le CSS par défaut et ajoute le CSS du fichier JSON
//					-- Cette fonction sera appelée par `chargerChoix2` comme fonction de callback

//PROGRAMME PRINCIPAL 

function chargerChoix2(callback) {
    fetch('choixCouleur.json').then(response => response.json()).then(data => callback(data));
}

function changerCSS(data){
     const couleur = data.couleur
    document.body.style.color = couleur
} 


chargerChoix2(changerCSS);


console.log("\n__________________________________________________")
console.log("\tQUESTION 3")
//QUESTION 3 -- Sauvegarde dans localStorage
//				-- Dans la page, vous avez un formulaire pour que l'utilisateur change de CSS et sauvegarde son choix
//
//				-- Créer la fonction `save` pour sauver le choix de l'utilisateur depuis le formulaire dans le LocalStorage
//					-- Elle doit aussi mettre à jour l'affichage en fonction du choix sauver
//                  -- associer la fonction `save` au bouton de sauvegarde dès l'exécution du fichier
//
//              -- Créer une méthode auto-invoquée (stockée dans une variable appelée `init`) 
//                  -- Elle lit par défaut le LocalStorage et utilise le paramètre pour l'affichage
//                  -- Si la clef n'est pas dans le LocalStorage; utiliser par défaut le CSS bleu sur le h2
//                  -- Le formulaire doit sélectionner par défaut le bleu (si aucune information dans le LocalStorage) ou la valeur lue dans le LocalStorage


    