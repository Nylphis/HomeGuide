// Chargement des dépendances
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import prisma from '../prismaClient.js';

// Gestion de l'inscription
const register = async (req, res) => {
    try {
        const { email, password } = req.body;

        // Vérifier si l'email existe déjà
        const existingUser = await prisma.user.findUnique({
            where : { email }
        });

        if (existingUser) {
            return res.status(400).json({error: 'Email déjà utilisé'});
        }

        // Hasher le mot de passe
        const hashedPassword = await bcrypt.hash(password, 10);

        // Créer un nouvel user
        const user = await prisma.user.create({
            data : {
                email,
                password: hashedPassword
            }
        });

        res.status(201).json({message: 'Compte créé avec succès', userId: user.id});

    }

    catch (error) {
        res.status(500).json({error: 'Erreur serveur'});
    }
};

// Gestion de la connexion
const login = async (req, res) => {
    try {
        const { email, password } = req.body;

        // Vérifier si l'utilisateur existe
        const user = await prisma.user.findUnique({
            where: { email }
        });

        if (!user) {
            return res.status(401).json({error: 'Email ou mot de passe incorrect'});
        }

        // Vérifier le mot de passe
        const validPassword = await bcrypt.compare(password, user.password);

        if (!validPassword){
            return res.status(401).json({error: 'Email ou mot de passe incorrect'});
        }

        // Générer le JWT
        const token = jwt.sign(
            { userId: user.id },
            process.env.JWT_SECRET,
            { expiresIn: '7d' }
        );

        res.json({ token });
    }

    catch (error) {
        res.status(500).json({error: 'Erreur serveur'});
    }
};

// Suppression du compte
const deleteAccount = async (req, res) => {
    try {
        // Supprime la propriété associée et ses sections (deleteMany ne plante pas s'il n'existe pas d'enregistrement)
        await prisma.property.deleteMany({
            where: {userId: req.userId}
        });

        // Supprimer l'utilisateur
        await prisma.user.delete({
            where: {id: req.userId}
        });

        res.json({message: 'Compte supprimé'});
    }

    catch (error) {
        console.error(error);
        res.status(500).json({error: 'Erreur serveur'})
    }
};

// Partage des valeurs avec les autres fichiers (pas de duplicatas)
export { register, login, deleteAccount};