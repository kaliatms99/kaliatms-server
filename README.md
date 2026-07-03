# 🚀 KALIATMS Server

![Version](https://img.shields.io/badge/version-1.1.0-blue)
![Node](https://img.shields.io/badge/node-%3E%3D18.0.0-brightgreen)
![License](https://img.shields.io/badge/license-MIT-green)

> **Mise à jour Juillet 2026** : Ajout des animations scroll, PWA (manifest + service worker), SEO (sitemap, robots.txt, meta tags), page 404 personnalisée, bouton retour en haut.

Serveur Node.js/Express pour le site vitrine KALIATMS.

## 📦 Installation

```bash
# 1. Cloner le projet
cd kaliatms-server

# 2. Installer les dépendances
npm install

# 3. Configurer les variables d'environnement
cp .env.example .env
# Éditer .env avec vos valeurs

# 4. Démarrer le serveur
npm start

# Ou en mode développement (auto-reload)
npm run dev
```

## 🌐 Accès

- **Site** : http://localhost:3000
- **API Health** : http://localhost:3000/api/health
- **API Info** : http://localhost:3000/api/info

## 🔗 Redirections

| Route | Destination |
|-------|-------------|
| `/whatsapp` | WhatsApp Business |
| `/telegram` | Telegram Bot |
| `/contact` | Section Contact |
| `/rdv` | Section Contact |
| `/tarifs` | Section Tarifs |
| `/services` | Section Services |
| `/faq` | Section FAQ |

## 📡 API Endpoints

### GET /api/health
Vérification de l'état du serveur.

### GET /api/info
Informations complètes sur les services KALIATMS.

### POST /api/contact
Soumission de formulaire de contact.

**Body** :
```json
{
  "nom": "Jean Kouamé",
  "tel": "+225 01 23 45 67 89",
  "service": "Déblocage iPhone",
  "msg": "iPhone 12 bloqué sur iCloud"
}
```

## 🛡️ Sécurité

- Helmet.js (headers de sécurité)
- CORS activé
- Compression GZIP
- CSP (Content Security Policy)

## 🚀 Déploiement

### Railway
```bash
railway login
railway init
railway up
```

### Render
1. Connecter le repo GitHub
2. Sélectionner "Web Service"
3. Build Command : `npm install`
4. Start Command : `npm start`

### Heroku
```bash
heroku create kaliatms-server
heroku config:set NODE_ENV=production
git push heroku main
```

### VPS (DigitalOcean, AWS, etc.)
```bash
# Installer PM2 globalement
npm install -g pm2

# Démarrer avec PM2
pm2 start server.js --name "kaliatms"
pm2 save
pm2 startup
```

## 📄 Licence

MIT © 2026 KALIATMS
