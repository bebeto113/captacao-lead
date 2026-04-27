/* ═══════════════════════════════════════════════════════
   The Spec-Lead Engine — Dashboard Module
   ═══════════════════════════════════════════════════════ */

const DashboardPage = {
    render(container) {
        container.innerHTML = `
        <div class="page-header">
            <h1>⚡ Dashboard</h1>
            <p>Visão geral da sua máquina de captação</p>
        </div>
        <div class="stats-grid" id="statsGrid">
            <div class="stat-card total"><div class="stat-label">Total Leads</div><div class="stat-value skeleton" style="width:60px;height:32px"></div></div>
            <div class="stat-card hot"><div class="stat-label">🔥 Leads Quentes</div><div class="stat-value skeleton" style="width:60px;height:32px"></div></div>
            <div class="stat-card warning"><div class="stat-label">Sem Site</div><div class="stat-value skeleton" style="width:60px;height:32px"></div></div>
            <div class="stat-card success"><div class="stat-label">✅ Fechados</div><div class="stat-value skeleton" style="width:60px;height:32px"></div></div>
        </div>
        <div class="grid-2">
            <div class="card">
                <h3 style="margin-bottom:16px; font-size:1rem;">Pipeline de Vendas</h3>
                <div class="funnel" id="funnelChart"></div>
            </div>
            <div class="card">
                <h3 style="margin-bottom:16px; font-size:1rem;">Buscas Recentes</h3>
                <div id="recentSearches"></div>
            </div>
        </div>`;
        this.loadStats();
    },

    async loadStats() {
        try {
            const data = await App.get('/api/stats');
            const grid = document.getElementById('statsGrid');
            grid.innerHTML = `
                <div class="stat-card total"><div class="stat-label">Total Leads</div><div class="stat-value">${data.total_leads}</div></div>
                <div class="stat-card hot"><div class="stat-label">🔥 Leads Quentes</div><div class="stat-value">${data.hot_leads}</div></div>
                <div class="stat-card warning"><div class="stat-label">Sem Site</div><div class="stat-value">${data.no_site}</div></div>
                <div class="stat-card success"><div class="stat-label">✅ Fechados</div><div class="stat-value">${data.pipeline.fechado}</div></div>`;

            // Funnel
            const p = data.pipeline;
            const max = Math.max(p.novo, p.contatado, p.demo_enviada, p.reuniao, p.fechado, 1);
            const colors = ['var(--primary)', 'var(--accent)', 'var(--warning)', '#a78bfa', 'var(--success)'];
            const labels = ['Novo', 'Contatado', 'Demo Enviada', 'Reunião', 'Fechado'];
            const vals = [p.novo, p.contatado, p.demo_enviada, p.reuniao, p.fechado];
            const funnel = document.getElementById('funnelChart');
            funnel.innerHTML = vals.map((v, i) => `
                <div class="funnel-row">
                    <span class="funnel-label">${labels[i]}</span>
                    <div class="funnel-bar" style="width:${Math.max((v/max)*100, 8)}%; background:${colors[i]}">${v}</div>
                </div>`).join('');

            // Recent searches
            const rs = document.getElementById('recentSearches');
            if (data.recent_searches.length === 0) {
                rs.innerHTML = '<p style="color:var(--text-muted); font-size:.88rem;">Nenhuma busca ainda. Vá ao <a href="#filtro">Filtro de Ouro</a> para começar.</p>';
            } else {
                rs.innerHTML = data.recent_searches.map(s => `
                    <div style="display:flex; justify-content:space-between; padding:8px 0; border-bottom:1px solid var(--border);">
                        <span style="font-weight:500;">${s.query}</span>
                        <span style="color:var(--text-muted); font-size:.82rem;">${s.results_count} leads • ${new Date(s.created_at).toLocaleDateString('pt-BR')}</span>
                    </div>`).join('');
            }
        } catch (e) {
            console.error('Dashboard load error:', e);
        }
    }
};

App.registerPage('dashboard', DashboardPage);
