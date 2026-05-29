import prisma from "../prismaClient.js";

// Génère un slug unique à partir du nom de la propriété
const generateSlug = async (name) => {
    const baseSlug = name
        .toLowerCase()
        .normalize('NFD')                       // supprime les accents
        .replace(/[\u0300-\u036f]/g, '')        // supprime les caractères spéciaux
        .trim()
        .replace(/\s+/g, '-');                  // remplace les espaces par des tirets

        // Vérifie si ce slug existe déjà
        let slug = baseSlug;
        let counter = 1;

        while(true) {
            const existing = await prisma.property.findUnique({
                where: {slug}
            });

            if (!existing) break; // on s'arrête si le slug est disponible

            slug = `${baseSlug}-${counter}`; // slug déjà utilisé : on ajouter un nombre
            counter++;
        }

        return slug;
};

// Récupère la propriété du propriétaire connecté
const getProperty = async (req, res) => {
    try {
        const property = await prisma.property.findUnique({
            where: {userId: req.userId},
            include: {
                sections: {
                    where: {parentId: null},
                    orderBy: {rank: 'asc'},
                    include: {
                        contents: true,
                        children: {
                            orderBy: {rank: 'asc'},
                            include: {contents: true}
                        }
                    }
                },
                conveniences: true
            }
        });

        if(!property) {
            return res.status(404).json({error: 'Propriété introuvable'});
        }

        // Parse le champ environnements (stocké en JSON string en SQLite)
        const parsed = {
            ...property,
            environments: JSON.parse(property.environments || '[]')
        };

        res.json({ property: parsed })
    }
    catch (error) {
        return res.status(500).json({error: 'Erreur serveur'});
    }
};

// Créer la propriété du propriétaire connecté
const createProperty = async (req, res) => {
    try {
        const {
            name, 
            description,
            propertyType,
            address,
            postalCode,
            city,
            country,
            latitude,
            longitude,
            environments,
            wifiPassword,
            photoUrl
        } = req.body;

        // Check s'il existe déjà une propriété
        const existingProperty = await prisma.property.findUnique({
            where: {userId: req.userId}
        });

        if(existingProperty) {
            return res.status(400).json({error: 'Vous avez déjà une propriété'});
        }

        // Création d'un nouveau slug
        const slug = await generateSlug(name);
        
        // Ajout de la propriété
        const property = await prisma.property.create({
            data: {
                name,
                description,
                slug,
                propertyType:   propertyType    ||  'HOUSE',
                address:        address         ||  null,
                postalCode:     postalCode      ||  null,
                city:           city            ||  null,
                country:        country         ||  null,
                latitude:       latitude        ||  null,
                longitude:      longitude       ||  null,
                environments: JSON.stringify(environments || []),
                wifiPassword:   wifiPassword    ||  null,
                photoUrl:       photoUrl        ||  null,
                userId: req.userId
            }
        });

        res.status(201).json({
            property: {
                ...property,
                environments: environments || []
            }
        });
    }
    catch (error) {
        //return res.status(500).json({error: 'Erreur serveur'});
        console.error('Erreur détaillée:', error);
        return res.status(500).json({error: 'Erreur serveur'});
    }
};

// Modifier la propriété du propriétaire connecté
const updateProperty = async (req, res) => {
    try {
        const {
            name,
            description,
            propertyType,
            address,
            postalCode,
            city,
            country,
            latitude,
            longitude,
            environments,
            wifiPassword,
            photoUrl,
            onboardingStep,
            updateSlug
        } = req.body;

        const property = await prisma.property.findUnique({
            where: {userId: req.userId}
        });

        if(!property) {
            return res.status(404).json({error: 'Propriété introuvable'});
        }

        // Génère un nouveau slug si le propriétaire le souhaite
        const slug = updateSlug ? await generateSlug(name ?? property.name) : property.slug;

        const updated = await prisma.property.update({
            where: {userId: req.userId},
            data: {
                // On ne met à jour que ce qui est fourni dans le body, ?? conserve la valeur existante si le champs est absent
                name:           name            ??  property.name,
                description:    description     ??  property.description,
                propertyType:   propertyType    ??  property.propertyType,
                address:        address         ??  property.address,
                postalCode:     postalCode      ??  property.postalCode,
                city:           city            ??  property.city,
                country:        country         ??  property.country,
                latitude:       latitude        ??  property.latitude,
                longitude:      longitude       ??  property.longitude,
                environments:   environments !== undefined ? JSON.stringify(environments) : property.environments,
                wifiPassword:   wifiPassword    ??  property.wifiPassword,
                photoUrl:       photoUrl        ??  property.photoUrl,
                onboardingStep: onboardingStep  ??  property.onboardingStep,
                slug
            }
        });

        res.json({
            property: {
                ...updated,
                environments: JSON.parse(updated.environments || '[]')
            }
        });
    }
    catch (error) {
        //return res.status(500).json({error: 'Erreur serveur'});
        console.error('Erreur détaillée:', error);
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