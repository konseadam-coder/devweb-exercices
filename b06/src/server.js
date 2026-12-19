import app from './app.js';

const PORT = process.env.PORT || 3000;

app.listen(PORT, (erreur) => {
  if (erreur) {
    console.error(`Impossible de démarrer le serveur : ${erreur.message}`);
    process.exit(1);
  }

  console.log(`API Sotrama démarrée sur http://localhost:${PORT}`);
});