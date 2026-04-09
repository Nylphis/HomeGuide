// Import du client prisma
import { PrismaClient } from '@prisma/client';

// Instanciation du client prisma
const prisma = new PrismaClient();

// Partage de cet instance avec les autres fichiers (pas de duplicatas)
export default prisma;