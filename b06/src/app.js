import express from 'express';

const app = express();

app.use(express.json());

app.use((req, res, next) => {
  console.log(`${req.method} ${req.url}`);
  next();
});

//Ajout de quatre ligne de sotrama
const lignes = [
  {
    id: 1,
    depart: 'Hamdallaye',
    arrivee: 'Grand Marché',
    tarif: 300
  },
  {
    id: 2,
    depart: 'Badalabougou',
    arrivee: 'Magnambougou',
    tarif: 300
  },
  {
    id: 3,
    depart: 'Kalaban-Coura',
    arrivee: 'Centre-ville',
    tarif: 400
  },
  {
    id: 4,
    depart: 'Lafiabougou',
    arrivee: 'Sogoniko',
    tarif: 350
  }
];

const signalements = [];


app.get('/api/lignes', (req, res) => {
  const { quartier } = req.query;

  if (!quartier) {
    return res.status(200).json(lignes);
  }

  const recherche = quartier.toLowerCase();

  const resultat = lignes.filter((ligne) => {
    return (
      ligne.depart.toLowerCase().includes(recherche) ||
      ligne.arrivee.toLowerCase().includes(recherche)
    );
  });

  res.status(200).json(resultat);
});

//Ajout d'une nouvelle route
app.get('/api/lignes/:id', (req, res) => {
  const id = Number(req.params.id);
  const ligne = lignes.find((ligne) => ligne.id === id);

  if (!ligne) {
    return res.status(404).json({
      erreur: 'Ligne introuvable'
    });
  }

  res.status(200).json(ligne);
});

app.post('/api/signalements', (req, res) => {
  const { ligneId, message } = req.body;

  if (ligneId === undefined || !message) {
    return res.status(400).json({
      erreur: 'ligneId et message sont obligatoires'
    });
  }

  const nouveauSignalement = {
    id: signalements.length + 1,
    ligneId,
    message,
    date: new Date().toISOString()
  };

  signalements.push(nouveauSignalement);

  res.status(201).json(nouveauSignalement);
});

app.get('/api/signalements', (req, res) => {
  res.status(200).json(signalements);
});

app.use((req, res) => {
  res.status(404).json({
    erreur: `Route ${req.method} ${req.url} introuvable`
  });
});

export default app;