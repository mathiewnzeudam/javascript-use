# Gestionnaire de Liste de Classe avec localStorage

## Description générale
Cette application web permet de gérer une liste d'élèves avec les fonctionnalités suivantes:
- Ajouter des noms à la liste
- Modifier les noms existants
- Supprimer des noms
- Persister les données dans le navigateur avec `localStorage`
- Charger automatiquement les données sauvegardées au démarrage

---

## Structure du code JavaScript

### 1. **Fonction `MettreEnMajuscule(texte)`**

```javascript
function MettreEnMajuscule (texte){
    texte = texte.trim().toLowerCase()
    return texte.at(0).toUpperCase() + texte.slice(1)
}
```

**Objectif**: Formater un texte en capitalisant seulement la première lettre.

**Explication**:
- `texte.trim()` - Supprime les espaces au début et à la fin
- `.toLowerCase()` - Convertit tout le texte en minuscules
- `texte.at(0)` - Récupère le premier caractère
- `.toUpperCase()` - Convertit le premier caractère en majuscule
- `texte.slice(1)` - Récupère le reste du texte à partir du 2ème caractère

**Exemple**: `"  jean  "` → `"Jean"`

---

### 2. **Variable globale `nombreEleve`**

```javascript
let nombreEleve = 0
```

Compteur du nombre d'élèves présents dans la liste. Mis à jour à chaque ajout ou suppression.

---

### 3. **Fonction `SauvegarderListe()`**

```javascript
function SauvegarderListe() {
    const liste = document.getElementById("listedelaclasse")
    const items = []
    liste.querySelectorAll("li").forEach(li => {
        const nomElement = li.childNodes[0];
        if (nomElement) {
            items.push(nomElement.textContent)
        }
    })
    localStorage.setItem("listadelasse", JSON.stringify(items))
}
```

**Objectif**: Sauvegarder tous les noms de la liste dans le navigateur.

