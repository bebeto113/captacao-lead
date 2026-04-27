/* ═══════════════════════════════════════════════════════
   The Spec-Lead Engine — Filtro Inster Module
   ═══════════════════════════════════════════════════════ */

const FiltroInsterPage = {
    pollId: null,
    leads: [],
    batchFilter: 'all',
    batches: [],

    render(container) {
        container.innerHTML = `
        <div class="page-header">
            <h1>📸 Filtro Inster</h1>
            <p>Encontre perfis pouco explorados no Instagram para vender Biolinks ou Sites</p>
        </div>

        <div class="search-bar" style="border-left: 4px solid #E1306C;">
            <div class="input-group">
                <label>Palavra-chave / Hashtag</label>
                <input type="text" id="insterNiche" placeholder="Ex: dentista, pizzaria, #arquitetura...">
            </div>
            <div class="input-group">
                <label>Cidade / Localização</label>
                <input type="text" id="insterCity" placeholder="Ex: São Paulo, Campinas...">
            </div>
            <div class="input-group">
                <label>Máx Resultados</label>
                <select id="insterMax">
                    <option value="20">20</option>
                    <option value="40" selected>40</option>
                    <option value="60">60</option>
                </select>
            </div>
            <button class="btn btn-primary" id="btnInsterSearch" style="background: linear-gradient(45deg, #f09433 0%, #e6683c 25%, #dc2743 50%, #cc2366 75%, #bc1888 100%); border: none;">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
                Caçar Perfis
            </button>
        </div>

        <div id="insterProgress" style="display:none;">
            <div class="card" style="margin-bottom:20px;">
                <div class="flex-between mb-16">
                    <span id="insterProgressMsg" style="font-weight:500;">Iniciando busca no Instagram...</span>
                    <span id="insterProgressCount" class="badge badge-neutral">0/0</span>
                </div>
                <div class="progress-wrap"><div class="progress-bar" id="insterProgressBar" style="width:0%; background: #E1306C;"></div></div>
            </div>
        </div>

        <div class="flex-between mb-16" style="flex-wrap: wrap; gap: 12px;">
            <div class="input-group" style="margin: 0; min-width: 200px;">
                <select id="insterBatchFilter" style="padding: 6px 12px; border-radius: 20px; font-size: 0.85rem; background: var(--surface); color: var(--text-normal); border: 1px solid var(--border);">
                    <option value="all">📦 Todas as remessas</option>
                    <option value="latest">🆕 Última remessa</option>
                </select>
            </div>
            <div style="display:flex; gap:12px; align-items:center;">
                <div class="input-group" style="margin: 0;">
                    <input type="text" id="searchInsterCaptured" placeholder="🔍 Pesquisar perfis..." style="padding: 6px 12px; border-radius: 20px; font-size: 0.85rem; width: 220px;" />
                </div>
            </div>
        </div>

        <div id="insterTable"></div>`;
    },

    init() {
        document.getElementById('btnInsterSearch').addEventListener('click', () => this.startSearch());
        document.getElementById('insterNiche').addEventListener('keydown', e => { if (e.key === 'Enter') this.startSearch(); });
        document.getElementById('insterCity').addEventListener('keydown', e => { if (e.key === 'Enter') this.startSearch(); });

        document.getElementById('searchInsterCaptured').addEventListener('input', (e) => {
            this.searchQuery = e.target.value.toLowerCase();
            this.renderTable();
        });

        document.getElementById('insterBatchFilter').addEventListener('change', (e) => {
            this.batchFilter = e.target.value;
            this.renderTable();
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
            // Filtrar apenas leads que vieram da busca do Insta
            this.leads = allLeads.filter(l => l.search_query && l.search_query.startsWith('[INSTA]'));
            this.renderTable();
        } catch {}
    },

    async loadBatches() {
        try {
            this.batches = await App.get('/api/search-batches?source=insta');
            const sel = document.getElementById('insterBatchFilter');
            while (sel.options.length > 2) sel.remove(2);
            this.batches.forEach(b => {
                if (!b.search_query) return;
                const opt = document.createElement('option');
                opt.value = b.search_query;
                const label = b.search_query.replace('[INSTA] ', '');
                const date = b.last_at ? new Date(b.last_at).toLocaleDateString('pt-BR') : '';
                opt.textContent = `${label} (${b.lead_count} perfis — ${date})`;
                sel.appendChild(opt);
            });
        } catch {}
    },

    async startSearch() {
        const niche = document.getElementById('insterNiche').value.trim();
        const city = document.getElementById('insterCity').value.trim();
        const max = parseInt(document.getElementById('insterMax').value);
        if (!niche || !city) return App.toast('Preencha a palavra-chave e a localização', 'warning');

        document.getElementById('btnInsterSearch').disabled = true;
        document.getElementById('insterProgress').style.display = 'block';

        try {
            const { job_id } = await App.post('/api/search-insta', { niche, city, max_results: max });
            this.pollId = App.poll(`/api/search-insta/${job_id}/status`, (data) => {
                document.getElementById('insterProgressMsg').textContent = data.message || 'Processando...';
                const pct = data.total > 0 ? Math.round((data.progress / data.total) * 100) : 0;
                document.getElementById('insterProgressBar').style.width = pct + '%';
                document.getElementById('insterProgressCount').textContent = `${data.progress || 0}/${data.total || '?'}`;

                if (data.status === 'done' || data.status === 'error') {
                    document.getElementById('btnInsterSearch').disabled = false;
                    if (data.status === 'done') {
                        App.toast(`✅ ${data.results?.length || 0} perfis encontrados!`, 'success');
                        this.loadLeads();
                        this.loadBatches();
                    } else {
                        App.toast(data.message || 'Erro no scraping', 'error');
                    }
                    setTimeout(() => {
                        document.getElementById('insterProgress').style.display = 'none';
                    }, 2000);
                    return true;
                }
                return false;
            }, 2000);
        } catch {
            document.getElementById('btnInsterSearch').disabled = false;
            document.getElementById('insterProgress').style.display = 'none';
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

        if (this.searchQuery) {
            list = list.filter(l => 
                l.name.toLowerCase().includes(this.searchQuery) || 
                (l.website && l.website.toLowerCase().includes(this.searchQuery)) ||
                (l.notes && l.notes.toLowerCase().includes(this.searchQuery))
            );
        }
        return list;
    },

    renderTable() {
        const filtered = this.getFilteredLeads();
        const el = document.getElementById('insterTable');

        if (filtered.length === 0) {
            el.innerHTML = `<div class="empty-state">
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#E1306C" stroke-width="1.5"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
                <h3>Nenhum perfil encontrado</h3>
                <p>Use a busca acima para caçar perfis do Instagram por nicho e cidade.</p>
            </div>`;
            return;
        }

        el.innerHTML = `
        <div class="table-wrapper">
            <table>
                <thead><tr>
                    <th>Perfil</th><th>Link</th><th>Bio / Info</th><th>Status</th><th>Ações</th>
                </tr></thead>
                <tbody>${filtered.map(l => {
                    let username = l.name;
                    if (l.website) {
                        try {
                            const urlParts = l.website.split('/');
                            if (urlParts.length > 3) username = '@' + urlParts[3];
                        } catch(e) {}
                    }
                    return `<tr data-id="${l.id}">
                    <td>
                        <div style="font-weight:600;">${l.name}</div>
                        <div style="font-size:.75rem; color:#E1306C; font-weight: 500;">${username}</div>
                    </td>
                    <td>${l.website ? `<a href="${l.website}" target="_blank" style="font-size:.82rem; color: var(--text-normal);">Abrir Perfil ↗</a>` : '—'}</td>
                    <td style="max-width: 300px;">
                        <div style="font-size:0.8rem; color:var(--text-muted); white-space:pre-wrap; max-height:60px; overflow:hidden; text-overflow:ellipsis;">${l.notes || '—'}</div>
                    </td>
                    <td>${App.statusLabel(l.status)}</td>
                    <td class="actions-cell">
                        ${l.website ? `<a class="btn-icon" title="Abrir Instagram" href="${l.website}" target="_blank">📸</a>` : ''}
                        <button class="btn-icon" title="Mandar para o Pipeline (CRM)" onclick="FiltroInsterPage.sendToCRM(${l.id})">💬</button>
                        <button class="btn-icon" title="Apagar" onclick="FiltroInsterPage.deleteLead(${l.id})" style="color:var(--danger);">🗑️</button>
                    </td>
                </tr>`}).join('')}</tbody>
            </table>
        </div>
        <p style="color:var(--text-muted); font-size:.78rem; margin-top:8px;">${filtered.length} perfis exibidos</p>`;
    },

    async sendToCRM(id) {
        await App.put(`/api/leads/${id}`, { status: 'contatado' });
        App.toast('Perfil movido para o CRM!', 'success');
        this.loadLeads();
    },

    async deleteLead(id) {
        if (!confirm('Tem certeza que deseja excluir este perfil definitivamente?')) return;
        try {
            await App.del(`/api/leads/${id}`);
            App.toast('Perfil excluído com sucesso!', 'success');
            this.loadLeads();
        } catch {}
    }
};

App.registerPage('filtro-inster', FiltroInsterPage);
