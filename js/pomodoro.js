class PomodoroTimer {
    constructor() {
        this.workDuration = 25 * 60; // 25 minutes en secondes
        this.breakDuration = 5 * 60; // 5 minutes en secondes
        this.longBreakDuration = 15 * 60; // 15 minutes
        
        this.timeLeft = this.workDuration;
        this.isRunning = false;
        this.isBreak = false;
        this.intervalId = null;
        this.completedPomodoros = 0;
        
        this.elements = {
            display: document.getElementById('timerDisplay'),
            label: document.getElementById('timerLabel'),
            startBtn: document.getElementById('startBtn'),
            pauseBtn: document.getElementById('pauseBtn'),
            resetBtn: document.getElementById('resetBtn'),
            progressCircle: document.getElementById('progressCircle'),
            pomodoroCount: document.getElementById('pomodoroCount')
        };
        
        this.initProgressCircle();
        this.loadFromStorage();
        this.bindEvents();
        this.updateDisplay();
    }
    
    initProgressCircle() {
        const radius = 130;
        this.circumference = 2 * Math.PI * radius;
        this.elements.progressCircle.style.strokeDasharray = this.circumference;
        this.elements.progressCircle.style.strokeDashoffset = 0;
    }
    
    bindEvents() {
        this.elements.startBtn.addEventListener('click', () => this.start());
        this.elements.pauseBtn.addEventListener('click', () => this.pause());
        this.elements.resetBtn.addEventListener('click', () => this.reset());
    }
    
    start() {
        if (this.isRunning) return;
        
        this.isRunning = true;
        this.elements.startBtn.style.display = 'none';
        this.elements.pauseBtn.style.display = 'inline-flex';
        
        this.intervalId = setInterval(() => {
            this.timeLeft--;
            this.updateDisplay();
            this.updateProgress();
            
            if (this.timeLeft === 0) {
                this.onTimerComplete();
            }
        }, 1000);
    }
    
    pause() {
        this.isRunning = false;
        clearInterval(this.intervalId);
        this.elements.startBtn.style.display = 'inline-flex';
        this.elements.pauseBtn.style.display = 'none';
    }
    
    reset() {
        this.pause();
        this.timeLeft = this.isBreak ? this.breakDuration : this.workDuration;
        this.updateDisplay();
        this.updateProgress();
    }
    
    onTimerComplete() {
        this.pause();
        
        if (!this.isBreak) {
            // Fin d'une session de travail
            this.completedPomodoros++;
            this.saveToStorage();
            this.updatePomodoroCount();
            
            // Notification
            this.showNotification('Pomodoro terminé !', 'Temps de faire une pause 🎉');
            
            // Passer en mode pause
            this.isBreak = true;
            this.timeLeft = (this.completedPomodoros % 4 === 0) 
                ? this.longBreakDuration 
                : this.breakDuration;
            this.elements.label.textContent = (this.completedPomodoros % 4 === 0) 
                ? 'Longue Pause' 
                : 'Pause';
        } else {
            // Fin de la pause
            this.showNotification('Pause terminée !', 'Prêt pour un nouveau Pomodoro ? 🍅');
            
            this.isBreak = false;
            this.timeLeft = this.workDuration;
            this.elements.label.textContent = 'Focus Time';
        }
        
        this.updateDisplay();
        this.updateProgress();
    }
    
    updateDisplay() {
        const minutes = Math.floor(this.timeLeft / 60);
        const seconds = this.timeLeft % 60;
        
        this.elements.display.textContent = 
            `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
        
        // Mettre à jour le titre de la page
        document.title = `${this.elements.display.textContent} - PomodoList`;
    }
    
    updateProgress() {
        const totalDuration = this.isBreak ? this.breakDuration : this.workDuration;
        const progress = (totalDuration - this.timeLeft) / totalDuration;
        const offset = this.circumference * (1 - progress);
        
        this.elements.progressCircle.style.strokeDashoffset = offset;
    }
    
    updatePomodoroCount() {
        const today = new Date().toDateString();
        const savedData = JSON.parse(localStorage.getItem('pomodoroData') || '{}');
        
        if (savedData.date !== today) {
            savedData.todayCount = 1;
            savedData.date = today;
        } else {
            savedData.todayCount = (savedData.todayCount || 0) + 1;
        }
        
        localStorage.setItem('pomodoroData', JSON.stringify(savedData));
        this.elements.pomodoroCount.textContent = savedData.todayCount;
    }
    
    loadFromStorage() {
        const today = new Date().toDateString();
        const savedData = JSON.parse(localStorage.getItem('pomodoroData') || '{}');
        
        if (savedData.date === today) {
            this.elements.pomodoroCount.textContent = savedData.todayCount || 0;
        } else {
            this.elements.pomodoroCount.textContent = 0;
        }
        
        this.completedPomodoros = savedData.totalCount || 0;
    }
    
    saveToStorage() {
        const savedData = JSON.parse(localStorage.getItem('pomodoroData') || '{}');
        savedData.totalCount = this.completedPomodoros;
        localStorage.setItem('pomodoroData', JSON.stringify(savedData));
    }
    
    showNotification(title, body) {
        // Vérifier si les notifications sont supportées
        if (!('Notification' in window)) {
            return;
        }
        
        // Demander la permission si ce n'est pas déjà fait
        if (Notification.permission === 'granted') {
            new Notification(title, { 
                body, 
                icon: '/assets/icons/icon-192x192.png',
                badge: '/assets/icons/icon-192x192.png'
            });
        } else if (Notification.permission !== 'denied') {
            Notification.requestPermission().then(permission => {
                if (permission === 'granted') {
                    new Notification(title, { body });
                }
            });
        }
        
        // Jouer un son (optionnel)
        const audio = new Audio('data:audio/wav;base64,UklGRnoGAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQoGAACBhYqFbF1fdJivrJBhNjVgodDbq2EcBj+a2/LDciUFLIHO8tiJNwgZaLvt559NEAxQp+PwtmMcBjiR1/LMeSwFJHfH8N2QQAoUXrTp66hVFApGn+DyvmwhBSl+zO/aiTIHGGS56+OhRw==');
        audio.play().catch(() => {});
    }
    
    getTotalPomodoros() {
        const savedData = JSON.parse(localStorage.getItem('pomodoroData') || '{}');
        return savedData.totalCount || 0;
    }
}

// Initialiser le timer
const pomodoroTimer = new PomodoroTimer();
