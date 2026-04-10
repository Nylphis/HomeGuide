import jwt from 'jsonwebtoken';

const authMiddleware = (req, res, next) => {
    try {
        // Récupérer le toker dans le header de la requête
        const authHeader = req.headers.authorization;

        if (!authHeader || !authHeader.startsWith('Bearer')) {
            return res.status(401).json({error: 'Token manquant'});
        }

        // Extraire le token
        const token = authHeader.split(' ')[1];
    
        // Vérifier et décoder le token
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        // Ajouter les infos de l'utilisateur à la requête
        req.userId = decoded.userId;

        // Route suivante
        next();
    }

    catch (error) {
        return res.status(401).json({error: 'Token invalide'});
    }
};

export default authMiddleware;