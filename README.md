## **Comment ouvrir le projet**



1. Cloner le projet

2. Créer un fichier .env à la racine du dossier backend, ce fichier doit contenir au minimum
DATABASE\_URL="file:./dev.db"
JWT\_SECRET="clé\_secrète"

3. Ouvrir un terminal à la racine du projet (exemple: D:\\Session User\\Projets\\HomeGuide)
4. Entrer la commande cd backend pour aller dans le dossier backend
5. Entrer les commandes npm install, puis npx prisma generate et enfin npx prisma migrate deploy
6. Entrer la commande npm run dev

7. Ouvir un deuxième terminal à la racine du projet
8. Entrer la commande cd frontend pour aller dans le dossier frontend
9. Entrer la commande npm install
10. Entrer la commande npm run dev

11. Copier ou cliquer sur l'URL qui apparait dans le terminal frontend (quelque chose comme http://localhost:5173)
12. Ouvrir cette URL dans un navigateur



Si des erreurs apparaissent : vérifiez que le fichier .env existe bien à la racine du dossier backend (windows peut parfois cacher le nom des extensions) : ce fichier n'a pas de nom, son extension est ".env" (créez simplement un fichier vide que vous renommerez ".env" s'il n'existe pas).

