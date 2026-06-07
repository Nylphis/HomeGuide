import express from 'express';
import {uploadImage, deleteImage} from '../controllers/uploadController.js';
import authMiddleware from '../middlewares/authMiddleware.js';
import upload from '../middlewares/uploadMiddleware.js';

const router = express.Router();

// Upload protégé par le JWT
router.post('/', authMiddleware, upload.single('image'), uploadImage);
router.delete('/:filename', authMiddleware, deleteImage);

export default router;