/* ═══════════════════════════════════════════════════════
   The Spec-Lead Engine — App Core (Router + Utils)
   ═══════════════════════════════════════════════════════ */

const App = {
    currentPage: null,
    pages: {},

    // --- API Helpers ---
    async api(url, opts = {}) {
        try {
            const res = await fetch(url, {
                headers: { 'Content-Type': 'application/json', ...opts.headers },
                ...opts,
                body: opts.body ? JSON.stringify(opts.body) : undefined,
            });
            if (opts.raw) return res;
            const data = await res.json();
            if (!res.ok) throw new Error(data.error || `Erro ${res.status}`);
            return data;
        } catch (e) {
            App.toast(e.message, 'error');
            throw e;
        }
    },

    async get(url) { return this.api(url); },
    async post(url, body) { return this.api(url, { method: 'POST', body }); },
    async put(url, body) { return this.api(url, { method: 'PUT', body }); },
    async del(url) { return this.api(url, { method: 'DELETE' }); },

    // --- Toast ---
    toast(msg, type = 'info') {
        const c = document.getElementById('toastContainer');
        const t = document.createElement('div');
        t.className = `toast ${type}`;
        t.innerHTML = `<span class="toast-msg">${msg}</span><span class="toast-close" onclick="this.parentElement.remove()">×</span>`;
        c.appendChild(t);
        setTimeout(() => t.remove(), 4500);
    },

    // --- Modal ---
    openModal(html) {
        document.getElementById('modalBody').innerHTML = html;
        document.getElementById('modalOverlay').classList.add('visible');
    },
    closeModal() {
        document.getElementById('modalOverlay').classList.remove('visible');
    },

    // --- Router ---
    registerPage(name, mod) {
        this.pages[name] = mod;
    },

    navigate(page) {
        if (this.currentPage && this.pages[this.currentPage]?.destroy) {
            this.pages[this.currentPage].destroy();
        }
        this.currentPage = page;
        document.querySelectorAll('.nav-item').forEach(n => {
            n.classList.toggle('active', n.dataset.page === page);
        });
        const mod = this.pages[page];
        const main = document.getElementById('mainContent');
        if (mod) {
            main.innerHTML = '';
            main.classList.add('fade-in');
            mod.render(main);
            if (mod.init) mod.init();
            setTimeout(() => main.classList.remove('fade-in'), 400);
        }
    },

    // --- Score Helpers ---
    scoreClass(score) {
        if (score === null || score === undefined) return '';
        if (score < 50) return 'score-critical';
        if (score < 90) return 'score-warning';
        return 'score-good';
    },
    scoreBadge(score) {
        if (score === null || score === undefined) return '<span class="badge badge-neutral">—</span>';
        const cls = score < 50 ? 'badge-critical' : score < 90 ? 'badge-warning' : 'badge-good';
        return `<span class="badge ${cls}">${score}</span>`;
    },
    scoreBar(score) {
        if (score === null || score === undefined) return '<span class="badge badge-neutral">N/A</span>';
        const cls = this.scoreClass(score);
        return `<div class="score-bar-wrap ${cls}">
            <div class="score-bar"><div class="score-bar-fill" style="width:${score}%"></div></div>
            <span class="score-value">${score}</span>
        </div>`;
    },

    wpBadge(isWp, confidence) {
        if (isWp === null || isWp === undefined) return '<span class="badge badge-neutral">—</span>';
        if (isWp) return `<span class="badge badge-wp">WP (${confidence || '?'})</span>`;
        return '<span class="badge badge-good">Não</span>';
    },

    statusLabel(s) {
        const map = {
            novo: '🆕 Novo', contatado: '📞 Contatado', demo_enviada: '🎨 Demo Enviada',
            reuniao: '📅 Reunião', fechado: '✅ Fechado', descartado: '🚫 Descartado'
        };
        return map[s] || s;
    },

    // --- Polling ---
    poll(url, cb, interval = 2000) {
        const id = setInterval(async () => {
            try {
                const data = await this.get(url);
                const done = cb(data);
                if (done) clearInterval(id);
            } catch { clearInterval(id); }
        }, interval);
        return id;
    },

    // --- Init ---
    init() {
        // Modal close
        document.getElementById('modalClose').addEventListener('click', () => this.closeModal());
        document.getElementById('modalOverlay').addEventListener('click', (e) => {
            if (e.target === e.currentTarget) this.closeModal();
        });

        // Nav clicks
        document.querySelectorAll('.nav-item').forEach(n => {
            n.addEventListener('click', (e) => {
                e.preventDefault();
                const page = n.dataset.page;
                window.location.hash = page;
            });
        });

        // Hash routing
        window.addEventListener('hashchange', () => {
            const page = window.location.hash.slice(1) || 'dashboard';
            this.navigate(page);
        });

        // Check API key status
        this.checkApiKey();

        // Initial route
        const page = window.location.hash.slice(1) || 'dashboard';
        this.navigate(page);
    },

    async checkApiKey() {
        try {
            const stats = await this.get('/api/stats');
            const el = document.getElementById('apiStatus');
            el.innerHTML = '<div class="status-dot active"></div><span>Sistema Online</span>';
        } catch {
            const el = document.getElementById('apiStatus');
            el.innerHTML = '<div class="status-dot error"></div><span>Erro de conexão</span>';
        }
    }
};

document.addEventListener('DOMContentLoaded', () => App.init());
