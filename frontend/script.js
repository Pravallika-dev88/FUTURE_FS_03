// Todo App with Local Storage, Due Dates, Categories, and Dark Mode
class TodoApp {
    constructor() {
        this.todos = [];
        this.currentFilter = 'all';
        this.currentCategoryFilter = 'all';
        this.storageKey = 'todoAppData';
        this.darkModeKey = 'darkMode';
        this.init();
    }

    init() {
        this.loadDarkMode();
        this.loadFromStorage();
        this.setupEventListeners();
        this.render();
    }

    setupEventListeners() {
        // Add todo
        document.getElementById('addBtn').addEventListener('click', () => this.addTodo());
        document.getElementById('todoInput').addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.addTodo();
        });

        // Dark mode toggle
        document.getElementById('darkModeToggle').addEventListener('click', () => this.toggleDarkMode());

        // Filter buttons
        document.querySelectorAll('.filter-btn').forEach(btn => {
            btn.addEventListener('click', (e) => this.setFilter(e.target.dataset.filter));
        });

        // Category filter buttons
        document.querySelectorAll('.category-tag').forEach(btn => {
            btn.addEventListener('click', (e) => this.setCategoryFilter(e.target.dataset.category));
        });

        // Action buttons
        document.getElementById('clearCompletedBtn').addEventListener('click', () => this.clearCompleted());
        document.getElementById('clearAllBtn').addEventListener('click', () => this.clearAll());
    }

    toggleDarkMode() {
        document.body.classList.toggle('dark-mode');
        localStorage.setItem(this.darkModeKey, document.body.classList.contains('dark-mode'));
    }

    loadDarkMode() {
        const isDarkMode = localStorage.getItem(this.darkModeKey) === 'true';
        if (isDarkMode) {
            document.body.classList.add('dark-mode');
        }
    }

    addTodo() {
        const input = document.getElementById('todoInput');
        const dueDateInput = document.getElementById('dueDateInput');
        const categoryInput = document.getElementById('categorySelect');
        const text = input.value.trim();

        if (!text) {
            alert('Please enter a task!');
            return;
        }

        const todo = {
            id: Date.now(),
            text: text,
            completed: false,
            dueDate: dueDateInput.value,
            category: categoryInput.value || 'other',
            createdAt: new Date().toLocaleString()
        };

        this.todos.unshift(todo);
        this.saveToStorage();
        this.render();
        input.value = '';
        dueDateInput.value = '';
        categoryInput.value = '';
        input.focus();
    }

    deleteTodo(id) {
        this.todos = this.todos.filter(todo => todo.id !== id);
        this.saveToStorage();
        this.render();
    }

    toggleTodo(id) {
        const todo = this.todos.find(t => t.id === id);
        if (todo) {
            todo.completed = !todo.completed;
            this.saveToStorage();
            this.render();
        }
    }

    setFilter(filter) {
        this.currentFilter = filter;
        document.querySelectorAll('.filter-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        document.querySelector(`[data-filter="${filter}"]`).classList.add('active');
        this.render();
    }

    setCategoryFilter(category) {
        this.currentCategoryFilter = category;
        document.querySelectorAll('.category-tag').forEach(btn => {
            btn.classList.remove('active');
        });
        document.querySelector(`[data-category="${category}"]`).classList.add('active');
        this.render();
    }

    isOverdue(dueDate) {
        if (!dueDate) return false;
        const due = new Date(dueDate);
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        return due < today;
    }

    isToday(dueDate) {
        if (!dueDate) return false;
        const due = new Date(dueDate);
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        due.setHours(0, 0, 0, 0);
        return due.getTime() === today.getTime();
    }

    isTomorrow(dueDate) {
        if (!dueDate) return false;
        const due = new Date(dueDate);
        const tomorrow = new Date();
        tomorrow.setDate(tomorrow.getDate() + 1);
        tomorrow.setHours(0, 0, 0, 0);
        due.setHours(0, 0, 0, 0);
        return due.getTime() === tomorrow.getTime();
    }

    getFilteredTodos() {
        let filtered = this.todos;

        // Apply status filter
        switch (this.currentFilter) {
            case 'active':
                filtered = filtered.filter(todo => !todo.completed);
                break;
            case 'completed':
                filtered = filtered.filter(todo => todo.completed);
                break;
            case 'overdue':
                filtered = filtered.filter(todo => !todo.completed && this.isOverdue(todo.dueDate));
                break;
            case 'all':
            default:
                break;
        }

        // Apply category filter
        if (this.currentCategoryFilter !== 'all') {
            filtered = filtered.filter(todo => todo.category === this.currentCategoryFilter);
        }

        return filtered;
    }

    updateStats() {
        const total = this.todos.length;
        const completed = this.todos.filter(todo => todo.completed).length;
        const remaining = total - completed;
        const overdue = this.todos.filter(todo => !todo.completed && this.isOverdue(todo.dueDate)).length;

        document.getElementById('totalTasks').textContent = total;
        document.getElementById('completedTasks').textContent = completed;
        document.getElementById('remainingTasks').textContent = remaining;
        document.getElementById('overdueTasks').textContent = overdue;
    }

    formatDueDate(dueDate) {
        if (!dueDate) return '';
        
        if (this.isToday(dueDate)) {
            return '<i class="fas fa-calendar-day"></i> Today';
        } else if (this.isTomorrow(dueDate)) {
            return '<i class="fas fa-calendar-day"></i> Tomorrow';
        } else if (this.isOverdue(dueDate)) {
            return `<i class="fas fa-exclamation-circle"></i> Overdue: ${new Date(dueDate).toLocaleDateString()}`;
        } else {
            return `<i class="fas fa-calendar"></i> ${new Date(dueDate).toLocaleDateString()}`;
        }
    }

    getDueDateClass(todo) {
        if (this.isToday(todo.dueDate)) return 'today';
        if (this.isTomorrow(todo.dueDate)) return 'tomorrow';
        if (this.isOverdue(todo.dueDate)) return 'overdue';
        return '';
    }

    render() {
        const todoList = document.getElementById('todoList');
        const emptyState = document.getElementById('emptyState');
        const filteredTodos = this.getFilteredTodos();

        todoList.innerHTML = '';

        if (filteredTodos.length === 0) {
            emptyState.classList.add('show');
        } else {
            emptyState.classList.remove('show');
            filteredTodos.forEach(todo => {
                const li = document.createElement('li');
                const isOverdue = !todo.completed && this.isOverdue(todo.dueDate);
                li.className = `todo-item ${todo.completed ? 'completed' : ''} ${isOverdue ? 'overdue' : ''}`;
                li.setAttribute('data-category', todo.category);
                
                const dueDateHtml = todo.dueDate ? `<span class="due-date-display ${this.getDueDateClass(todo)}">${this.formatDueDate(todo.dueDate)}</span>` : '';
                
                li.innerHTML = `
                    <input 
                        type="checkbox" 
                        class="checkbox" 
                        ${todo.completed ? 'checked' : ''}
                        onchange="app.toggleTodo(${todo.id})"
                    >
                    <span class="todo-text">${this.escapeHtml(todo.text)}</span>
                    <span class="category-badge ${todo.category}">${todo.category}</span>
                    ${dueDateHtml}
                    <button class="delete-btn" onclick="app.deleteTodo(${todo.id})">
                        <i class="fas fa-trash"></i>
                    </button>
                `;
                todoList.appendChild(li);
            });
        }

        this.updateStats();
    }

    clearCompleted() {
        if (confirm('Are you sure you want to delete all completed tasks?')) {
            this.todos = this.todos.filter(todo => !todo.completed);
            this.saveToStorage();
            this.render();
        }
    }

    clearAll() {
        if (confirm('Are you sure you want to delete ALL tasks? This cannot be undone!')) {
            this.todos = [];
            this.saveToStorage();
            this.render();
        }
    }

    saveToStorage() {
        try {
            localStorage.setItem(this.storageKey, JSON.stringify(this.todos));
        } catch (error) {
            console.error('Error saving to localStorage:', error);
        }
    }

    loadFromStorage() {
        try {
            const data = localStorage.getItem(this.storageKey);
            this.todos = data ? JSON.parse(data) : [];
        } catch (error) {
            console.error('Error loading from localStorage:', error);
            this.todos = [];
        }
    }

    escapeHtml(text) {
        const map = {
            '&': '&amp;',
            '<': '&lt;',
            '>': '&gt;',
            '"': '&quot;',
            "'": '&#039;'
        };
        return text.replace(/[&<>"']/g, m => map[m]);
    }
}

// Initialize app
const app = new TodoApp();