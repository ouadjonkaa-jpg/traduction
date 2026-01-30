# Application Web de Traduction

Application web moderne de traduction utilisant **Node.js**, **Express** et **Axios** pour communiquer avec l'API LibreTranslate.

## 🚀 Fonctionnalités

- ✨ Interface élégante et moderne avec design éditorial
- 🌍 Support de multiples langues
- ⚡ Traduction instantanée
- 🔄 Inversion rapide des langues
- 📋 Copie de la traduction en un clic
- 🎨 Animations fluides et agréables
- 📱 Design responsive (mobile, tablette, desktop)
- ⌨️ Raccourci clavier (Ctrl+Enter pour traduire)

## 📋 Prérequis

- Node.js (version 14 ou supérieure)
- npm (inclus avec Node.js)

## 🛠️ Installation

1. **Cloner ou télécharger le projet**

2. **Installer les dépendances**
```bash
npm install
```

Les packages suivants seront installés :
- `express` - Framework web pour Node.js
- `axios` - Client HTTP pour faire des requêtes API
- `body-parser` - Middleware pour parser les requêtes
- `cors` - Middleware pour gérer les CORS

## 🎯 Utilisation

### Démarrer le serveur

```bash
npm start
```

Le serveur démarrera sur `http://localhost:3000`

### Mode développement (avec rechargement automatique)

```bash
npm run dev
```

## 📁 Structure du projet

```
app-traduction/
├── server.js           # Serveur Express principal
├── package.json        # Configuration npm et dépendances
├── public/            # Fichiers statiques
│   ├── index.html     # Interface utilisateur
│   ├── styles.css     # Styles CSS
│   └── app.js         # Logique frontend
└── README.md          # Documentation
```

## 🔧 Configuration

### API de traduction

L'application utilise **LibreTranslate**, une API de traduction gratuite et open-source.

- URL de l'API : `https://libretranslate.com`
- Aucune clé API n'est requise pour une utilisation basique
- Limites : Environ 20 requêtes par minute en mode gratuit

### Changer le port du serveur

Dans `server.js`, modifiez la constante `PORT` :

```javascript
const PORT = 3000; // Changez le port ici
```

Ou utilisez une variable d'environnement :

```bash
PORT=8080 npm start
```

## 📡 API Endpoints

### GET `/api/languages`
Retourne la liste des langues disponibles

**Réponse :**
```json
[
  {
    "code": "en",
    "name": "English"
  },
  {
    "code": "fr",
    "name": "French"
  }
]
```

### POST `/api/translate`
Traduit un texte d'une langue à une autre

**Requête :**
```json
{
  "text": "Bonjour le monde",
  "sourceLang": "fr",
  "targetLang": "en"
}
```

**Réponse :**
```json
{
  "success": true,
  "translatedText": "Hello world",
  "sourceLang": "fr",
  "targetLang": "en"
}
```

## 🎨 Personnalisation

### Modifier les couleurs

Dans `public/styles.css`, modifiez les variables CSS :

```css
:root {
    --color-primary: #1a1a1a;
    --color-accent: #c17d3a;
    --color-light: #f8f5f0;
    /* ... autres couleurs */
}
```

### Modifier les polices

Dans `public/index.html`, changez les polices Google Fonts :

```html
<link href="https://fonts.googleapis.com/css2?family=VotrePolice&display=swap" rel="stylesheet">
```

## 🔐 Sécurité

- Les requêtes sont validées côté serveur
- CORS est configuré pour accepter toutes les origines (modifiez selon vos besoins)
- Aucune donnée sensible n'est stockée

## 🐛 Dépannage

### Le serveur ne démarre pas
- Vérifiez que le port 3000 n'est pas déjà utilisé
- Vérifiez que Node.js est installé : `node --version`
- Réinstallez les dépendances : `npm install`

### Les traductions ne fonctionnent pas
- Vérifiez votre connexion internet
- L'API LibreTranslate peut avoir des limites de taux
- Consultez la console du navigateur (F12) pour les erreurs

### Erreur CORS
- Vérifiez que le middleware CORS est bien configuré dans `server.js`

## 📝 Licence

MIT - Libre d'utilisation et de modification

## 🤝 Contribution

Les contributions sont les bienvenues ! N'hésitez pas à :
- Signaler des bugs
- Proposer de nouvelles fonctionnalités
- Améliorer la documentation

## 📧 Support

Pour toute question ou problème, consultez la documentation de :
- [Express.js](https://expressjs.com/)
- [Axios](https://axios-http.com/)
- [LibreTranslate](https://libretranslate.com/)

---

Créé avec ❤️ en utilisant Node.js et Axios