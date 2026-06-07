import fs from 'fs';

// Upload d'une image et retourne son URL publique
const uploadImage = async (req, res) => {
    try {
        if(!req.file) {
            return res.status(400).json({error: 'Aucun fichier reçu'});
        }

        // Construction de l'URl publique accessible frontend
        const imageUrl = `${req.protocol}://${req.get('host')}/uploads/${req.file.filename}`;

        res.json({url: imageUrl});
    }

    catch (error) {
        console.error('Erreur upload', error);
        res.status(500).json({error: 'Erreur serveur'});
    }
};

// Supprime une image du disque
const deleteImage = async (req, res) => {
    try {
        const {filename} = req.params;

        // Sécurité
        if (filename.includes('/') || filename.includes('..')) {
            return res.status(400).json({error: 'Nom de fichier invalide'});
        }

        const filePath = `uploads/${filename}`;

        if (fs.existsSync(filePath)) {
            fs.unlinkSync(filePath);
        }

        res.json({message: 'Image supprimée'});
    }

    catch (error) {
        console.error('Erreur suppression image', error);
        res.status(500).json({error: 'Erreur serveur'});
    }
};

export {uploadImage, deleteImage};