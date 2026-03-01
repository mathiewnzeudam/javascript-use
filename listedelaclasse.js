
function MettreEnMajuscule (texte){
    texte = texte.trim().toLowerCase()
    return texte.at(0).toUpperCase() + texte.slice(1)
}

     let nombreEleve = 0

// localStorage functions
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

function ChargerListe() {
    const items = JSON.parse(localStorage.getItem("listadelasse") || "[]")
    const nombreEleveElement = document.getElementById("nombreEleve")
    nombreEleve = items.length
    nombreEleveElement.textContent = nombreEleve
    
    const liste = document.getElementById("listedelaclasse")
    items.forEach((nom, index) => {
        const li = document.createElement("li")
        li.textContent = nom
        
        const boutonSupprimer = document.createElement("button")
        const boutonModifier = document.createElement("bouton")
        const totalbouton = document.createElement("article")
        boutonSupprimer.textContent = "❌"
        boutonModifier.textContent = "✏️"
        boutonSupprimer.classList.add("boutonSupprimer")
        boutonModifier.classList.add("boutonModifier")
        
        boutonSupprimer.addEventListener("click", function(){
            li.remove()
            nombreEleve--
            nombreEleveElement.textContent = nombreEleve
            SauvegarderListe()
        })
        
        boutonModifier.addEventListener("click", function(){
            const nouveauNom = prompt("entrer le mot a remplacer "+ li.textContent.slice(0 , li.textContent.length - 3) )
            if (nouveauNom && nouveauNom.trim() !== "") {
                li.textContent =  nouveauNom.at(0).toUpperCase() + nouveauNom.slice(1)
                totalbouton.appendChild(boutonSupprimer)
                totalbouton.appendChild(boutonModifier)
                li.appendChild(totalbouton)
                SauvegarderListe()
            }
        })
        
        totalbouton.appendChild(boutonSupprimer)
        totalbouton.appendChild(boutonModifier)
        li.appendChild(totalbouton)
        
        li.style.animationDelay = `${index * 0.15}s`
        liste.appendChild(li)
    })
}

function AjouterNom(){
    
let input = document.querySelector("input")
let nom = input.value
if (nom.trim() === "") {
    alert("Veuillez entrer un nom valide");
      return; 
}
const nombreEleveElement = document.getElementById("nombreEleve");
nombreEleve++;
    nombreEleveElement.textContent = nombreEleve;   



const form = document.querySelector("form");
 form.addEventListener("submit", function(event){
    event.preventDefault()
    
 })
nom = MettreEnMajuscule(nom)
let li = document.createElement("li")
li.textContent = nom



let boutonSupprimer = document.createElement("button")
let boutonModifier = document.createElement("bouton")
let totalbouton = document.createElement("article")
boutonSupprimer.textContent = "❌"
boutonModifier.textContent = "✏️"
boutonSupprimer.classList.add("boutonSupprimer")
boutonModifier.classList.add("boutonModifier")
boutonSupprimer.addEventListener("click", function(){
   
    li.remove()
      nombreEleve--;

    nombreEleveElement.textContent = nombreEleve;
    console.log(nombreEleve   );
    SauvegarderListe()
    

})
boutonModifier.addEventListener("click" , function(event){
 const nouveauNom = prompt("entrer le mot a remplacer "+ li.textContent.slice(0 , li.textContent.length - 3) )
 if (nouveauNom && nouveauNom.trim() !== "") {
    li.textContent =  nouveauNom.at(0).toUpperCase() + nouveauNom.slice(1)
    totalbouton.appendChild(boutonSupprimer)
    totalbouton.appendChild(boutonModifier)
    li.appendChild(totalbouton)
    nom = MettreEnMajuscule(nom)
    SauvegarderListe()
 }
})
totalbouton.appendChild(boutonSupprimer)
totalbouton.appendChild(boutonModifier)
li.appendChild(totalbouton)

let liste = document.getElementById("listedelaclasse")

// compute delay based on current number of items (0-based index)
const index = liste.children.length;
// li.style.animationDelay = `${index * 0.15}s`;

liste.appendChild(li)
input.value = ""
SauvegarderListe()
}

// Load list on page load
document.addEventListener("DOMContentLoaded", ChargerListe)
