// Chargement des dépendances
const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');

// Chargement des variables d'environnement
dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middlewares globaux
app.use(cors()); // autorise les requêtes de React
app.use(express.json()); // permet à Express de lire le JSON envoyé par React

// Route de test pour vérifier que le serveur tourne, sera à l'adresse "http[...]/api/health"
app.get('/api/health', (req, res) => {
    res.json({status: 'ok', message: 'HomeGuide API is running'})
});

// Démarrage du serveur sur le port 3000
app.listen(PORT, () => {
    console.log(`Serveur démarré sur le port ${PORT}`)
});