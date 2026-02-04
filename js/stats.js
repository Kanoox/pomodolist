class StatsManager {
    constructor() {
        this.modal = document.getElementById('statsModal');
        this.statsBtn = document.getElementById('statsBtn');
        this.closeBtn = document.getElementById('closeStatsModal');
        
        this.elements = {
            totalPomodoros: document.getElementById('totalPomodoros'),
            totalTasks: document.getElementById('totalTasks'),
            completedTasks: document.getElementById('completedTasks'),
            completionRate: document.getElementById('completionRate')
        };
        
        this.bindEvents();
    }
    
    bindEvents() {
        this.statsBtn.addEventListener('click', () => this.show());
        this.closeBtn.addEventListener('click', () => this.hide());
        
        // Fermer en cliquant en dehors du modal
        this.modal.addEventListener('click', (e) => {
            if (e.target === this.modal) {
                this.hide();
            }
        });
        
        // Fermer avec la touche Échap
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && this.modal.classList.contains('active')) {
                this.hide();
            }
        });
    }
    
    show() {
        this.updateStats();
        this.modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
    
    hide() {
        this.modal.classList.remove('active');
        document.body.style.overflow = '';
    }
    
    updateStats() {
        // Obtenir les stats des tâches
        const taskStats = taskManager.getStats();
        
        // Obtenir les stats du Pomodoro
        const pomodoroStats = this.getPomodoroStats();
        
        // Mettre à jour l'affichage
        this.elements.totalPomodoros.textContent = pomodoroStats.total;
        this.elements.totalTasks.textContent = taskStats.total;
        this.elements.completedTasks.textContent = taskStats.completed;
        this.elements.completionRate.textContent = `${taskStats.completionRate}%`;
        
        // Animer les nombres
        this.animateNumbers();
    }
    
    getPomodoroStats() {
        const savedData = JSON.parse(localStorage.getItem('pomodoroData') || '{}');
        return {
            total: savedData.totalCount || 0,
            today: savedData.todayCount || 0
        };
    }
    
    animateNumbers() {
        const elements = [
            this.elements.totalPomodoros,
            this.elements.totalTasks,
            this.elements.completedTasks
        ];
        
        elements.forEach(element => {
            const finalValue = parseInt(element.textContent);
            let currentValue = 0;
            const increment = Math.ceil(finalValue / 20);
            const duration = 1000;
            const stepTime = duration / (finalValue / increment);
            
            const timer = setInterval(() => {
                currentValue += increment;
                if (currentValue >= finalValue) {
                    currentValue = finalValue;
                    clearInterval(timer);
                }
                element.textContent = currentValue;
            }, stepTime);
        });
    }
}

// Initialiser le gestionnaire de stats
const statsManager = new StatsManager();
