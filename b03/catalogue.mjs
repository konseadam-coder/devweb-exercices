// b03/catalogue.mjs - le catalogue de la boutique Sugu Fanga

export const produits = [ 
    {id: 1, nom: 'Riz brizé 25 kg', prix: 17500, stock: 12},
    {id: 2, nom: 'Mil 1 kg', prix: 500, stock: 80},
    {id: 3, nom: 'Huile d\'arachide 5 L', prix: 6500, stock: 0},
    {id: 4, nom: 'Sucre 1 kg', prix: 900, stock: 45},
    {id: 5, nom: 'Thé vert 250 g', prix: 1250, stock: 30},
    {id: 6, nom: 'Savon', prix: 250, stock: 0},
]

/*console.log(produits.map((p) => p.prix))
console.log(produits.filter((p) => p.prix < 1000))
console.log(produits.reduce((total, p) => total + p.prix, 0))
console.log(produits.find((p) => p.prix === 17500 && p.id === 1 )) 

const produit = {id: 1, nom: "DELL XPS 13 PLUS", prix: 500000, stock: 5};
const {nom, prix} = produit;
const {id, stock} = produit;
console.log(nom, prix);
console.log( id, stock);
const [premier, deuxieme] = ['Bamako', 'Ségou', 'Mopti']
console.log(deuxieme) */

//1 - Céer catalogue.mjs avec 6 produits (nom, prix, stock) FAIT !

//2 - Affichage de la liste des noms avec map
produits.map((p) => p.nom)

//3 - Affichage des produits en rupture de stock (stock à 0) avec filter
produits.filter((p) => p.stock === 0)

//4 - Trouver le savon avec find
produits.find((p) => p.id === 6);

//5 - Calculer la valeur du stock avec reduce
produits.reduce((cumule, p) => cumule + p.prix*p.stock, 0);

//6 - Exporter les fonctions, importez-les dans index.mjs
export const nomProduits = (nom) => nom.map((p) => p.nom);
export const rupture_de_stock_produit = (rupture) => rupture.filter((p) => p.stock < 1);
export const trouverSavon = (trouver) => trouver.find((p) => p.id === 6);
export const valeurStock = (cumule) => cumule.reduce((cumule, p) => cumule + p.prix*p.stock,0);




