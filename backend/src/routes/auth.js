// Chargement des dépendances
import express from 'express';
import { register, login, deleteAccount } from '../controllers/authController.js'; // on vient chercher les exports
import authMiddleware from '../middlewares/authMiddleware.js';

const router = express.Router();

// Création des pages register et login
router.post('/register', register);
router.post('/login', login);

// Suppression d'un compte
router.delete('/account', authMiddleware, deleteAccount);

// Partage de cet instance avec les autres fichiers (pas de duplicatas)
export default router;