# 🔧 Guide de Dépannage - Erreur JSON

## ❌ Erreur: "Unexpected token '<', "<!DOCTYPE "... is not valid JSON"

Cette erreur signifie que le navigateur reçoit du HTML au lieu de JSON. Voici comment la résoudre :

---

## 🎯 Solution Rapide (3 étapes)

### Étape 1 : Vérifier la Structure des Fichiers

Assurez-vous d'avoir cette structure EXACTE :

```
C:\wamp64\www\traduction\
├── server.js          ← RACINE
├── package.json       ← RACINE
└── public\            ← Dossier obligatoire
    ├── index.html     ← Dans public
    ├── styles.css     ← Dans public
    └── app.js         ← Dans public
```

**IMPORTANT:** Le dossier `public` DOIT exister !

### Étape 2 : Arrêter et Redémarrer le Serveur

1. Dans le terminal, appuyez sur **Ctrl+C** pour arrêter le serveur
2. Tapez : `npm start`
3. Attendez de voir ce message :

```
============================================================
🚀 SERVEUR DÉMARRÉ AVEC SUCCÈS !
============================================================
📍 URL locale:        http://localhost:3000
📁 Dossier public:    C:\wamp64\www\traduction\public
📝 Fichiers trouvés:  index.html, styles.css, app.js
============================================================
```

### Étape 3 : Vider le Cache du Navigateur

1. Ouvrez **Chrome/Edge/Firefox**
2. Appuyez sur **Ctrl+Shift+R** (rechargement forcé)
3. Ou allez dans les paramètres et videz le cache

---

## 🔍 Diagnostic Détaillé

### Problème 1 : Le Serveur n'est pas démarré

**Symptôme:** Erreur "ERR_CONNECTION_REFUSED" ou page blanche

**Solution:**
```bash
# Démarrer le serveur
npm start
```

### Problème 2 : Le Dossier "public" n'existe pas

**Symptôme:** Le serveur affiche cette erreur :
```
❌ ERREUR: Le dossier "public" n'existe pas !
```

**Solution:**
```bash
# Créer le dossier public
mkdir public

# Puis placez-y les 3 fichiers :
# - index.html
# - styles.css
# - app.js
```

### Problème 3 : Mauvais Port

**Symptôme:** Le serveur démarre sur un port différent

**Solution:**
Vérifiez l'URL affichée dans le terminal et utilisez celle-ci.

### Problème 4 : Les Fichiers ne sont pas dans "public"

**Symptôme:** Page blanche ou erreur 404

**Solution:**
Déplacez TOUS les fichiers .html, .css, .js dans le dossier `public`

---

## ✅ Checklist de Vérification

Cochez chaque élément :

- [ ] Node.js est installé (`node --version` fonctionne)
- [ ] Le dossier `public` existe
- [ ] `index.html` est dans `public`
- [ ] `styles.css` est dans `public`
- [ ] `app.js` est dans `public`
- [ ] `server.js` est à la RACINE (pas dans public)
- [ ] `package.json` est à la RACINE (pas dans public)
- [ ] Les dépendances sont installées (`npm install` fait)
- [ ] Le serveur est démarré (`npm start`)
- [ ] Le navigateur est sur `http://localhost:3000`
- [ ] Le cache du navigateur a été vidé

---

## 🧪 Test Rapide

### Test 1 : Vérifier le Serveur

Ouvrez le terminal et tapez :
```bash
curl http://localhost:3000/api/languages
```

**Résultat attendu:** Une liste de langues en JSON
**Si erreur:** Le serveur n'est pas démarré ou le port est incorrect

### Test 2 : Vérifier les Fichiers

Dans le terminal :
```bash
dir public
```

**Résultat attendu:**
```
index.html
styles.css
app.js
```

---

## 🆘 Commandes de Dépannage

### Réinstaller les Dépendances
```bash
rm -rf node_modules package-lock.json
npm install
```

### Tester sur un Autre Port
Dans `server.js`, changez :
```javascript
const PORT = 8080;  // Au lieu de 3000
```

Puis redémarrez : `npm start`

### Vérifier les Logs du Serveur

Regardez dans le terminal pour voir les requêtes :
```
17:30:45 - GET /
17:30:45 - GET /styles.css
17:30:45 - GET /app.js
17:30:45 - GET /api/languages
```

---

## 💡 Astuces

1. **Toujours** démarrer le serveur AVANT d'ouvrir le navigateur
2. Utiliser **Ctrl+Shift+R** pour recharger sans cache
3. Ouvrir les **DevTools** (F12) pour voir les erreurs
4. Vérifier l'onglet **Network** dans DevTools

---

## 📞 Encore des Problèmes ?

Si l'erreur persiste après avoir suivi tous ces steps :

1. Fermez TOUS les terminaux
2. Fermez TOUS les navigateurs
3. Supprimez le dossier `node_modules`
4. Tapez `npm install`
5. Tapez `npm start`
6. Ouvrez un NOUVEAU navigateur
7. Allez sur `http://localhost:3000`

---

Bonne chance ! 🍀