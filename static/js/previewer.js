/* ═══════════════════════════════════════════════════════
   The Spec-Lead Engine — Instant Hero Previewer Module
   React template preview with client data injection + project download
   ═══════════════════════════════════════════════════════ */

const PreviewerPage = {
    templates: [],
    selectedTemplate: null,
    currentLeadId: null,

    render(container) {
        container.innerHTML = `
        <div class="page-header">
            <h1>🎨 Instant Hero Previewer</h1>
            <p>Personalize o template com os dados do cliente e baixe o projeto pronto para deploy</p>
        </div>

        <div class="previewer-layout">
            <div class="previewer-controls">

                <!-- Lead Select -->
                <div class="card">
                    <h3 style="margin-bottom:14px; font-size:.95rem;">📋 Lead</h3>
                    <div class="input-group mb-16">
                        <label>Vincular a um lead</label>
                        <select id="prevLeadSelect"><option value="">— Selecione ou preencha manual —</option></select>
                    </div>
                </div>

                <!-- Client Data -->
                <div class="card">
                    <h3 style="margin-bottom:14px; font-size:.95rem;">👤 Dados do Cliente</h3>

                    <div class="input-group mb-16">
                        <label>Nome da Empresa *</label>
                        <input type="text" id="prevCompany" placeholder="Ex: MX Arquitetos">
                    </div>

                    <div class="input-group mb-16">
                        <label>WhatsApp</label>
                        <input type="text" id="prevPhone" placeholder="5516999998888">
                    </div>

                    <div class="input-group mb-16">
                        <label>Localização</label>
                        <input type="text" id="prevLocation" placeholder="Campinas — SP">
                    </div>

                    <div class="input-group mb-16">
                        <label>URL Foto Retrato (opcional)</label>
                        <input type="url" id="prevPortrait" placeholder="https://... foto do profissional">
                        <small style="color:var(--text-muted); font-size:.7rem;">Se vazio, usa foto genérica profissional</small>
                    </div>

                    <div class="input-group mb-16">
                        <label>URL Foto Hero / Projeto (opcional)</label>
                        <input type="url" id="prevHero" placeholder="https://... fachada/projeto">
                        <small style="color:var(--text-muted); font-size:.7rem;">Se vazio, usa foto de arquitetura genérica</small>
                    </div>
                </div>

                <!-- Template Select -->
                <div class="card">
                    <h3 style="margin-bottom:14px; font-size:.95rem;">🎨 Template</h3>
                    <div id="templateGrid" class="template-grid">
                        <div style="color:var(--text-muted); font-size:.85rem;">Carregando...</div>
                    </div>
                </div>

                <!-- Actions -->
                <button class="btn btn-primary" id="btnPreview" style="width:100%;">
                    👁️ Gerar Preview Personalizado
                </button>

                <button class="btn btn-accent" id="btnDownload" style="width:100%;">
                    📦 Baixar Projeto Completo (React)
                </button>

                <button class="btn btn-success" id="btnOpenTab" style="width:100%; display:none;">
                    🌐 Abrir Preview em Nova Aba
                </button>
            </div>

            <div class="preview-frame">
                <div class="preview-frame-header">
                    <div class="preview-dot r"></div>
                    <div class="preview-dot y"></div>
                    <div class="preview-dot g"></div>
                    <span class="preview-url" id="previewUrl">Preencha os dados e clique em "Gerar Preview"</span>
                </div>
                <iframe id="previewIframe" srcdoc="<html><body style='background:#0a0a0f;color:#555;display:flex;align-items:center;justify-content:center;height:100vh;font-family:Inter,sans-serif;'><div style='text-align:center;'><p style='font-size:48px;margin-bottom:16px;'>🎨</p><p style='color:#888;font-size:14px;line-height:1.8;'>Preencha o <strong style=color:#7c6cf0>Nome da Empresa</strong><br>selecione um template<br>e clique em <strong style=color:#7c6cf0>Gerar Preview</strong></p></div></body></html>"></iframe>
            </div>
        </div>`;
    },

    init() {
        document.getElementById('btnPreview').addEventListener('click', () => this.generatePreview());
        document.getElementById('btnDownload').addEventListener('click', () => this.downloadProject());
        document.getElementById('btnOpenTab').addEventListener('click', () => this.openPreviewTab());

        document.getElementById('prevLeadSelect').addEventListener('change', (e) => {
            if (e.target.value) this.loadLead(parseInt(e.target.value));
        });

        this.loadLeadsList();
        this.loadTemplates();
    },

    async loadLeadsList() {
        try {
            const leads = await App.get('/api/leads');
            const sel = document.getElementById('prevLeadSelect');
            leads.forEach(l => {
                const opt = document.createElement('option');
                opt.value = l.id;
                opt.textContent = `${l.name} ${l.mobile_score !== null ? '(Mobile: ' + l.mobile_score + ')' : ''}`;
                sel.appendChild(opt);
            });
        } catch {}
    },

    async loadTemplates() {
        try {
            this.templates = await App.get('/api/templates');
            const grid = document.getElementById('templateGrid');

            if (this.templates.length === 0) {
                grid.innerHTML = '<p style="color:var(--text-muted);">Nenhum template encontrado</p>';
                return;
            }

            grid.innerHTML = this.templates.map((t, i) => `
                <div class="template-option ${i === 0 ? 'selected' : ''}" data-tpl="${t.id}" onclick="PreviewerPage.selectTemplate('${t.id}')">
                    <div style="width:100%;height:80px;background:linear-gradient(135deg, #1a1a2e, #2d2d44);border-radius:4px;margin-bottom:6px;display:flex;align-items:center;justify-content:center;">
                        <span style="font-size:1.5rem;">🏛️</span>
                    </div>
                    <span style="font-weight:600;">${t.name || t.id}</span>
                    <div style="font-size:.65rem; color:var(--text-muted); margin-top:2px;">${t.description || ''}</div>
                </div>`).join('');

            this.selectedTemplate = this.templates[0].id;
        } catch (e) {
            console.error('Templates error:', e);
        }
    },

    selectTemplate(id) {
        this.selectedTemplate = id;
        document.querySelectorAll('.template-option').forEach(o => {
            o.classList.toggle('selected', o.dataset.tpl === id);
        });
    },

    getClientData() {
        return {
            template_id: this.selectedTemplate,
            company_name: document.getElementById('prevCompany').value.trim(),
            phone: document.getElementById('prevPhone').value.trim(),
            location: document.getElementById('prevLocation').value.trim(),
            portrait_url: document.getElementById('prevPortrait').value.trim(),
            hero_url: document.getElementById('prevHero').value.trim(),
        };
    },

    async generatePreview() {
        const data = this.getClientData();
        if (!data.company_name) return App.toast('Preencha o Nome da Empresa', 'warning');
        if (!data.template_id) return App.toast('Selecione um template', 'warning');

        const btn = document.getElementById('btnPreview');
        btn.disabled = true;
        btn.textContent = '⏳ Gerando preview...';

        try {
            const res = await fetch('/api/preview', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data),
            });
            const result = await res.json();
            const iframe = document.getElementById('previewIframe');
            iframe.removeAttribute('srcdoc');
            // Add cache-busting param so the iframe reloads with new data
            iframe.src = result.preview_url + '?t=' + Date.now();

            this._previewUrl = result.preview_url;

            const slug = data.company_name.toLowerCase().replace(/\s+/g, '-');
            document.getElementById('previewUrl').textContent = `preview://${slug}.com`;
            document.getElementById('btnOpenTab').style.display = 'block';

            // Save to lead if linked
            if (this.currentLeadId) {
                App.put(`/api/leads/${this.currentLeadId}`, {
                    selected_template: data.template_id,
                });
            }

            App.toast('Preview gerado com dados do cliente! 🎉', 'success');
        } catch (e) {
            App.toast('Erro ao gerar preview', 'error');
        }

        btn.disabled = false;
        btn.textContent = '👁️ Gerar Preview Personalizado';
    },

    async downloadProject() {
        const data = this.getClientData();
        if (!data.company_name) return App.toast('Preencha o Nome da Empresa', 'warning');
        if (!data.template_id) return App.toast('Selecione um template', 'warning');

        const btn = document.getElementById('btnDownload');
        btn.disabled = true;
        btn.textContent = '⏳ Preparando projeto...';

        try {
            const res = await fetch(`/api/templates/${data.template_id}/download-project`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data),
            });

            if (!res.ok) throw new Error('Falha no download');

            const blob = await res.blob();
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            const slug = data.company_name.toLowerCase().replace(/\s+/g, '-');
            a.href = url;
            a.download = `${slug}.zip`;
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            URL.revokeObjectURL(url);

            App.toast('📦 Projeto React baixado! Abra no VS Code, rode npm install && npm run dev', 'success');
        } catch (e) {
            App.toast('Erro ao baixar projeto', 'error');
        }

        btn.disabled = false;
        btn.textContent = '📦 Baixar Projeto Completo (React)';
    },

    openPreviewTab() {
        const data = this.getClientData();
        if (!data.template_id) return;

        // Open a blob URL with the preview HTML
        const iframe = document.getElementById('previewIframe');
        if (iframe.srcdoc) {
            const blob = new Blob([iframe.srcdoc], { type: 'text/html' });
            const url = URL.createObjectURL(blob);
            window.open(url, '_blank');
        } else {
            window.open(`/template-preview/${data.template_id}/`, '_blank');
        }
    },

    async loadLead(id) {
        try {
            const l = await App.get(`/api/leads/${id}`);
            this.currentLeadId = l.id;
            document.getElementById('prevCompany').value = l.name || '';
            document.getElementById('prevPhone').value = l.phone || '';
            if (l.selected_template) this.selectTemplate(l.selected_template);
        } catch {}
    }
};

App.registerPage('previewer', PreviewerPage);
