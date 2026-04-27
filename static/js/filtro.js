/* ═══════════════════════════════════════════════════════
   The Spec-Lead Engine — Filtro de Ouro Module
   ═══════════════════════════════════════════════════════ */

const FiltroPage = {
    pollId: null,
    leads: [],
    filter: 'all',
    batchFilter: 'all',
    batches: [],

    render(container) {
        container.innerHTML = `
        <div class="page-header">
            <h1>🏆 Filtro de Ouro</h1>
            <p>Encontre empresas com sites ruins — seus alvos fáceis</p>
        </div>

        <div class="search-bar">
            <div class="input-group">
                <label>Nicho</label>
                <input type="text" id="searchNiche" placeholder="Ex: Arquitetos, Dentistas, Restaurantes...">
            </div>
            <div class="input-group">
                <label>Cidade</label>
                <input type="text" id="searchCity" placeholder="Ex: São Paulo, Campinas...">
            </div>
            <div class="input-group">
                <label>Máx Resultados</label>
                <select id="searchMax">
                    <option value="20">20</option>
                    <option value="30" selected>30</option>
                    <option value="50">50</option>
                </select>
            </div>
            <button class="btn btn-primary" id="btnSearch">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
                Caçar Leads
            </button>
        </div>

        <div id="searchProgress" style="display:none;">
            <div class="card" style="margin-bottom:20px;">
                <div class="flex-between mb-16">
                    <span id="progressMsg" style="font-weight:500;">Iniciando...</span>
                    <span id="progressCount" class="badge badge-neutral">0/0</span>
                </div>
                <div class="progress-wrap"><div class="progress-bar" id="progressBar" style="width:0%"></div></div>
            </div>
        </div>

        <div class="flex-between mb-16" style="flex-wrap: wrap; gap: 12px;">
            <div class="filters-row" id="filtersRow" style="flex:1;">
                <button class="filter-chip active" data-filter="all">Todos</button>
                <button class="filter-chip" data-filter="hot">🔥 Nota &lt; 50</button>
                <button class="filter-chip" data-filter="no-site">Sem Site</button>
                <button class="filter-chip" data-filter="wordpress">WordPress</button>
                <button class="filter-chip" data-filter="analyzed">Já Analisados</button>
            </div>
            <div class="input-group" style="margin: 0; min-width: 200px;">
                <select id="batchFilter" style="padding: 6px 12px; border-radius: 20px; font-size: 0.85rem; background: var(--surface); color: var(--text-normal); border: 1px solid var(--border);">
                    <option value="all">📦 Todas as remessas</option>
                    <option value="latest">🆕 Última remessa</option>
                </select>
            </div>
            <div style="display:flex; gap:12px; align-items:center;">
                <div class="input-group" style="margin: 0;">
                    <input type="text" id="searchCaptured" placeholder="🔍 Pesquisar capturados..." style="padding: 6px 12px; border-radius: 20px; font-size: 0.85rem; width: 220px;" />
                </div>
                <button class="btn btn-accent btn-sm" id="btnBatchAnalyze" disabled>🚀 Analisar Todos</button>
            </div>
        </div>

        <div id="leadsTable"></div>`;
    },

    init() {
        document.getElementById('btnSearch').addEventListener('click', () => this.startSearch());
        document.getElementById('btnBatchAnalyze').addEventListener('click', () => this.batchAnalyze());

        document.getElementById('searchNiche').addEventListener('keydown', e => { if (e.key === 'Enter') this.startSearch(); });
        document.getElementById('searchCity').addEventListener('keydown', e => { if (e.key === 'Enter') this.startSearch(); });

        document.getElementById('searchCaptured').addEventListener('input', (e) => {
            this.searchQuery = e.target.value.toLowerCase();
            this.renderTable();
        });

        document.getElementById('batchFilter').addEventListener('change', (e) => {
            this.batchFilter = e.target.value;
            this.renderTable();
        });

        document.querySelectorAll('#filtersRow .filter-chip').forEach(btn => {
            btn.addEventListener('click', () => {
                document.querySelectorAll('#filtersRow .filter-chip').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                this.filter = btn.dataset.filter;
                this.renderTable();
            });
        });

        this.loadLeads();
        this.loadBatches();
    },

    destroy() {
        if (this.pollId) clearInterval(this.pollId);
    },

    async loadLeads() {
        try {
            const allLeads = await App.get('/api/leads');
            // Remove os leads do Instagram para manter esta aba apenas para Google Maps
            this.leads = allLeads.filter(l => !l.search_query || !l.search_query.startsWith('[INSTA]'));
            this.renderTable();
        } catch {}
    },

    async loadBatches() {
        try {
            this.batches = await App.get('/api/search-batches?source=maps');
            const sel = document.getElementById('batchFilter');
            // Keep the first two options (all + latest), remove old dynamic ones
            while (sel.options.length > 2) sel.remove(2);
            this.batches.forEach(b => {
                if (!b.search_query) return;
                const opt = document.createElement('option');
                opt.value = b.search_query;
                const date = b.last_at ? new Date(b.last_at).toLocaleDateString('pt-BR') : '';
                opt.textContent = `${b.search_query} (${b.lead_count} leads — ${date})`;
                sel.appendChild(opt);
            });
        } catch {}
    },

    async startSearch() {
        const niche = document.getElementById('searchNiche').value.trim();
        const city = document.getElementById('searchCity').value.trim();
        const max = parseInt(document.getElementById('searchMax').value);
        if (!niche || !city) return App.toast('Preencha o nicho e a cidade', 'warning');

        document.getElementById('btnSearch').disabled = true;
        document.getElementById('searchProgress').style.display = 'block';

        try {
            const { job_id } = await App.post('/api/search', { niche, city, max_results: max });
            this.pollId = App.poll(`/api/search/${job_id}/status`, (data) => {
                document.getElementById('progressMsg').textContent = data.message || 'Processando...';
                const pct = data.total > 0 ? Math.round((data.progress / data.total) * 100) : 0;
                document.getElementById('progressBar').style.width = pct + '%';
                document.getElementById('progressCount').textContent = `${data.progress || 0}/${data.total || '?'}`;

                if (data.status === 'done' || data.status === 'error') {
                    document.getElementById('btnSearch').disabled = false;
                    if (data.status === 'done') {
                        App.toast(`✅ ${data.results?.length || 0} leads encontrados para "${niche} ${city}"`, 'success');
                        this.loadLeads();
                        this.loadBatches();
                    } else {
                        App.toast(data.message || 'Erro no scraping', 'error');
                    }
                    setTimeout(() => {
                        document.getElementById('searchProgress').style.display = 'none';
                    }, 2000);
                    return true;
                }
                return false;
            }, 2000);
        } catch {
            document.getElementById('btnSearch').disabled = false;
            document.getElementById('searchProgress').style.display = 'none';
        }
    },

    getFilteredLeads() {
        let list = this.leads;

        // Filtro de remessa
        if (this.batchFilter === 'latest' && this.batches.length > 0) {
            const latestQuery = this.batches[0].search_query;
            list = list.filter(l => l.search_query === latestQuery);
        } else if (this.batchFilter && this.batchFilter !== 'all') {
            list = list.filter(l => l.search_query === this.batchFilter);
        }
        
        switch (this.filter) {
            case 'hot': list = list.filter(l => l.mobile_score !== null && l.mobile_score < 50); break;
            case 'no-site': list = list.filter(l => !l.website); break;
            case 'wordpress': list = list.filter(l => l.is_wordpress === 1); break;
            case 'analyzed': list = list.filter(l => l.mobile_score !== null); break;
        }

        if (this.searchQuery) {
            list = list.filter(l => 
                l.name.toLowerCase().includes(this.searchQuery) || 
                (l.category && l.category.toLowerCase().includes(this.searchQuery)) ||
                (l.address && l.address.toLowerCase().includes(this.searchQuery))
            );
        }

        return list;
    },

    renderTable() {
        const filtered = this.getFilteredLeads();
        const el = document.getElementById('leadsTable');
        const batchBtn = document.getElementById('btnBatchAnalyze');

        if (filtered.length === 0) {
            el.innerHTML = `<div class="empty-state">
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
                <h3>Nenhum lead encontrado</h3>
                <p>Use a busca acima para caçar leads por nicho e cidade.</p>
            </div>`;
            batchBtn.disabled = true;
            return;
        }

        const withSite = filtered.filter(l => l.website);
        batchBtn.disabled = withSite.length === 0;

        el.innerHTML = `
        <div class="table-wrapper">
            <table>
                <thead><tr>
                    <th style="width:40px; text-align:center;">#</th><th>Empresa</th><th>Website</th><th>Mobile</th><th>SEO</th><th>WordPress</th><th>⭐ Google</th><th>Ações</th>
                </tr></thead>
                <tbody>${filtered.map((l, idx) => `<tr data-id="${l.id}">
                    <td style="text-align:center; font-weight:700; color:var(--text-muted); font-size:.82rem;">${idx + 1}</td>
                    <td>
                        <div style="font-weight:600;">${l.name}</div>
                        <div style="font-size:.75rem; color:var(--text-muted);">${l.category || ''} ${l.address ? '• ' + l.address.substring(0, 40) : ''}</div>
                    </td>
                    <td>${l.website ? `<a href="${l.website.startsWith('http') ? l.website : 'https://'+l.website}" target="_blank" style="font-size:.82rem;">${(l.website||'').replace(/https?:\/\/(www\.)?/,'').substring(0,30)}</a>` : '<span class="badge badge-critical">Sem site</span>'}</td>
                    <td>${App.scoreBar(l.mobile_score)}</td>
                    <td>${App.scoreBadge(l.seo_score)}</td>
                    <td>${App.wpBadge(l.is_wordpress, l.wp_confidence)}</td>
                    <td>${l.google_rating ? `⭐ ${l.google_rating} <span style="color:var(--text-muted); font-size:.75rem;">(${l.review_count || 0})</span>` : '—'}</td>
                    <td class="actions-cell">
                        ${l.website ? `<button class="btn-icon" title="Analisar" onclick="FiltroPage.analyzeLead(${l.id})">📊</button>` : ''}
                        <button class="btn-icon" title="Preview" onclick="FiltroPage.goPreview(${l.id})">👁️</button>
                        <button class="btn-icon" title="Pipeline" onclick="FiltroPage.sendToCRM(${l.id})">💬</button>
                        <button class="btn-icon" title="Detalhes" onclick="FiltroPage.showDetails(${l.id})">📋</button>
                        <button class="btn-icon" title="Apagar" onclick="FiltroPage.deleteLead(${l.id})">🗑️</button>
                    </td>
                </tr>`).join('')}</tbody>
            </table>
        </div>
        <p style="color:var(--text-muted); font-size:.78rem; margin-top:8px;">${filtered.length} leads exibidos</p>`;
    },

    async analyzeLead(id) {
        App.toast('Analisando site... aguarde ~15s', 'info');
        try {
            const [ps, wp] = await Promise.all([
                App.post(`/api/leads/${id}/pagespeed`),
                App.post(`/api/leads/${id}/detect-wp`)
            ]);
            const label = ps.mobile_score < 50 ? '🔥 Lead QUENTE!' : ps.mobile_score < 90 ? '⚠️ Pode melhorar' : '✅ Site bom';
            App.toast(`${label} — Mobile: ${ps.mobile_score} | SEO: ${ps.seo_score}`, ps.mobile_score < 50 ? 'error' : 'success');
            this.loadLeads();
        } catch {}
    },

    async batchAnalyze() {
        const withSite = this.getFilteredLeads().filter(l => l.website && l.mobile_score === null);
        if (withSite.length === 0) return App.toast('Todos os leads com site já foram analisados', 'warning');

        const ids = withSite.map(l => l.id);
        App.toast(`Analisando ${ids.length} leads em lote...`, 'info');
        try {
            const { job_id } = await App.post('/api/batch-analyze', { lead_ids: ids });
            this.pollId = App.poll(`/api/search/${job_id}/status`, (data) => {
                if (data.status === 'done') {
                    App.toast('✅ Análise em lote concluída!', 'success');
                    this.loadLeads();
                    return true;
                }
                return false;
            }, 3000);
        } catch {}
    },

    goPreview(id) {
        window.location.hash = 'previewer';
        setTimeout(() => {
            if (PreviewerPage.loadLead) PreviewerPage.loadLead(id);
        }, 300);
    },

    async sendToCRM(id) {
        await App.put(`/api/leads/${id}`, { status: 'contatado' });
        App.toast('Lead movido para o CRM!', 'success');
        this.loadLeads();
    },

    showDetails(id) {
        const l = this.leads.find(x => x.id === id);
        if (!l) return;
        App.openModal(`
            <h2 style="margin-bottom:16px;">${l.name}</h2>
            <div style="display:grid; grid-template-columns:1fr 1fr; gap:12px; font-size:.88rem;">
                <div><strong>Categoria:</strong> ${l.category || '—'}</div>
                <div><strong>Endereço:</strong> ${l.address || '—'}</div>
                <div><strong>Telefone:</strong> ${l.phone || '—'}</div>
                <div><strong>Website:</strong> ${l.website ? `<a href="${l.website}" target="_blank">${l.website}</a>` : '—'}</div>
                <div><strong>Google Rating:</strong> ${l.google_rating || '—'} (${l.review_count || 0} avaliações)</div>
                <div><strong>Status:</strong> ${App.statusLabel(l.status)}</div>
                <div><strong>Mobile Score:</strong> ${l.mobile_score ?? '—'}</div>
                <div><strong>SEO Score:</strong> ${l.seo_score ?? '—'}</div>
                <div><strong>WordPress:</strong> ${l.is_wordpress ? 'Sim (' + l.wp_confidence + ')' : l.wp_confidence ? 'Não' : '—'}</div>
                <div><strong>Busca:</strong> ${l.search_query || '—'}</div>
            </div>
            ${l.phone ? `<div class="mt-24"><a class="btn btn-success" href="https://wa.me/55${l.phone.replace(/\D/g,'')}" target="_blank">📱 Abrir WhatsApp</a></div>` : ''}
        `);
    },

    async deleteLead(id) {
        if (!confirm('Tem certeza que deseja excluir este lead definitivamente?')) return;
        try {
            await App.del(`/api/leads/${id}`);
            App.toast('Lead excluído com sucesso!', 'success');
            this.loadLeads();
        } catch {}
    }
};

App.registerPage('filtro', FiltroPage);
