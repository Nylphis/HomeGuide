import express from 'express';
import authMiddleware from '../middlewares/authMiddleware.js';
import {
    getProperty,
    createProperty,
    updateProperty,
    deleteProperty
} from '../controllers/propertyController.js';

const router = express.Router();

// Protection des routes avec authMiddleware
router.get('/', authMiddleware, getProperty);
router.post('/', authMiddleware, createProperty);
router.put('/', authMiddleware, updateProperty);
router.delete('/', authMiddleware, deleteProperty);

export default router;