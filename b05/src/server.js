import http from 'node:http';
const PORT = 3000;

const server = http.createServer((req, res) => {
    console.log(`Requête reçue : ${req.method} ${req.url}`);
    if (req.method === 'GET' && req.url === '/') {
        res.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8' });
        res.end('I ni ce ! Bienvenue sur SuguAPI');
    }   else if (req.method === 'GET' && req.url === '/produits') {
        const produits = [{ id: 1, nom: 'Riz brisé 25 kg', prix: 17500 }];
        res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
        res.end(JSON.stringify(produits));
    }   else {
        res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
        res.end('Page introuvable');
    }
});
server.listen(PORT, () => console.log(`Serveur démarré sur http://localhost:${PORT}`));