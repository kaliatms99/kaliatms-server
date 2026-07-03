/**
 * ╔═══════════════════════════════════════════════════════════════╗
 * ║  KALIATMS SERVER - Node.js / Express                          ║
 * ║  Déblocages & Services Informatiques | Abidjan, Côte d'Ivoire  ║
 * ╚═══════════════════════════════════════════════════════════════╝
 */

const express = require('express');
const path = require('path');
const cors = require('cors');
const compression = require('compression');
const helmet = require('helmet');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;
const NODE_ENV = process.env.NODE_ENV || 'development';

// ─── MIDDLEWARES ───
app.use(helmet({
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      styleSrc: ["'self'", "'unsafe-inline'", "https://fonts.googleapis.com"],
      fontSrc: ["'self'", "https://fonts.gstatic.com"],
      imgSrc: ["'self'", "data:", "https:"],
      scriptSrc: ["'self'", "'unsafe-inline'"],
      connectSrc: ["'self'", "https://wa.me", "https://t.me"],
      frameSrc: ["'self'"],
    },
  },
  crossOriginEmbedderPolicy: false,
}));

app.use(compression());
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ─── REQUEST LOGGER ───
app.use((req, res, next) => {
  const now = new Date().toISOString();
  console.log(`[${now}] ${req.method} ${req.path}`);
  next();
});

// ─── STATIC FILES ───
app.use(express.static(path.join(__dirname), {
  maxAge: NODE_ENV === 'production' ? '1y' : 0,
  etag: true,
  lastModified: true,
}));

// ─── ROUTES ───

// Page d'accueil
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

// Redirections courtes
app.get('/whatsapp', (req, res) => {
  res.redirect(301, 'https://wa.me/2250555601402');
});

app.get('/telegram', (req, res) => {
  res.redirect(301, 'https://t.me/+2250555601402');
});

app.get('/contact', (req, res) => {
  res.redirect(301, '/#contact');
});

app.get('/rdv', (req, res) => {
  res.redirect(301, '/#contact');
});

app.get('/tarifs', (req, res) => {
  res.redirect(301, '/#tarifs');
});

app.get('/services', (req, res) => {
  res.redirect(301, '/#services');
});

app.get('/faq', (req, res) => {
  res.redirect(301, '/#faq');
});

// ─── API ───

// Health check
app.get('/api/health', (req, res) => {
  res.json({
    status: 'OK',
    service: 'KALIATMS',
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
    environment: NODE_ENV,
  });
});

// Informations du service
app.get('/api/info', (req, res) => {
  res.json({
    name: 'KALIATMS',
    description: 'Déblocages & Services Informatiques',
    location: 'Abidjan, Côte d\'Ivoire',
    worldwide: true,
    phone: '+225 05 55 60 14 02',
    whatsapp: 'https://wa.me/2250555601402',
    telegram: 'https://t.me/+2250555601402',
    availability: '7j/7 · 8h00 - 21h00',
    payment: 'Avant résultat · 50% acompte',
    languages: ['fr', 'en'],
    services: [
      { name: 'Déblocage iCloud / Passcode iPhone', price: '5 000 - 25 000 FCFA' },
      { name: 'Déblocage Android / FRP', price: '3 000 - 15 000 FCFA' },
      { name: 'Installation Système d\'Exploitation', price: '5 000 - 10 000 FCFA' },
      { name: 'Création compte iCloud', price: '3 000 FCFA' },
      { name: 'Déblocage MacBook', price: '8 000 FCFA' },
      { name: 'Jeux & Licences', price: '500 - 2 000 FCFA' },
    ],
    paymentMethods: ['WAVE', 'MTN MoMo', 'Espèces'],
  });
});

// Soumission de formulaire (simulation)
app.post('/api/contact', (req, res) => {
  const { nom, tel, service, msg } = req.body;

  if (!nom || !service) {
    return res.status(400).json({
      success: false,
      message: 'Nom et service sont requis.'
    });
  }

  // Ici vous pourriez envoyer un email, sauvegarder en BDD, etc.
  console.log('📩 Nouveau contact:', { nom, tel, service, msg, date: new Date() });

  res.json({
    success: true,
    message: 'Message reçu ! Nous vous contacterons sur WhatsApp.',
    data: { nom, tel, service }
  });
});

// ─── 404 ───
app.use((req, res) => {
  if (req.headers.accept && req.headers.accept.includes('text/html')) {
    res.status(404).sendFile(path.join(__dirname, '404.html'));
  } else {
    res.status(404).json({
      success: false,
      message: 'Page non trouvée',
      path: req.path,
    });
  }
});

// ─── ERROR HANDLER ───
app.use((err, req, res, next) => {
  console.error('❌ Erreur:', err);
  res.status(500).json({
    success: false,
    message: 'Erreur interne du serveur',
    error: NODE_ENV === 'development' ? err.message : undefined,
  });
});

// ─── START ───
app.listen(PORT, () => {
  console.log('╔═══════════════════════════════════════════════╗');
  console.log('║  🚀 KALIATMS SERVER DÉMARRÉ                  ║');
  console.log(`║  📡 Port: ${PORT.toString().padEnd(36)} ║`);
  console.log(`║  🌍 Environnement: ${NODE_ENV.padEnd(26)} ║`);
  console.log('║  📍 http://localhost:' + PORT.toString().padEnd(25) + '║');
  console.log('╚═══════════════════════════════════════════════╝');
});
