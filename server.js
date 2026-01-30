const express = require('express');
const axios = require('axios');
const bodyParser = require('body-parser');
const cors = require('cors');
const path = require('path');
const fs = require('fs');
const dotenv = require('dotenv');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Configuration de l'API LibreTranslate personnelle
const LIBRETRANSLATE_URL = process.env.LIBRETRANSLATE_URL || 'https://libretranslate.de';
const LIBRETRANSLATE_API_KEY = process.env.LIBRETRANSLATE_API_KEY;
const TRANSLATION_API_URL = `${LIBRETRANSLATE_URL}/translate`;
const LANGUAGES_API_URL = `${LIBRETRANSLATE_URL}/languages`;

// Vérifier que le dossier public existe
const publicPath = path.join(__dirname, 'public');
if (!fs.existsSync(publicPath)) {
    console.error('ERREUR: Le dossier "public" n\'existe pas !');
    console.error('Créez le dossier "public" et placez-y les fichiers index.html, styles.css et app.js');
    process.exit(1);
}

// Vérifier que la clé API est configurée
if (!LIBRETRANSLATE_API_KEY) {
    console.warn('Attention: LIBRETRANSLATE_API_KEY non défini dans .env');
}

// Middleware
app.use(cors());
app.use(bodyParser.json({ limit: '10mb' }));
app.use(bodyParser.urlencoded({ limit: '10mb', extended: true }));

// Logger pour debug
app.use((req, res, next) => {
    console.log(`${new Date().toLocaleTimeString()} - ${req.method} ${req.url}`);
    next();
});

app.use(express.static('public'));

// Route pour la page principale
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Route pour obtenir les langues disponibles
app.get('/api/languages', async (req, res) => {
    try {
        console.log('Appel API: Récupération des langues...');
        const response = await axios.get(LANGUAGES_API_URL);
        console.log('Langues récupérées:', response.data.length, 'langues');
        res.json(response.data);
    } catch (error) {
        console.error('Erreur lors de la récupération des langues:', error.message);
        res.status(500).json({ 
            error: 'Erreur lors de la récupération des langues',
            message: error.message 
        });
    }
});

// Route pour traduire du texte
app.post('/api/translate', async (req, res) => {
    try {
        const { text, sourceLang, targetLang } = req.body;

        // Validation des données
        if (!text || !sourceLang || !targetLang) {
            return res.status(400).json({ 
                error: 'Paramètres manquants',
                message: 'Le texte, la langue source et la langue cible sont requis' 
            });
        }

        // Appel à l'API de traduction avec Axios
        const apiPayload = {
            q: text,
            source: sourceLang,
            target: targetLang,
            format: 'text'
        };

        // Ajouter la clé API si elle est disponible
        if (LIBRETRANSLATE_API_KEY) {
            apiPayload.api_key = LIBRETRANSLATE_API_KEY;
        }

        const response = await axios.post(TRANSLATION_API_URL, apiPayload, {
            headers: {
                'Content-Type': 'application/json'
            }
        });

        // Retourner la traduction
        res.json({
            success: true,
            translatedText: response.data.translatedText,
            sourceLang: sourceLang,
            targetLang: targetLang
        });

    } catch (error) {
        console.error('Erreur lors de la traduction:', error.message);
        res.status(500).json({ 
            error: 'Erreur lors de la traduction',
            message: error.response?.data?.error || error.message 
        });
    }
});

// Démarrage du serveur
app.listen(PORT, () => {
    console.log('\n' + '='.repeat(60));
    console.log('SERVEUR DÉMARRÉ AVEC SUCCÈS !');
    console.log('='.repeat(60));
    console.log(`URL locale:        http://localhost:${PORT}`);
    console.log(`Instance API:      ${LIBRETRANSLATE_URL}`);
    console.log(`Clé API:           ${LIBRETRANSLATE_API_KEY ? '✓ Configurée' : '✗ Non définie'}`);
    console.log(`Dossier public:    ${publicPath}`);
    console.log(`Fichiers trouvés:  ${fs.readdirSync(publicPath).join(', ')}`);
    console.log('='.repeat(60));
    console.log('Ouvrez http://localhost:' + PORT + ' dans votre navigateur');
    console.log('Appuyez sur Ctrl+C pour arrêter le serveur');
    console.log('='.repeat(60) + '\n');
});