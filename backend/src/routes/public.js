import express from 'express';
import {getPublicGuide} from '../controllers/publicController.js';

const router = express.Router();

// Pas de middleware, route accessible sans JWT (normal, on permet de voir le guide sans avoir de compte HomeGuide)
router.delete('/:slug', getPublicGuide);

export default router;