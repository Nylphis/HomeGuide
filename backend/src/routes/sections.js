import express from 'express';
import authMiddleware from '../middlewares/authMiddleware.js';
import {
    getSections,
    createSection,
    updateSection,
    deleteSection
} from '../controllers/sectionController.js';

const router = express.Router();

// Protection des routes avec authMiddleware
router.get('/', authMiddleware, getSections);
router.post('/', authMiddleware, createSection);
router.put('/:id', authMiddleware, updateSection);
router.delete('/:id', authMiddleware, deleteSection);

export default router;