import prisma from "../prismaClient.js";

const getPublicGuide = async (req, res) => {
    try {
        const {slug} = req.params;

        const property = await prisma.property.findUnique({
            where: {slug},
            include: {
                sections: {
                    where: {parentId: null},
                    orderBy: {rank: 'asc'},
                    include: {
                        contents: {
                            orderBy: {order: 'asc'}
                        },
                        children: {
                            orderBy: {rank: 'asc'},
                            include: {
                                contents: {
                                    orderBy: {order: 'asc'}
                                }
                            }
                        }
                    }
                },
                conveniences: {
                    orderBy: {type: 'asc'}
                }
            }
        });

        if (!property) {
            return res.status(404).json({error:'Guide introuvable'});
        }

        const guide = {
            ...property,
            environments: JSON.parse(property.environments || '[]')
        };

        res.json({guide});
    }

    catch (error) {
        res.status(500).json({error:'Erreur serveur'});
    }
};

export {getPublicGuide};