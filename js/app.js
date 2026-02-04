// Application principale
class App {
    constructor() {
        this.theme = localStorage.getItem('theme') || 'light';
        this.init();
    }
    
    init() {
        this.applyTheme();
        this.bindThemeToggle();
        this.registerServiceWorker();
        this.requestNotificationPermission();
        this.showWelcomeMessage();
    }
    
    bindThemeToggle() {
        const themeToggle = document.getElementById('themeToggle');
        
        themeToggle.addEventListener('click', () => {
            this.theme = this.theme === 'light' ? 'dark' : 'light';
            this.applyTheme();
            localStorage.setItem('theme', this.theme);
        });
    }
    
    applyTheme() {
        document.documentElement.setAttribute('data-theme', this.theme);
        const themeToggle = document.getElementById('themeToggle');
        themeToggle.textContent = this.theme === 'light' ? '🌙' : '☀️';
    }
    
    registerServiceWorker() {
        if ('serviceWorker' in navigator) {
            navigator.serviceWorker.register('/sw.js')
                .then(registration => {
                    console.log('Service Worker enregistré:', registration);
                })
                .catch(error => {
                    console.log('Erreur Service Worker:', error);
                });
        }
    }
    
    requestNotificationPermission() {
        if ('Notification' in window && Notification.permission === 'default') {
            // Demander la permission après une interaction utilisateur
            setTimeout(() => {
                Notification.requestPermission().then(permission => {
                    if (permission === 'granted') {
                        console.log('Notifications activées');
                    }
                });
            }, 5000); // Attendre 5 secondes après le chargement
        }
    }
    
    showWelcomeMessage() {
        const isFirstVisit = !localStorage.getItem('hasVisited');
        
        if (isFirstVisit) {
            setTimeout(() => {
                this.showToast('👋 Bienvenue sur PomodoList !', 'Gérez vos tâches avec la technique Pomodoro', 5000);
                localStorage.setItem('hasVisited', 'true');
            }, 1000);
        }
    }
    
    showToast(title, message, duration = 3000) {
        // Créer le toast
        const toast = document.createElement('div');
        toast.className = 'toast';
        toast.innerHTML = `
            <div class="toast-content">
                <strong>${title}</strong>
                <p>${message}</p>
            </div>
        `;
        
        // Ajouter les styles si ce n'est pas déjà fait
        if (!document.getElementById('toast-styles')) {
            const style = document.createElement('style');
            style.id = 'toast-styles';
            style.textContent = `
                .toast {
                    position: fixed;
                    bottom: 20px;
                    right: 20px;
                    background: var(--bg-primary);
                    color: var(--text-primary);
                    padding: 20px;
                    border-radius: var(--radius-lg);
                    box-shadow: var(--shadow-lg);
                    max-width: 300px;
                    animation: slideInRight 0.3s ease;
                    z-index: 1001;
                    border-left: 4px solid var(--primary);
                }
                
                .toast-content strong {
                    display: block;
                    margin-bottom: 5px;
                    color: var(--primary);
                }
                
                .toast-content p {
                    margin: 0;
                    font-size: 0.9rem;
                    color: var(--text-secondary);
                }
                
                @keyframes slideInRight {
                    from {
                        transform: translateX(400px);
                        opacity: 0;
                    }
                    to {
                        transform: translateX(0);
                        opacity: 1;
                    }
                }
                
                @keyframes slideOutRight {
                    from {
                        transform: translateX(0);
                        opacity: 1;
                    }
                    to {
                        transform: translateX(400px);
                        opacity: 0;
                    }
                }
                
                @media (max-width: 768px) {
                    .toast {
                        bottom: 10px;
                        right: 10px;
                        left: 10px;
                        max-width: none;
                    }
                }
            `;
            document.head.appendChild(style);
        }
        
        document.body.appendChild(toast);
        
        // Supprimer après la durée spécifiée
        setTimeout(() => {
            toast.style.animation = 'slideOutRight 0.3s ease';
            setTimeout(() => {
                document.body.removeChild(toast);
            }, 300);
        }, duration);
    }
}

// Initialiser l'application
const app = new App();

// Afficher la version dans la console
console.log('%cPomodoList v1.0.0', 'color: #6366f1; font-size: 20px; font-weight: bold;');
console.log('%c🍅 Technique Pomodoro + Gestion de tâches', 'color: #8b5cf6; font-size: 14px;');

// Raccourcis clavier
document.addEventListener('keydown', (e) => {
    // Ctrl/Cmd + K pour focus sur l'input de tâche
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        document.getElementById('taskInput').focus();
    }
    
    // Espace pour démarrer/pause le timer (si pas dans un input)
    if (e.code === 'Space' && e.target.tagName !== 'INPUT') {
        e.preventDefault();
        const startBtn = document.getElementById('startBtn');
        const pauseBtn = document.getElementById('pauseBtn');
        
        if (startBtn.style.display !== 'none') {
            startBtn.click();
        } else {
            pauseBtn.click();
        }
    }
});

// Empêcher le comportement par défaut du défilement sur espace
window.addEventListener('keydown', (e) => {
    if (e.code === 'Space' && e.target.tagName !== 'INPUT') {
        e.preventDefault();
    }
});
