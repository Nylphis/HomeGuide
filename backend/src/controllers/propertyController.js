import prisma from "../prismaClient.js";

// Récupère la propriété du propriétaire connecté
const getProperty = async (req, res) => {
    try {
        const property = await prisma.property.findUnique({
            where: {userId: req.userId}
        });

        if(!property) {
            return res.status(404).json({error: 'Propriété introuvable'});
        }

        res.json({ property })
    }
    catch (error) {
        return res.status(500).json({error: 'Erreur serveur'});
    }
};

// Créer la propriété du propriétaire connecté
const createProperty = async (req, res) => {
    try {
        const { name, description, slug } = req.body;

        // Check s'il existe déjà une propriété
        const existingProperty = await prisma.property.findUnique({
            where: {userId: req.userId}
        });

        if(existingProperty) {
            return res.status(400).json({error: 'Vous avez déjà une propriété'});
        }

        // Vérifier que le slug n'est pas déjà pris
        const existingSlug = await prisma.property.findUnique({
            where: {slug}
        });

        if (existingSlug) {
            return res.status(400).json({error: 'Ce slug est déjà utilisé'});
        }
        
        // Ajout de la propriété
        const property = await prisma.property.create({
            data: {
                name,
                description,
                slug,
                userId: req.userId
            }
        });

        res.status(201).json({ property });
    }
    catch (error) {
        return res.status(500).json({error: 'Erreur serveur'});
    }
};

// Modifier la propriété du propriétaire connecté
const updateProperty = async (req, res) => {
    try {
        const { name, description, slug } = req.body;

        const property = await prisma.property.findUnique({
            where: {userId: req.userId}
        });

        if(!property) {
            return res.status(404).json({error: 'Propriété introuvable'});
        }

        const updated = await prisma.property.update({
            where: {userId: req.userId},
            data: {name, description, slug}
        });

        req.json({property: updated})
    }
    catch (error) {
        return res.status(500).json({error: 'Erreur serveur'});
    }
};

// Supprimer la propriété du propriétaire connecté
const deleteProperty = async (req, res) => {
    try {
        const property = await prisma.property.findUnique({
            where: {userId: req.userId}
        });

        if(!property) {
            return res.status(404).json({error: 'Propriété introuvable'});
        }

        // Supprime la propriété (et ses sections)
        await prisma.property.delete({
            where: {userId: req.userId}
        });

        res.json({message: "Propriété supprimée"});
    }

    catch (error) {
        return res.status(500).json({error: 'Erreur serveur'});
    }
};

export { getProperty, createProperty, updateProperty, deleteProperty};