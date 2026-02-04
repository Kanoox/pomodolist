# 🍅 PomodoList - Gestionnaire de Tâches avec Technique Pomodoro

Un gestionnaire de tâches moderne combinant la puissance de la méthode Pomodoro avec une interface élégante et intuitive.

## ✨ Fonctionnalités

- 📝 Gestion complète des tâches (CRUD)
- ⏱️ Timer Pomodoro intégré (25min travail / 5min pause)
- 📊 Statistiques de productivité
- 🎨 Interface moderne et responsive
- 💾 Sauvegarde locale (localStorage)
- 🌙 Mode sombre/clair
- 📱 Progressive Web App (PWA)

## 🚀 Démarrage rapide

```bash
# Cloner le repository
git clone https://github.com/votre-username/pomodolist.git

# Accéder au dossier
cd pomodolist

# Ouvrir avec un serveur local
# Option 1 : avec Python
python -m http.server 8000

# Option 2 : avec Node.js
npx serve

# Ouvrir http://localhost:8000 dans votre navigateur
```

## 🛠️ Technologies utilisées

- HTML5
- CSS3 (avec variables CSS et animations)
- JavaScript Vanilla (ES6+)
- LocalStorage API
- Notifications API
- Service Worker (PWA)

## 📂 Structure du projet

```
pomodolist/
├── index.html          # Page principale
├── css/
│   └── styles.css     # Styles de l'application
├── js/
│   ├── app.js         # Logique principale
│   ├── pomodoro.js    # Gestion du timer Pomodoro
│   ├── tasks.js       # Gestion des tâches
│   └── stats.js       # Statistiques
├── assets/
│   └── icons/         # Icônes et images
├── sw.js              # Service Worker
└── manifest.json      # Manifest PWA
```

## 🎯 Comment utiliser

1. **Créer une tâche** : Entrez le nom de votre tâche et cliquez sur "Ajouter"
2. **Démarrer un Pomodoro** : Cliquez sur le bouton play pour lancer un cycle de 25 minutes
3. **Marquer comme complété** : Cochez la tâche une fois terminée
4. **Voir vos stats** : Consultez vos statistiques de productivité dans l'onglet dédié

## 🎨 Captures d'écran

![Interface principale](screenshot.png)

## 📈 Améliorations futures

- [ ] Synchronisation cloud
- [ ] Catégories de tâches
- [ ] Export des données (JSON/CSV)
- [ ] Sons personnalisables
- [ ] Graphiques de productivité avancés
- [ ] Mode focus (blocage de sites)

## 🤝 Contribution

Les contributions sont les bienvenues ! N'hésitez pas à :

1. Fork le projet
2. Créer une branche (`git checkout -b feature/amelioration`)
3. Commit vos changements (`git commit -m 'Ajout de...'`)
4. Push vers la branche (`git push origin feature/amelioration`)
5. Ouvrir une Pull Request

## 📝 Licence

MIT License - voir le fichier [LICENSE](LICENSE) pour plus de détails.

## 👤 Auteur

Votre Nom - [@votre-username](https://github.com/votre-username)

---

⭐ N'oubliez pas de mettre une étoile si ce projet vous plaît !
