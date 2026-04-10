import express from 'express';
import authMiddleware from '../middlewares/authMiddleware.js';
import {
    getContents,
    createContent,
    updateContent,
    deleteContent
} from '../controllers/contentController.js';

const router = express.Router({ mergeParams: true });

// Protection des routes avec authMiddleware
router.get('/', authMiddleware, getContents);
router.post('/', authMiddleware, createContent);
router.put('/:contentId', authMiddleware, updateContent);
router.delete('/:contentId', authMiddleware, deleteContent);

export default router;