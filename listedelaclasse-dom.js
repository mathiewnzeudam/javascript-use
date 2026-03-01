// Ce script construit entièrement le contenu HTML au démarrage
// puis reprend exactement la logique de gestion de liste précédente.

// fonction utilitaire déjà utilisée
function MettreEnMajuscule (texte){
    texte = texte.trim().toLowerCase();
    return texte.at(0).toUpperCase() + texte.slice(1);
}

let nombreEleve = 0;

// localStorage functions (identiques aux précédentes)
function SauvegarderListe() {
    const liste = document.getElementById("listedelaclasse");
    const items = [];
    liste.querySelectorAll("li").forEach(li => {
        const nomElement = li.childNodes[0];
        if (nomElement) items.push(nomElement.textContent);
    });
    localStorage.setItem("listadelasse", JSON.stringify(items));
}

function ChargerListe() {
    const items = JSON.parse(localStorage.getItem("listadelasse") || "[]");
    const nombreEleveElement = document.getElementById("nombreEleve");
    nombreEleve = items.length;
    nombreEleveElement.textContent = nombreEleve;

    const liste = document.getElementById("listedelaclasse");
    items.forEach((nom, index) => {
        const li = document.createElement("li");
        li.textContent = nom;

        const boutonSupprimer = document.createElement("button");
        const boutonModifier  = document.createElement("button");
        const totalbouton     = document.createElement("article");
        boutonSupprimer.textContent = "❌";
        boutonModifier.textContent  = "✏️";
        boutonSupprimer.classList.add("boutonSupprimer");
        boutonModifier.classList.add("boutonModifier");

        boutonSupprimer.addEventListener("click", function(){
            li.remove();
            nombreEleve--;
            nombreEleveElement.textContent = nombreEleve;
            SauvegarderListe();
        });

        boutonModifier.addEventListener("click", function(){
            const nouveauNom = prompt("Entrer le mot à remplacer : " + li.textContent.slice(0, li.textContent.length - 3));
            if (nouveauNom && nouveauNom.trim() !== "") {
                li.textContent = MettreEnMajuscule(nouveauNom);
                totalbouton.appendChild(boutonSupprimer);
                totalbouton.appendChild(boutonModifier);
                li.appendChild(totalbouton);
                SauvegarderListe();
            }
        });

        totalbouton.appendChild(boutonSupprimer);
        totalbouton.appendChild(boutonModifier);
        li.appendChild(totalbouton);

        li.style.animationDelay = `${index * 0.15}s`;
        liste.appendChild(li);
    });
}

function AjouterNom(){
    const input = document.getElementById("nom");
    let nom = input.value;
    if (nom.trim() === "") { alert("Veuillez entrer un nom valide"); return; }

    const nombreEleveElement = document.getElementById("nombreEleve");
    nombreEleve++;
    nombreEleveElement.textContent = nombreEleve;

    nom = MettreEnMajuscule(nom);
    const li = document.createElement("li");
    li.textContent = nom;

    const boutonSupprimer = document.createElement("button");
    const boutonModifier = document.createElement("button");
    const totalbouton = document.createElement("article");
    boutonSupprimer.textContent = "❌";
    boutonModifier.textContent = "✏️";
    boutonSupprimer.classList.add("boutonSupprimer");
    boutonModifier.classList.add("boutonModifier");

    boutonSupprimer.addEventListener("click", function(){
        li.remove();
        nombreEleve--;
        nombreEleveElement.textContent = nombreEleve;
        SauvegarderListe();
    });

    boutonModifier.addEventListener("click", function(){
        const nouveauNom = prompt("Entrer le mot à remplacer : " + li.textContent.slice(0, li.textContent.length - 3));
        if (nouveauNom && nouveauNom.trim() !== "") {
            li.textContent = MettreEnMajuscule(nouveauNom);
            totalbouton.appendChild(boutonSupprimer);
            totalbouton.appendChild(boutonModifier);
            li.appendChild(totalbouton);
            SauvegarderListe();
        }
    });

    totalbouton.appendChild(boutonSupprimer);
    totalbouton.appendChild(boutonModifier);
    li.appendChild(totalbouton);

    const liste = document.getElementById("listedelaclasse");
    const index = liste.children.length;
    li.style.animationDelay = `${index * 0.15}s`;

    liste.appendChild(li);
    input.value = "";
    SauvegarderListe();
}

// construction complète de l'interface
function ConstruireInterface() {
    const h1 = document.createElement("h1");
    h1.textContent = "liste de la salle";

    const compteur = document.createElement("div");
    compteur.innerHTML = "le nombre d'eleve est : <span id=\"nombreEleve\">0</span>";

    const form = document.createElement("form");
    form.className = "container";

    const input = document.createElement("input");
    input.type = "text";
    input.id = "nom";
    input.name = "nom";
    input.placeholder = "entrer quelque chose";

    const bouton = document.createElement("button");
    bouton.className = "bouton";
    bouton.textContent = "ajouter";
    bouton.addEventListener("click", function(e){
        e.preventDefault();
        AjouterNom();
    });

    form.appendChild(input);
    form.appendChild(bouton);

    const liste = document.createElement("ul");
    liste.id = "listedelaclasse";

    document.body.appendChild(h1);
    document.body.appendChild(compteur);
    document.body.appendChild(form);
    document.body.appendChild(liste);
}

// initialisation
document.addEventListener("DOMContentLoaded", function(){
    ConstruireInterface();
    ChargerListe();
});