**Processus**:
1. Récupère l'élément HTML contenant la liste (id=`listedelaclasse`)
2. Crée un tableau vide `items`
3. Parcourt tous les éléments `<li>` de la liste
4. Extrait le texte (nom de l'élève) du premier enfant de chaque `<li>`
5. Ajoute le nom au tableau `items`
6. Sauvegarde le tableau en JSON dans `localStorage` avec la clé `"listadelasse"`

**Note**: `localStorage` est un stockage persistant du navigateur qui survit à la fermeture et réouverture.

---

### 4. **Fonction `ChargerListe()`**

```javascript
function ChargerListe() {
    const items = JSON.parse(localStorage.getItem("listadelasse") || "[]")
    const nombreEleveElement = document.getElementById("nombreEleve")
    nombreEleve = items.length
    nombreEleveElement.textContent = nombreEleve
    
    const liste = document.getElementById("listedelaclasse")
    items.forEach((nom, index) => {
        // Création d'un <li> pour chaque nom
        const li = document.createElement("li")
        li.textContent = nom
        
        // Création des boutons Supprimer et Modifier
        const boutonSupprimer = document.createElement("button")
        const boutonModifier = document.createElement("button")
        const totalBouton = document.createElement("article")
        boutonSupprimer.textContent = "❌"
        boutonModifier.textContent = "✏️"
        boutonSupprimer.classList.add("boutonSupprimer")
        boutonModifier.classList.add("boutonModifier")
        
        // Événement Supprimer
        boutonSupprimer.addEventListener("click", function(){
            li.remove()
            nombreEleve--
            nombreEleveElement.textContent = nombreEleve
            SauvegarderListe()
        })
        
        // Événement Modifier
        boutonModifier.addEventListener("click", function(){
            const nouveauNom = prompt("Entrer le mot à remplacer : " + li.textContent.slice(0, li.textContent.length - 3))
            if (nouveauNom && nouveauNom.trim() !== "") {
                li.textContent = MettreEnMajuscule(nouveauNom)
                totalBouton.appendChild(boutonSupprimer)
                totalBouton.appendChild(boutonModifier)
                li.appendChild(totalBouton)
                SauvegarderListe()
            }
        })
        
        // Assemblage et ajout à la liste
        totalBouton.appendChild(boutonSupprimer)
        totalBouton.appendChild(boutonModifier)
        li.appendChild(totalBouton)
        
        li.style.animationDelay = `${index * 0.15}s`
        liste.appendChild(li)
    })
}
```

**Objectif**: Charger et afficher les noms sauvegardés depuis `localStorage`.

**Processus**:
1. Récupère les données de `localStorage` (ou un tableau vide par défaut)
2. Convertit le JSON en tableau avec `JSON.parse()`
3. Met à jour le compteur `nombreEleve`
4. Pour chaque nom sauvegardé:
   - Crée un élément `<li>`
   - Crée deux boutons (Supprimer ❌ et Modifier ✏️)
   - Attache les événements `click` aux boutons
   - Ajoute les boutons à l'intérieur du `<li>`
   - Ajoute un délai d'animation progressif
   - Ajoute le `<li>` à la liste

**Délai d'animation**: Chaque élément apparaît avec un délai de 0.15 secondes supplémentaires pour créer un effet de cascade.

---

### 5. **Fonction `AjouterNom()`**

```javascript
function AjouterNom(){
    let input = document.querySelector("input")
    let nom = input.value
    
    // Validation
    if (nom.trim() === "") {
        alert("Veuillez entrer un nom valide")
        return
    }
    
    // Mise à jour du compteur
    const nombreEleveElement = document.getElementById("nombreEleve")
    nombreEleve++
    nombreEleveElement.textContent = nombreEleve

    // Prévention de l'envoi du formulaire
    const form = document.querySelector("form")
    form.addEventListener("submit", function(event){
        event.preventDefault()
    })
    
    // Formatage du nom
    nom = MettreEnMajuscule(nom)
    let li = document.createElement("li")
    li.textContent = nom

    // Création des boutons
    let boutonSupprimer = document.createElement("button")
    let boutonModifier = document.createElement("button")
    let totalBouton = document.createElement("article")
    boutonSupprimer.textContent = "❌"
    boutonModifier.textContent = "✏️"
    boutonSupprimer.classList.add("boutonSupprimer")
    boutonModifier.classList.add("boutonModifier")
    
    // Événement Supprimer
    boutonSupprimer.addEventListener("click", function(){
        li.remove()
        nombreEleve--
        nombreEleveElement.textContent = nombreEleve
        SauvegarderListe()
    })
    
    // Événement Modifier
    boutonModifier.addEventListener("click", function(){
        const nouveauNom = prompt("Entrer le mot à remplacer : " + li.textContent.slice(0, li.textContent.length - 3))
        if (nouveauNom && nouveauNom.trim() !== "") {
            li.textContent = MettreEnMajuscule(nouveauNom)
            totalBouton.appendChild(boutonSupprimer)
            totalBouton.appendChild(boutonModifier)
            li.appendChild(totalBouton)
            SauvegarderListe()
        }
    })
    
    // Assemblage
    totalBouton.appendChild(boutonSupprimer)
    totalBouton.appendChild(boutonModifier)
    li.appendChild(totalBouton)

    let liste = document.getElementById("listedelaclasse")

    // Délai d'animation basé sur le nombre d'éléments actuels
    const index = liste.children.length
    li.style.animationDelay = `${index * 0.15}s`

    liste.appendChild(li)
    input.value = ""
    SauvegarderListe()
}
```

**Objectif**: Ajouter un nouveau nom à la liste.

**Processus**:
1. Récupère la valeur de l'input utilisateur
2. Valide que le nom n'est pas vide
3. Incrémente le compteur d'élèves
4. Normalise le nom avec `MettreEnMajuscule()`
5. Crée un nouvel élément `<li>` avec le nom
6. Crée deux boutons pour les actions (Supprimer et Modifier)
7. Attache les événements aux boutons
8. Ajoute le délai d'animation
9. Ajoute l'élément à la liste
10. Vide le champ input
11. **Sauvegarde la liste mis à jour dans localStorage**

---

### 6. **Initialisation au chargement de la page**

```javascript
document.addEventListener("DOMContentLoaded", ChargerListe)
```

**Objectif**: Exécuter la fonction `ChargerListe()` dès que le HTML est complètement chargé.

- `DOMContentLoaded` - Événement déclenché quand le DOM est prêt
- Cela garantit que la liste sauvegardée est restaurée automatiquement

---

## Flux d'utilisation

### Première visite:
1. La liste est vide
2. L'utilisateur ajoute des noms via `AjouterNom()`
3. Les noms sont sauvegardés dans `localStorage`

### Visite suivante:
1. L'événement `DOMContentLoaded` déclenche `ChargerListe()`
2. Les noms sauvegardés sont restaurés et affichés
3. L'utilisateur peut continuer à ajouter, modifier ou supprimer des noms

---

## Interactions utilisateur

| Action | Fonction | Résultat |
|--------|----------|----------|
| Saisir un nom et soumettre | `AjouterNom()` | Ajoute le nom à la liste et sauvegarde |
| Cliquer sur ❌ | Fonction anonyme du bouton | Supprime l'élément et sauvegarde |
| Cliquer sur ✏️ | Fonction anonyme du bouton | Opens prompt pour modifier, sauvegarde |

---

## Points clés de l'implémentation

1. **localStorage**: Persiste les données entre les sessions du navigateur
2. **JSON.stringify() / JSON.parse()**: Conversion entre objets et texte stockable
3. **Event Listeners**: Les boutons réagissent aux clics utilisateur
4. **DOM Manipulation**: Création dynamique d'éléments HTML
5. **Animation**: Délai progressif pour un effet visuel agréable
6. **Validation**: Vérification que les noms ne sont pas vides

---

## HTML requis

L'application suppose la présence de:
- Un champ `<input>` pour saisir les noms
- Un élément `<form>` pour le formulaire
- Un élément `<ul>` ou `<ol>` avec id=`listedelaclasse` pour afficher la liste
- Un élément avec id=`nombreEleve` pour afficher le compteur

Exemple structure HTML:
```html
<form>
    <input type="text" placeholder="Entrer un nom">
    <button type="submit">Ajouter</button>
</form>
<p>Nombre d'élèves: <span id="nombreEleve">0</span></p>
<ul id="listedelaclasse"></ul>
```

---

## Conclusion

Cette application démontre les concepts fondamentaux de JavaScript:
- Manipulation du DOM
- Gestion des événements
- Manipulation de tableaux
- Stockage local avec localStorage
- Création dynamique d'éléments HTML
- Validation de données utilisateur
