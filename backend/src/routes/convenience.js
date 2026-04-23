import express from 'express';
import authMiddleware from '../middlewares/authMiddleware.js';
import {
    getConveniences,
    upsertConvenience,
    deleteConvenience
} from '../controllers/convenienceController.js';

const router = express.Router();

router.get('/', authMiddleware, getConveniences);
router.post('/', authMiddleware, upsertConvenience); // Create ou update
router.delete('/:id', authMiddleware, deleteConvenience);

export default router;