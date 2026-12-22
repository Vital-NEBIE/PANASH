//selection des elements de la page
let boutons_Ajouter = document.querySelectorAll(".boutton");


let vartotal = document.getElementById('total');
const compteur = document.getElementById('compteur');

let boutons_Categories = document.querySelectorAll(".filtre");
let produits = document.querySelectorAll(".produit");
//ajout d'un produit au panier
let search = document.getElementById('rechercher');
boutons_Ajouter.forEach(function (but) {
    but.addEventListener('click', function () {
        let carte = but.closest(".produit");
        let nom = carte.querySelector('h3').textContent;
        let prix = Number(carte.dataset.prix);

        let existant = panier.find(function (article) {
            return article.nom === nom;


        });
        if (existant) {
            existant.quantite = existant.quantite + 1;
        }
        else {
            let tab = { nom: nom, prix: prix, quantite: 1 };
            panier.push(tab);

        }
        afficher_panier();
        afficher_toast('produit ajouté au panier');
        
    })
})
//panier : donnees et affichage
let listpan = document.getElementById('liste_panier');
let panier = JSON.parse(localStorage.getItem('panier')) || [];
function afficher_panier() {
    listpan.textContent = "";
    let total = 0;
    let nbarticles = 0;
    panier.forEach(function (article, indice) {
        let liste = document.createElement('li');
        let nomspan = document.createElement('span');
        nomspan.textContent = article.nom;
        nomspan.classList.add('nom');
        let sous = document.createElement('button');
        sous.textContent = '-';
        sous.classList.add('btn-qte');
        liste.appendChild(sous);
        sous.addEventListener('click', function () {
            if (article.quantite > 1) {
                article.quantite = article.quantite - 1;

            }
            else {
                panier.splice(indice, 1);
            }
            afficher_panier();
        })
         let comp = document.createElement('span');
        comp.textContent = article.quantite;
        liste.appendChild(comp);
         let ajout = document.createElement('button');
        ajout.textContent = '+';
        ajout.classList.add('btn-qte');
        liste.appendChild(ajout);
        ajout.addEventListener('click', function () {
            article.quantite = article.quantite + 1;
            afficher_panier();
        })
         let prixspan = document.createElement('span');
        prixspan.textContent = (article.prix * article.quantite) + ' FCFA';
        prixspan.classList.add('prix-linge');

        let supp = document.createElement('button');
        supp.textContent = 'supprimer';
        supp.classList.add('supprimer');
        liste.appendChild(supp);
        supp.addEventListener('click', function () {
            panier.splice(indice, 1);
            afficher_panier();
        })
        nbarticles = nbarticles + article.quantite;

        
        
        liste.appendChild(nomspan);
        liste.appendChild(sous);
        liste.appendChild(comp);
        liste.appendChild(ajout);
        liste.appendChild(prixspan);
        liste.appendChild(supp);
        listpan.appendChild(liste);
        total = total + (article.prix * article.quantite);
        
       
       

        
    })


    vartotal.textContent = total;
    compteur.textContent = nbarticles;
    localStorage.setItem('panier', JSON.stringify(panier));
}
//vider le panier
let bntvider = document.getElementById('vider');
bntvider.addEventListener('click', function () {
    panier.length = 0;
    afficher_panier();
})
afficher_panier();
let btncommander = document.getElementById('commander');
btncommander.addEventListener('click', function(){
    if(panier.length===0){
        console.log('votre panier est vide');
        return;
    }
    let message = 'Bonjour je souhaite commander :\n';
    let totalcommande = 0;
    panier.forEach(function(argent){
        let prixligne = argent.prix * argent.quantite;
        message = message + argent.quantite + ' x ' + argent.nom + ' - ' + prixligne + ' FCFA\n';
        totalcommande = totalcommande + prixligne;

    })
    message = message + '\nTotal: ' + totalcommande + ' FCFA ';
    const numero = 22675807039;
    const lien = 'https://wa.me/' + numero + '?text=' + encodeURIComponent(message);
    window.open(lien, '_blank');
})
boutons_Categories.forEach(function(bouton_categorie){
    
    bouton_categorie.addEventListener('click', function(){
        let choix = bouton_categorie.dataset.filtre;

        produits.forEach(function(produit){
            if(choix === 'tout' || produit.dataset.categorie ===  choix){
                produit.style.display = '';
            }
            else{
                produit.style.display = 'none';
            }
        })
        boutons_Categories.forEach(function(autre_bouton){
            autre_bouton.classList.remove('actif');

        })
        bouton_categorie.classList.add('actif');

    })

})
search.addEventListener('input', function(){
    let texte = search.value.toLowerCase();
    produits.forEach(function(rech){
        let name = rech.querySelector('h3').textContent.toLowerCase();
        if(name.includes(texte)){
            rech.style.display = '';
        }
        else{
            rech.style.display = 'none';
        }
        
    })
})
//filtre par categorie et recherche
let categorieactive = 'tout';
let texterecherche = '';
function afficher_filtre(){
    produits.forEach(function(carte){
        let nom = carte.querySelector('h3').textContent.toLowerCase();
        let bonnecategorie = categorieactive === 'tout' || carte.dataset.categorie  === categorieactive;
        let bonnom = nom.includes(texterecherche);
        if(bonnecategorie && bonnom){
            carte.style.display = '';
        }
        else{
            carte.style.display = 'none';
        }

    })
}
boutons_Categories.forEach(function(bouton_categorie){
    bouton_categorie.addEventListener('click', function(){
        categorieactive = bouton_categorie.dataset.filtre;
        boutons_Categories.forEach(function(autre){
            autre.classList.remove('actif');

        })
        bouton_categorie.classList.add('actif');
        afficher_filtre();
    })
})
//tri par pri
search.addEventListener('input', function(){
    texterecherche = search.value.toLowerCase();
    afficher_filtre();
})
let selecttri = document.getElementById('tri');
let catalog = document.getElementById('catalogue');
let ordre_initial = Array.from('produits');
selecttri.addEventListener('change', function(){
let choix = selecttri.value;
let liste = Array.from(produits);

if(choix === 'croissant'){
    liste.sort(function(a, b){
        return Number(a.dataset.prix) - Number(b.dataset.prix);
    })
}
else if(choix === 'decroissant'){
    liste.sort(function(a, b){
        return Number(b.dataset.prix) - Number(a.dataset.prix);
    })
}
else{
    liste = ordre_initial;
}
liste.forEach(function(sec_produit){
    catalog.appendChild(sec_produit);

})
})
//notification(toast)
function afficher_toast(texte){
    let toast = document.createElement('div');
    toast.classList.add('toast');
    toast.textContent = texte;
    document.body.appendChild(toast);

    setTimeout(function(){
        toast.remove();
    }, 2000);
}
//menu burger
const burger = document.getElementById('burger');
const menu = document.getElementById('menu');

burger.addEventListener('click', function(){
    menu.classList.toggle('ouvert');
});
const tiroir = document.getElementById('panier');
const fond = document.getElementById('fond');
const lienpanier = document.getElementById('lien-panier');
const fermer = document.getElementById('fermer');
const men_u = document.getElementById('men_u');

function ouvrir_panier() {
    menu.classList.remove('ouvert');
    tiroir.classList.add('ouvert');
    fond.classList.add('ouvert');
}

function fermer_panier() {
    tiroir.classList.remove('ouvert');
    fond.classList.remove('ouvert');
}

lienpanier.addEventListener('click', function (event) {
    event.preventDefault();
    ouvrir_panier();
});

fermer.addEventListener('click', fermer_panier);
fond.addEventListener('click', fermer_panier);

document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape') {
        fermer_panier();
    }
});
