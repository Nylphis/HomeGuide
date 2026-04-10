import prisma from "../prismaClient.js";

// Récupérer le contenu d'une section
const getContents = async (req, res) => {
    try {
        const { sectionId } = req.params;

        // Vérifier que la section appartient bien à ce propriétaire
        const section = await prisma.section.findFirst({
            where: {
                id: parseInt(sectionId),
                property: {userId: req.userId}
            }
        });

        if (!section) {
            return res.status(404).json({error: 'Section introuvable'});
        }

        const contents = await prisma.content.findMany({
            where: {sectionId: parseInt(sectionId)}
        });

        res.json({contents});
    }

    catch (error) {
        console.error(error);
        res.status(500).json({error: 'Erreur serveur'});
    }
};

// Créer un contenu dans une section
const createContent = async (req, res) => {
    try {
        const { sectionId } = req.params;
        const { body, lang } = req.body;

        // Vérifier que la section appartient bien à ce propriétaire
        const section = await prisma.section.findFirst({
            where: {
                id: parseInt(sectionId),
                property: {userId: req.userId}
            }
        });

        if (!section) {
            return res.status(404).json({error: 'Section introuvable'});
        }

        // Vérifier que la langue est valide
        if (!['fr', 'en'].includes(lang)) {
            return res.status(400).json({error: 'Langue invalide, utilisez fr ou en'})
        }

        // Vérifier qu'il n'y a pas déjà un contenu dans cette langue pour cette section
        const existingContent = await prisma.content.findFirst({
            where: {
                sectionId: parseInt(sectionId),
                lang
            }
        });

        if (existingContent) {
            return res.status(400).json({error: `Contenu en ${lang} déjà existant pour cette section`});
        }

        const content = await prisma.content.create({
            data: {
                body,
                lang,
                sectionId: parseInt(sectionId)
            }
        });

        res.status(201).json({content});
    }

    catch (error) {
        console.error(error);
        res.status(500).json({error: 'Erreur serveur'});
    }
};

const updateContent = async (req, res) => {
    try {
        const { sectionId, contentId } = req.params;
        const { body } = req.body;

        // Vérifier que la section appartient bien à ce propriétaire
        const section = await prisma.section.findFirst({
            where: {
                id: parseInt(sectionId),
                property: {userId: req.userId}
            }
        });

        if (!section) {
            return res.status(404).json({error: 'Section introuvable'});
        }

        const updated = await prisma.content.update({
            where: {id: parseInt(contentId)},
            data: {body}
        });

        res.json({content: updated});
    }

    catch (error) {
        console.error(error);
        res.status(500).json({error: 'Erreur serveur'});
    }
};

const deleteContent = async (req, res) => {
    try {
        const { sectionId, contentId } = req.params;
        
        // Vérifier que la section appartient bien à ce propriétaire
        const section = await prisma.section.findFirst({
            where: {
                id: parseInt(sectionId),
                property: {userId: req.userId}
            }
        });

        if (!section) {
            return res.status(404).json({error: 'Section introuvable'});
        }

        await prisma.content.delete({
            where: {id: parseInt(contentId)}
        });

        res.json({message: 'Contenu supprimé'});
    }

    catch (error) {
        console.error(error);
        res.status(500).json({error: 'Erreur serveur'});
    }
};

export { getContents, createContent, updateContent, deleteContent };