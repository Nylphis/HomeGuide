import prisma from "../prismaClient.js";

// Récupère toutes les sections d'une propriété
const getSections = async (req, res) => {
    try {
        const sections = await prisma.section.findMany({
            where: {
                property: {userId: req.userId},
                parentId: null}, // Ne récupère que les sections principales
            orderBy: {order: 'asc'},
            include: {
                contents: true,
                children: { // Inclue les sous-sections
                    orderBy: {order: 'asc'},
                    include: {
                        contents: true // Contenu des sous-sections
                    }
                }
            }
        });

        res.json({ sections })
    }

    catch (error) {
        return res.status(500).json({error: 'Erreur serveur'});
    }
};

// Créé une section
const createSection = async (req, res) => {
    try {
        const { title, order, parentId } = req.body;

        // Récupère la propriété du priopriétaire connecté
        const property = await prisma.property.findUnique({
            where: {userId: req.userId}
        });

        if (!property){
            return res.status(404).json({error: 'Propriété introuvable'});
        }

        if(parentId) {
            const parentSection = await prisma.section.findFirst({
                where: {
                    id: parseInt(parentId),
                    property: {userId: req.userId}
                }
            });

            if (!parentSection) {
                return res.status(404).json({error: 'Section parente introuvable'})
            }
        }

        const section = await prisma.section.create({
            data: {
                title, 
                order: order || 0,
                parentId: parentId ? parseInt(parentId) : null,
                propertyId: property.id
            }
        });

        res.status(201).json({ section });
    }

    catch (error) {
        res.status(500).json({error: 'Erreur serveur'});
    }
};

// Modifier une section
const updateSection = async (req, res) => {
    try {
        const {id} = req.params;
        const {title, order} = req.body;

        // Check si la section appartient bien à ce propriétaire
        const section = await prisma.section.findFirst({
            where: {
                id: parseInt(id),
                property: {userId : req.userId}
            }
        });

        if (!section) {
            return res.status(404).json({error: 'Section introuvable'});
        }

        const updated = await prisma.section.update({
            where: {id : parseInt(id)},
            data: {title, order}
        });

        res.json({section : updated});
    }

    catch (error) {
        return res.status(500).json({error: 'Erreur serveur'});
    }
};

// Supprimer une section
const deleteSection = async (req, res) => {
    try {
        const {id} = req.params;

        // Vérifier que la section appartient bien à ce propriétaire
        const section = await prisma.section.findFirst({
            where : {
                id : parseInt(id),
                property: {userId: req.userId}
            }
        });

        if (!section) {
            return res.status(404).json({error: 'Section introuvable'});
        }

        await prisma.section.delete({
            where: {id: parseInt(id)}
        });

        res.json({message: "Section supprimée"});
    }

    catch (error) {
        return res.status(500).json({error: 'Erreur serveur'});
    }
};

export { getSections, createSection, updateSection, deleteSection };