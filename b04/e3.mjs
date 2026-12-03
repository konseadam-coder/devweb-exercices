setTimeout(() => console.log('C'), 0);
Promise.resolve().then(() => console.log('B'));
console.log('A');