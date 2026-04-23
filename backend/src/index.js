// Chargement des dépendances
import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import authRoutes from './routes/auth.js';
import propertyRoutes from './routes/property.js';
import sectionRoutes from './routes/sections.js';
import contentRoutes from './routes/content.js';
import convenienceRoutes from './routes/convenience.js';
import publicRoutes from './routes/public.js';

// Chargement des variables d'environnement
dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middlewares globaux
app.use(cors()); // autorise les requêtes de React
app.use(express.json()); // permet à Express de lire le JSON envoyé par React

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/property', propertyRoutes);
app.use('/api/sections', sectionRoutes);
app.use('/api/sections/:sectionId/content', contentRoutes);
app.use('/api/conveniences', convenienceRoutes);

// Route public, pas d'authentification
app.use('/api/public', publicRoutes);

// Route de test pour vérifier que le serveur tourne, sera à l'adresse "http[...]/api/health"
app.get('/api/health', (req, res) => {
    res.json({status: 'ok', message: 'HomeGuide API is running'});
});

// Démarrage du serveur sur le port 3000
app.listen(PORT, () => {
    console.log(`Serveur démarré sur le port ${PORT}`);
});