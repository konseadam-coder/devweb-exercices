async function afficher() {
console.log('B');
await null;
console.log('D');
}
console.log('A');
afficher();
console.log('C');