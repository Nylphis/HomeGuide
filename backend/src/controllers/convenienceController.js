import prisma from "../prismaClient.js";

const getConveniences = async (req, res) => {
    try {
        const property = await prisma.property.findUnique({
            where: {userId: req.userId}
        });

        if (!property) {
            return res.status(404).json({error: 'Propriété introuvable'});
        }

        const conveniences = await prisma.convenience.findMany({
            where: {propertyId: property.id},
            orderBy: {type: 'asc'}
        });

        res.json({conveniences});
    }

    catch (error) {
        res.status(500).json({error: 'Erreur serveur'});
    }
};

const validConvenienceTypes = [
    'PARKING', 'ELEVATOR', 'CLEANING', 'POOL', 'BIKE', 'WIFI', 'BBQ', 'WASHING_MACHINE', 'DRYER', 'DISHWASHER', 'OTHER'
];

const upsertConvenience = async (req, res) => {
    try {
        const {type, available, note, customLabel} = req.body;

        // Validation du type
        if (!type || !validConvenienceTypes.includes(type)) {
            return res.status(400).json({error: 'Type de service invalide'});
        }

        const property = await prisma.property.findUnique({
            where: {userId: req.userId}
        });

        if (!property) {
            return res.status(404).json({error: 'Propriété introuvable'});
        }

        let convenience;

        if (type == 'OTHER') {
            // On crée une nouvelle convenience other
            convenience = await prisma.convenience.create({
                data: {
                    type,
                    available: available ?? true,
                    note: note || null,
                    customLabel: customLabel || null,
                    propertyId: property.id
                }
            });
        }

        else {
            const existing = await prisma.convenience.findFirst({
                where: {
                    propertyId: property.id,
                    type
                }
            });

            if (existing) {
                convenience = await prisma.convenience.update({
                    where: {
                        id: existing.id
                    },
                    data: {
                        available: available ?? true,
                        note: note ?? null
                    }
                });
            }

            else {
                convenience = await prisma.convenience.create({
                    data: {
                        type,
                        available: available ?? true,
                        note: note || null,
                        customLabel: null,
                        propertyId: property.id
                    }
                })
            }
        }

        res.json({convenience});
    }

    catch (error) {
        res.status(500).json({error: 'Erreur serveur'});
    }
};

const deleteConvenience = async (req, res) => {
    try {
        const {id} = req.params;

        // Vérifier que le convenience appartient bien à ce propriétaire
        const convenience = await prisma.convenience.findFirst({
            where: {
                id: parseInt(id),
                property: {userId: req.userId}
            }
        });

        if (!convenience) {
            return res.status(404).json({error: 'Service introuvable'});
        }

        await prisma.convenience.delete({
            where: {id: parseInt(id)}
        });

        res.json({message: 'Service supprimé'});
    }

    catch (error) {
        res.status(500).json({error: 'Erreur serveur'});
    }
};

export {getConveniences, upsertConvenience, deleteConvenience};