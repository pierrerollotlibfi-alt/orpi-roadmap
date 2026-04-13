# TEAM ORPI DECLIC IMMO — Pilotage Commercial v4

Application de pilotage commercial pour ORPI Déclic Immo Amiens.

## 🚀 Déploiement Vercel (depuis GitHub)

### 1. Mettre sur GitHub
```bash
git init
git add .
git commit -m "ORPI Déclic v4 — init"
git branch -M main
git remote add origin https://github.com/VOTRE_USER/orpi-pilotage.git
git push -u origin main
```

### 2. Déployer sur Vercel
1. Aller sur **vercel.com** → New Project
2. Importer le dépôt GitHub `orpi-pilotage`
3. Vercel détecte automatiquement React — cliquer **Deploy**
4. L'URL sera : `https://orpi-pilotage.vercel.app`

### 3. Mise à jour
À chaque `git push`, Vercel redéploie automatiquement en 2 min.

---

## 📱 Installer sur smartphone (PWA)

### Android (Chrome)
1. Ouvrir l'URL dans Chrome
2. Menu ⋮ → "Ajouter à l'écran d'accueil"
3. L'app apparaît comme une vraie app avec icône

### iOS (Safari)
1. Ouvrir l'URL dans Safari
2. Bouton Partager → "Sur l'écran d'accueil"

---

## 🔑 Comptes démo
| Rôle | Email | Mot de passe |
|------|-------|-------------|
| Manager | gerant@orpi-amiens.fr | manager |
| Senior | s.martin@orpi-amiens.fr | martin |
| Junior | t.dupont@orpi-amiens.fr | dupont |
| Senior | a.bertrand@orpi-amiens.fr | bertrand |
| Junior | l.moreau@orpi-amiens.fr | moreau |
| Senior | c.fontaine@orpi-amiens.fr | fontaine |

---

## 💾 Sauvegardes
- **Automatique** : snapshot toutes les 4h à la connexion
- **Manuel** : bouton 💾 dans la topbar → "📸 Snapshot"
- **Export** : télécharge un fichier `.json` complet
- **Import** : restaure depuis un fichier `.json` précédent

---

## 🏗️ Structure du projet
```
orpi-pilotage/
├── public/
│   ├── index.html       ← Template HTML
│   ├── manifest.json    ← Config PWA (badge icône)
│   ├── icon-192.png     ← Icône app 192px
│   └── icon-512.png     ← Icône app 512px
├── src/
│   ├── index.js         ← Point d'entrée React
│   └── App.jsx          ← Application complète (~2300 lignes)
├── package.json         ← Dépendances npm
├── vercel.json          ← Config Vercel (routing SPA)
└── .gitignore
```
