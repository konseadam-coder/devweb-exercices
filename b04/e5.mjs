const attendre = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function principal() {
    console.log('Début');
    await attendre(500);
    console.log('Après 500 ms');
}
principal();
console.log('Fin du fichier');