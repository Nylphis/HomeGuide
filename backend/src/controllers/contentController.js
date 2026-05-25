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
            where: {sectionId: parseInt(sectionId)},
            orderBy: {order: 'asc'}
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
        const {
            titleEn,
            titleFr,
            descEn,
            descFr,
            address,
            phone,
            note,
            isPriority,
            order
        } = req.body;

        // titleEn est obligatoire
        if (!titleEn) {
            return res.status(400).json({error: 'Le titre en anglais est obligatoire'});
        }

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

        const content = await prisma.content.create({
            data: {
                titleEn,
                titleFr:    titleFr     || null,
                descEn:     descEn      || null,
                descFr:     descFr      || null,
                address:    address     || null,
                phone:      phone       || null,
                note:       note        || null,
                isPriority: isPriority  ?? false,
                order:      order       ?? 0,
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
        const {
            titleEn,
            titleFr,
            descEn,
            descFr,
            address,
            phone,
            note,
            isPriority,
            order
        } = req.body;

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

        // Récupérer le content existant pour préserver les champs vides / non fournis
        const existing = await prisma.content.findFirst({
            where: {
                id: parseInt(contentId),
                sectionId: parseInt(sectionId)
            }
        });

        if (!existing) {
            return res.status(404).json({error: 'Contenu introuvable'});
        }

        const updated = await prisma.content.update({
            where: {id: parseInt(contentId)},
            data: {
                titleEn:    titleEn     ?? existing.titleEn,
                titleFr:    titleFr     ?? existing.titleFr,
                descEn:     descEn      ?? existing.descEn,
                descFr:     descFr      ?? existing.descFr,
                address:    address     ?? existing.address,
                phone:      phone       ?? existing.phone,
                note:       note        ?? existing.note,
                isPriority: isPriority  ?? existing.isPriority,
                order:      order       ?? existing.order
            }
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