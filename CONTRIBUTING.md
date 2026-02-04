# Guide de Contribution

Merci de votre intérêt pour contribuer à PomodoList ! 🎉

## Comment contribuer

### Signaler un bug

1. Vérifiez que le bug n'a pas déjà été signalé dans les [Issues](https://github.com/votre-username/pomodolist/issues)
2. Créez une nouvelle issue avec le template "Bug Report"
3. Décrivez le problème de manière détaillée avec des étapes pour le reproduire

### Proposer une nouvelle fonctionnalité

1. Vérifiez que la fonctionnalité n'a pas déjà été proposée
2. Créez une issue avec le template "Feature Request"
3. Expliquez clairement le besoin et l'utilité de la fonctionnalité

### Soumettre une Pull Request

1. **Fork** le projet
2. **Clone** votre fork localement
   ```bash
   git clone https://github.com/votre-username/pomodolist.git
   ```
3. Créez une **branche** pour votre fonctionnalité
   ```bash
   git checkout -b feature/ma-nouvelle-fonctionnalite
   ```
4. **Testez** vos modifications localement
5. **Commitez** vos changements avec des messages clairs
   ```bash
   git commit -m "Ajout: description de la fonctionnalité"
   ```
6. **Pushez** vers votre fork
   ```bash
   git push origin feature/ma-nouvelle-fonctionnalite
   ```
7. Ouvrez une **Pull Request** sur le dépôt principal

## Standards de code

### JavaScript
- Utilisez ES6+ (let/const, arrow functions, etc.)
- Nommage en camelCase pour les variables et fonctions
- Nommage en PascalCase pour les classes
- Commentez le code complexe
- Gardez les fonctions courtes et spécifiques

### CSS
- Utilisez les variables CSS définies dans `:root`
- Nommage en kebab-case pour les classes
- Organisez le CSS par composants
- Préférez les unités relatives (rem, em, %)

### HTML
- Utilisez des balises sémantiques
- Ajoutez des attributs `aria-label` pour l'accessibilité
- Gardez la structure claire et indentée

## Tests

Avant de soumettre une PR, vérifiez que :
- [ ] L'application fonctionne correctement dans Chrome, Firefox et Safari
- [ ] L'application est responsive (mobile, tablette, desktop)
- [ ] Le mode sombre fonctionne correctement
- [ ] Les données sont correctement sauvegardées dans localStorage
- [ ] Aucune erreur dans la console

## Style de commit

Utilisez des messages de commit clairs et descriptifs :

- `Ajout:` pour une nouvelle fonctionnalité
- `Fix:` pour une correction de bug
- `Amélioration:` pour une amélioration d'une fonctionnalité existante
- `Refactor:` pour du refactoring de code
- `Docs:` pour la documentation
- `Style:` pour des changements de style/CSS

Exemples :
```
Ajout: bouton pour exporter les données en JSON
Fix: correction du timer qui ne se réinitialise pas
Amélioration: animation plus fluide des tâches
```

## Code de conduite

- Soyez respectueux et constructif dans vos échanges
- Acceptez les critiques constructives
- Concentrez-vous sur ce qui est le mieux pour le projet
- Montrez de l'empathie envers les autres contributeurs

## Besoin d'aide ?

N'hésitez pas à :
- Poser des questions dans les issues
- Rejoindre les discussions
- Demander de l'aide sur un point technique

Merci de contribuer à rendre PomodoList meilleur ! 🚀
