import prisma from "../prismaClient.js";

// Récupère toutes les sections d'une propriété
const getSections = async (req, res) => {
    try {
        const { category } = req.query;

        // Valeurs acceptées, on rejette les valeurs inconnues
        const validCategories = ['ROOM', 'ACCESS', 'ACTIVITY'];

        // Construction du filtre (category est optionnel)
        const categoryFilter= category && validCategories.includes(category) ? {category} : {};

        const sections = await prisma.section.findMany({
            where: {
                property: {userId: req.userId},
                parentId: null, // Ne récupère que les sections principales
                ...categoryFilter
            },
            orderBy: {rank: 'asc'},
            include: {
                contents: true,
                children: { // Inclue les sous-sections
                    orderBy: {rank: 'asc'},
                    include: {contents: true} // Contenu des sous-sections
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
        const {
            titleEn,
            titleFr,
            category,
            roomType,
            isPriority,
            rank,
            photoUrl,
            parentId
        } = req.body;

        if (!titleEn) {
            return res.status(400).json({error: 'Le titre en anglais est obligatoire'});
        }

        // Validation de category
        const validCategories = ['ROOM', 'ACCESS', 'ACTIVITY'];
        const sectionCategory = category && validCategories.includes(category) ? category : 'ROOM'; // ROOM par défaut

        // Récupère la propriété du priopriétaire connecté
        const property = await prisma.property.findUnique({
            where: {userId: req.userId}
        });

        if (!property){
            return res.status(404).json({error: 'Propriété introuvable'});
        }

        // Vérification de la section parente (si elle existe)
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
                titleEn, 
                titleFr:        titleFr     ||  null,
                category:       sectionCategory,
                roomType:       roomType    ||  null,
                isPriority:     isPriority  ??  false,
                rank:           rank        ??  0,
                photoUrl:       photoUrl    ||  null,
                parentId:       parentId ? parseInt(parentId) : null,
                propertyId:     property.id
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
        const {
            titleEn,
            titleFr,
            category,
            roomType,
            isPriority,
            rank,
            photoUrl
        } = req.body;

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

        // Validation de category si fournie
        const validCategories = ['ROOM', 'ACCESS', 'ACTIVITY'];

        if (category && !validCategories.includes(category)) {
            return res.status(400).json({error: 'Catégorie invalide'});
        }

        const updated = await prisma.section.update({
            where: {id : parseInt(id)},
            data: {
                titleEn:    titleEn     ?? section.titleEn,
                titleFr:    titleFr     ?? section.titleFr,
                category:   category    ?? section.category,
                roomType:   roomType    ?? section.roomType,
                isPriority: isPriority  ?? section.isPriority,
                rank:       rank        ?? section.rank,
                photoUrl:   photoUrl    ?? section.photoUrl
            }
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