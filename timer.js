
function mettreAjourHeure(){

    const heureActuel = new Date() // ici on crée une nouvelle instance de l'objet Date pour obtenir l'heure actuelle
    
    let heures = heureActuel.getHours() // la méthode getHours() de l'objet Date renvoie l'heure actuelle en format 24 heures (0-23)
    
    let minutes = heureActuel.getMinutes() // la méthode getMinutes() de l'objet Date renvoie les minutes actuelles (0-59)
    
    let secondes = heureActuel.getSeconds() // la méthode getSeconds() de l'objet Date renvoie les secondes actuelles (0-59)
    
    heures = (heures < 10) ? "0" + heures : heures // ici on utilise une condition ternaire pour ajouter un zéro devant les heures, minutes et secondes si elles sont inférieures à 10
    minutes = (minutes < 10) ? "0" + minutes : minutes // même logique pour les minutes
    secondes = (secondes < 10) ? "0" + secondes : secondes // même logique pour les secondes
    const heurecomplete = heures + ":" + minutes + ":" + secondes // ici on concatène les heures, minutes et secondes pour obtenir une chaîne de caractères au format "hh:mm:ss"
    console.log(heurecomplete) // ici on affiche l'heure complète dans la console pour vérifier que tout fonctionne correctement
    
    
    const heureElement = document.getElementById("heure") // ici on sélectionne l'élément HTML avec l'id "heure" pour y afficher l'heure complète
    heureElement.textContent = heurecomplete // ici on met à jour le contenu textuel de l'élément HTML avec l'heure complète
}
setInterval(mettreAjourHeure, 1000)
