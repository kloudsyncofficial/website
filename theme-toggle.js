const themeToggle = {
    init() {
        this.createToggle();
        this.loadTheme();
        this.attachListeners();
    },

    createToggle() {
        const toggle = document.createElement('div');
        toggle.className = 'theme-toggle-wrapper';
        toggle.innerHTML = `
            <button class="theme-toggle-btn" title="Toggle Theme">
                <span class="theme-icon">🌙</span>
            </button>
        `;
        document.querySelector('.nav-content').appendChild(toggle);
    },

    loadTheme() {
        const saved = localStorage.getItem('theme') || 'dark';
        this.setTheme(saved);
    },

    setTheme(theme) {
        document.body.className = document.body.className.replace(/\b(light|dark)-theme\b/g, '');
        document.body.classList.add(`${theme}-theme`);
        
        const icon = document.querySelector('.theme-icon');
        if (icon) {
            icon.textContent = theme === 'dark' ? '☀️' : '🌙';
        }
        
        localStorage.setItem('theme', theme);
    },

    toggleTheme() {
        const current = localStorage.getItem('theme') || 'dark';
        const next = current === 'dark' ? 'light' : 'dark';
        this.setTheme(next);
    },

    attachListeners() {
        const btn = document.querySelector('.theme-toggle-btn');
        if (btn) {
            btn.addEventListener('click', () => this.toggleTheme());
        }
    }
};

document.addEventListener('DOMContentLoaded', () => themeToggle.init());
