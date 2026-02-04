class TaskManager {
    constructor() {
        this.tasks = [];
        this.currentFilter = 'all';
        
        this.elements = {
            taskInput: document.getElementById('taskInput'),
            addTaskBtn: document.getElementById('addTaskBtn'),
            taskList: document.getElementById('taskList'),
            clearCompletedBtn: document.getElementById('clearCompletedBtn'),
            filterButtons: document.querySelectorAll('.filter-btn'),
            badgeAll: document.getElementById('badgeAll'),
            badgeActive: document.getElementById('badgeActive'),
            badgeCompleted: document.getElementById('badgeCompleted')
        };
        
        this.loadFromStorage();
        this.bindEvents();
        this.render();
    }
    
    bindEvents() {
        this.elements.addTaskBtn.addEventListener('click', () => this.addTask());
        
        this.elements.taskInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                this.addTask();
            }
        });
        
        this.elements.clearCompletedBtn.addEventListener('click', () => {
            this.clearCompleted();
        });
        
        this.elements.filterButtons.forEach(btn => {
            btn.addEventListener('click', (e) => {
                this.setFilter(e.target.dataset.filter);
            });
        });
    }
    
    addTask() {
        const text = this.elements.taskInput.value.trim();
        
        if (text === '') {
            this.shakeInput();
            return;
        }
        
        const task = {
            id: Date.now(),
            text: text,
            completed: false,
            createdAt: new Date().toISOString()
        };
        
        this.tasks.unshift(task);
        this.elements.taskInput.value = '';
        this.saveToStorage();
        this.render();
        
        // Animation d'ajout
        const taskElement = this.elements.taskList.firstChild;
        if (taskElement) {
            taskElement.style.animation = 'none';
            setTimeout(() => {
                taskElement.style.animation = '';
            }, 10);
        }
    }
    
    deleteTask(id) {
        this.tasks = this.tasks.filter(task => task.id !== id);
        this.saveToStorage();
        this.render();
    }
    
    toggleTask(id) {
        const task = this.tasks.find(t => t.id === id);
        if (task) {
            task.completed = !task.completed;
            this.saveToStorage();
            this.render();
        }
    }
    
    clearCompleted() {
        const completedCount = this.tasks.filter(t => t.completed).length;
        
        if (completedCount === 0) {
            return;
        }
        
        if (confirm(`Supprimer ${completedCount} tâche(s) complétée(s) ?`)) {
            this.tasks = this.tasks.filter(task => !task.completed);
            this.saveToStorage();
            this.render();
        }
    }
    
    setFilter(filter) {
        this.currentFilter = filter;
        
        this.elements.filterButtons.forEach(btn => {
            btn.classList.toggle('active', btn.dataset.filter === filter);
        });
        
        this.render();
    }
    
    getFilteredTasks() {
        switch (this.currentFilter) {
            case 'active':
                return this.tasks.filter(task => !task.completed);
            case 'completed':
                return this.tasks.filter(task => task.completed);
            default:
                return this.tasks;
        }
    }
    
    render() {
        const filteredTasks = this.getFilteredTasks();
        
        // Mettre à jour les badges
        this.elements.badgeAll.textContent = this.tasks.length;
        this.elements.badgeActive.textContent = this.tasks.filter(t => !t.completed).length;
        this.elements.badgeCompleted.textContent = this.tasks.filter(t => t.completed).length;
        
        // Afficher les tâches
        if (filteredTasks.length === 0) {
            this.renderEmptyState();
            return;
        }
        
        this.elements.taskList.innerHTML = filteredTasks.map(task => `
            <div class="task-item ${task.completed ? 'completed' : ''}" data-id="${task.id}">
                <input 
                    type="checkbox" 
                    class="task-checkbox" 
                    ${task.completed ? 'checked' : ''}
                    onchange="taskManager.toggleTask(${task.id})"
                >
                <span class="task-text">${this.escapeHtml(task.text)}</span>
                <button 
                    class="task-delete" 
                    onclick="taskManager.deleteTask(${task.id})"
                    aria-label="Supprimer la tâche"
                >
                    🗑️
                </button>
            </div>
        `).join('');
    }
    
    renderEmptyState() {
        const messages = {
            all: {
                icon: '📝',
                text: 'Aucune tâche pour le moment',
                subtitle: 'Ajoutez votre première tâche ci-dessus'
            },
            active: {
                icon: '🎉',
                text: 'Toutes les tâches sont complétées !',
                subtitle: 'Excellent travail'
            },
            completed: {
                icon: '⏳',
                text: 'Aucune tâche complétée',
                subtitle: 'Commencez à cocher vos tâches'
            }
        };
        
        const message = messages[this.currentFilter];
        
        this.elements.taskList.innerHTML = `
            <div class="empty-state">
                <div class="empty-state-icon">${message.icon}</div>
                <h3>${message.text}</h3>
                <p>${message.subtitle}</p>
            </div>
        `;
    }
    
    shakeInput() {
        this.elements.taskInput.style.animation = 'none';
        setTimeout(() => {
            this.elements.taskInput.style.animation = 'shake 0.5s';
        }, 10);
    }
    
    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }
    
    loadFromStorage() {
        const saved = localStorage.getItem('tasks');
        if (saved) {
            this.tasks = JSON.parse(saved);
        }
    }
    
    saveToStorage() {
        localStorage.setItem('tasks', JSON.stringify(this.tasks));
    }
    
    getStats() {
        return {
            total: this.tasks.length,
            completed: this.tasks.filter(t => t.completed).length,
            active: this.tasks.filter(t => !t.completed).length,
            completionRate: this.tasks.length > 0 
                ? Math.round((this.tasks.filter(t => t.completed).length / this.tasks.length) * 100)
                : 0
        };
    }
}

// Animation de shake pour l'input
const style = document.createElement('style');
style.textContent = `
    @keyframes shake {
        0%, 100% { transform: translateX(0); }
        10%, 30%, 50%, 70%, 90% { transform: translateX(-5px); }
        20%, 40%, 60%, 80% { transform: translateX(5px); }
    }
`;
document.head.appendChild(style);

// Initialiser le gestionnaire de tâches
const taskManager = new TaskManager();
