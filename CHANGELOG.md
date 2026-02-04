# Changelog

Toutes les modifications notables de ce projet seront documentées dans ce fichier.

Le format est basé sur [Keep a Changelog](https://keepachangelog.com/fr/1.0.0/),
et ce projet adhère au [Semantic Versioning](https://semver.org/lang/fr/).

## [1.0.0] - 2026-02-04

### Ajouté
- Timer Pomodoro avec cycles de 25 minutes
- Pauses courtes (5 min) et longues (15 min)
- Gestion complète des tâches (CRUD)
- Filtres de tâches (toutes, actives, complétées)
- Compteur de Pomodoros journaliers
- Statistiques de productivité
- Mode sombre/clair
- Sauvegarde automatique dans localStorage
- Notifications système
- Progressive Web App (PWA)
- Interface responsive
- Animations fluides
- Raccourcis clavier :
  - `Ctrl/Cmd + K` : Focus sur l'input de tâche
  - `Espace` : Démarrer/Pause le timer
- Son de notification en fin de cycle
- Progress ring circulaire pour le timer

### Interface
- Design moderne avec gradients
- Cartes avec ombres et effets
- Transitions et animations CSS
- Badge de comptage sur les filtres
- État vide personnalisé
- Modal de statistiques
- Toast notifications

### Technique
- JavaScript Vanilla (ES6+)
- Architecture orientée objet (classes)
- Service Worker pour le mode offline
- LocalStorage API
- Notifications API
- Variables CSS pour la personnalisation
- Code modulaire et organisé

## [À venir] - Roadmap

### Version 1.1.0
- [ ] Export/Import des données (JSON, CSV)
- [ ] Catégories de tâches avec couleurs
- [ ] Sons personnalisables
- [ ] Durées de Pomodoro personnalisables

### Version 1.2.0
- [ ] Graphiques de productivité avancés
- [ ] Historique détaillé des Pomodoros
- [ ] Mode focus avec blocage de sites
- [ ] Intégration calendrier

### Version 2.0.0
- [ ] Synchronisation cloud
- [ ] Collaboration en équipe
- [ ] Applications mobiles natives
- [ ] API publique
