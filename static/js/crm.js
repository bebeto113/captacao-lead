/* ═══════════════════════════════════════════════════════
   The Spec-Lead Engine — CRM Pipeline Module (Kanban)
   ═══════════════════════════════════════════════════════ */

const CRMPage = {
    leads: [],
    msgTemplates: [],
    columns: [
        { key: 'novo', label: '🆕 Novo', color: 'var(--primary)' },
        { key: 'contatado', label: '📞 Contatado', color: 'var(--accent)' },
        { key: 'demo_enviada', label: '🎨 Demo Enviada', color: 'var(--warning)' },
        { key: 'reuniao', label: '📅 Reunião', color: '#a78bfa' },
        { key: 'fechado', label: '✅ Fechado', color: 'var(--success)' },
    ],

    render(container) {
        container.innerHTML = `
        <div class="page-header flex-between">
            <div>
                <h1>🎯 CRM Pipeline</h1>
                <p>Controle de guerra — arraste leads entre colunas</p>
            </div>
            <div style="display:flex; gap:8px;">
                <button class="btn btn-ghost btn-sm" id="btnEditScripts">✏️ Scripts de Mensagem</button>
                <button class="btn btn-ghost btn-sm" id="btnDiscarded">🚫 Descartados</button>
            </div>
        </div>
        <div class="kanban" id="kanban"></div>`;
    },

    init() {
        document.getElementById('btnEditScripts').addEventListener('click', () => this.showScriptsModal());
        document.getElementById('btnDiscarded').addEventListener('click', () => this.showDiscarded());
        this.loadData();
    },

    async loadData() {
        try {
            [this.leads, this.msgTemplates] = await Promise.all([
                App.get('/api/leads'),
                App.get('/api/message-templates'),
            ]);
            this.renderKanban();
        } catch { }
    },

    renderKanban() {
        const kanban = document.getElementById('kanban');
        kanban.innerHTML = this.columns.map(col => {
            const colLeads = this.leads.filter(l => l.status === col.key);
            return `
            <div class="kanban-col" data-status="${col.key}">
                <div class="kanban-col-header" style="border-top:2px solid ${col.color};">
                    <span>${col.label}</span>
                    <span class="kanban-count">${colLeads.length}</span>
                </div>
                <div class="kanban-cards" data-status="${col.key}"
                     ondragover="CRMPage.onDragOver(event)"
                     ondragleave="CRMPage.onDragLeave(event)"
                     ondrop="CRMPage.onDrop(event)">
                    ${colLeads.map(l => this.renderCard(l)).join('')}
                </div>
            </div>`;
        }).join('');
    },

    renderCard(l) {
        const scoreHtml = l.mobile_score !== null ? App.scoreBadge(l.mobile_score) : '';
        return `
        <div class="kanban-card" draggable="true" data-id="${l.id}"
             ondragstart="CRMPage.onDragStart(event)">
            <div class="kanban-card-name">${l.name}</div>
            <div class="kanban-card-meta">
                ${scoreHtml}
                ${l.phone ? `<span>📱 ${l.phone}</span>` : ''}
                ${l.category ? `<span>${l.category}</span>` : ''}
            </div>
            <div class="kanban-card-actions">
                ${l.phone ? `<button class="btn btn-success btn-sm" onclick="CRMPage.openWhatsApp(${l.id})" title="WhatsApp">📱 Zap</button>` : ''}
                ${l.email || l.website ? `<button class="btn btn-ghost btn-sm" onclick="CRMPage.openEmail(${l.id})" title="Email">📧</button>` : ''}
                <button class="btn btn-ghost btn-sm" onclick="CRMPage.editNotes(${l.id})">📝</button>
                <button class="btn btn-ghost btn-sm" onclick="CRMPage.discardLead(${l.id})" title="Descartar" style="color:var(--danger);">✕</button>
            </div>
        </div>`;
    },

    // --- Drag & Drop ---
    onDragStart(e) {
        e.dataTransfer.setData('text/plain', e.target.dataset.id);
        e.target.classList.add('dragging');
    },
    onDragOver(e) {
        e.preventDefault();
        e.currentTarget.classList.add('drag-over');
    },
    onDragLeave(e) {
        e.currentTarget.classList.remove('drag-over');
    },
    async onDrop(e) {
        e.preventDefault();
        e.currentTarget.classList.remove('drag-over');
        const id = parseInt(e.dataTransfer.getData('text/plain'));
        const newStatus = e.currentTarget.dataset.status;
        try {
            await App.put(`/api/leads/${id}`, { status: newStatus });
            App.toast(`Lead movido para ${App.statusLabel(newStatus)}`, 'success');
            this.loadData();
        } catch { }
    },

    // --- Actions ---
    openWhatsApp(id) {
        const l = this.leads.find(x => x.id === id);
        if (!l || !l.phone) return;

        const wpTemplates = this.msgTemplates.filter(t => t.channel === 'whatsapp');

        if (wpTemplates.length === 0) {
            this.sendWhatsAppMsg(id, `Olá! Vi o site da ${l.name} e preparei uma proposta.`);
            return;
        }

        if (wpTemplates.length === 1) {
            this.sendWhatsAppMsg(id, wpTemplates[0].body);
            return;
        }

        // Show template selection modal
        const optionsHtml = wpTemplates.map((t, index) => {
            const isRec = t.name.toLowerCase().includes('recomendado') || t.is_default;
            return `
            <div class="template-select-card" 
                 style="background: var(--bg-surface); border: 2px solid ${isRec ? 'var(--primary)' : 'var(--border)'}; border-radius: 12px; padding: 20px; cursor: pointer; transition: all 0.2s; position: relative; ${index === 0 ? 'margin-top: 16px;' : ''}"
                 onclick="CRMPage.sendWhatsAppMsg(${id}, \`${t.body.replace(/`/g, '\\`')}\`)"
                 onmouseover="this.style.borderColor='var(--primary)'; this.style.transform='translateY(-2px)';"
                 onmouseout="this.style.borderColor='${isRec ? 'var(--primary)' : 'var(--border)'}'; this.style.transform='translateY(0)';">
                
                ${isRec ? '<div style="position:absolute; top:-12px; right:20px; background:var(--primary); color:#fff; font-size:0.75rem; padding:4px 10px; border-radius:20px; font-weight:bold; box-shadow:0 4px 12px rgba(108,92,231,0.3);">⭐ RECOMENDADO</div>' : ''}
                
                <div style="display:flex; align-items:center; gap:12px; margin-bottom:12px;">
                    <div style="width:40px; height:40px; border-radius:50%; background:rgba(37, 211, 102, 0.1); color:#25D366; display:flex; align-items:center; justify-content:center; font-size:1.2rem; flex-shrink:0;">
                        💬
                    </div>
                    <div>
                        <div style="font-weight:700; font-size:1.1rem; color:var(--text-bright);">${t.name}</div>
                        <div style="font-size:0.8rem; color:var(--text-muted);">Clique para enviar para ${l.name.split(' ')[0]}</div>
                    </div>
                </div>
                
                <div style="background: rgba(0,0,0,0.3); padding: 16px; border-radius: 8px; border-left: 3px solid var(--primary);">
                    <div style="font-size:0.95rem; color:#ffffff; font-weight: 500; white-space:pre-wrap; line-height:1.6;">${t.body}</div>
                </div>
            </div>
            `;
        }).join('');

        App.openModal(`
            <div style="width: 100%; padding: 10px;">
                <div style="text-align:center; margin-bottom: 24px;">
                    <h2 style="font-size: 1.8rem; margin-bottom: 8px;">📱 Escolha a Abordagem</h2>
                    <p style="color:var(--text-muted); font-size: 1rem;">Selecione qual roteiro usar para iniciar a conversa com <strong>${l.name}</strong></p>
                </div>
                
                <div style="display: flex; flex-direction: column; gap: 16px;">
                    ${optionsHtml}
                </div>
            </div>
        `);
    },

    sendWhatsAppMsg(id, bodyTemplate) {
        const l = this.leads.find(x => x.id === id);
        if (!l || !l.phone) return;

        App.closeModal();

        let msg = bodyTemplate.replace(/\{nome\}/g, l.name.split(' ')[0])
            .replace(/\{empresa\}/g, l.name)
            .replace(/\{demo_url\}/g, l.demo_url ? `${window.location.origin}${l.demo_url}` : '[demo não gerada]');

        const phone = l.phone.replace(/\D/g, '');
        const fullPhone = phone.startsWith('55') ? phone : '55' + phone;
        window.open(`https://wa.me/${fullPhone}?text=${encodeURIComponent(msg)}`, '_blank');

        if (l.status === 'novo') {
            App.put(`/api/leads/${id}`, { status: 'contatado' });
            this.loadData();
        }
    },

    openEmail(id) {
        const l = this.leads.find(x => x.id === id);
        if (!l) return;
        const tpl = this.msgTemplates.find(t => t.channel === 'email' && t.is_default) || this.msgTemplates.find(t => t.channel === 'email');
        let subject = tpl?.subject || 'Proposta de site profissional';
        let body = tpl ? tpl.body : `Olá! Vi o site da ${l.name} e tenho uma proposta.`;
        body = body.replace(/\{nome\}/g, l.name.split(' ')[0])
            .replace(/\{empresa\}/g, l.name)
            .replace(/\{demo_url\}/g, l.demo_url ? `${window.location.origin}${l.demo_url}` : '[demo não gerada]');
        window.open(`mailto:${l.email || ''}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`, '_blank');
    },

    editNotes(id) {
        const l = this.leads.find(x => x.id === id);
        if (!l) return;
        App.openModal(`
            <h3 style="margin-bottom:16px;">📝 Notas — ${l.name}</h3>
            <textarea id="noteText" rows="6" style="width:100%;">${l.notes || ''}</textarea>
            <div class="mt-16">
                <button class="btn btn-primary" onclick="CRMPage.saveNotes(${id})">Salvar</button>
            </div>
        `);
    },

    async saveNotes(id) {
        const notes = document.getElementById('noteText').value;
        await App.put(`/api/leads/${id}`, { notes });
        App.closeModal();
        App.toast('Notas salvas!', 'success');
        this.loadData();
    },

    async discardLead(id) {
        await App.put(`/api/leads/${id}`, { status: 'descartado' });
        App.toast('Lead descartado', 'warning');
        this.loadData();
    },

    showDiscarded() {
        const discarded = this.leads.filter(l => l.status === 'descartado');
        App.openModal(`
            <h3 style="margin-bottom:16px;">🚫 Leads Descartados (${discarded.length})</h3>
            ${discarded.length === 0 ? '<p style="color:var(--text-muted);">Nenhum lead descartado.</p>' :
                discarded.map(l => `
                <div style="display:flex; justify-content:space-between; align-items:center; padding:10px 0; border-bottom:1px solid var(--border);">
                    <span>${l.name}</span>
                    <button class="btn btn-ghost btn-sm" onclick="CRMPage.restoreLead(${l.id})">♻️ Restaurar</button>
                </div>`).join('')}
        `);
    },

    async restoreLead(id) {
        await App.put(`/api/leads/${id}`, { status: 'novo' });
        App.closeModal();
        App.toast('Lead restaurado!', 'success');
        this.loadData();
    },

    showScriptsModal() {
        App.openModal(`
            <div class="flex-between" style="margin-bottom:16px;">
                <h3>✏️ Scripts de Mensagem</h3>
                <button class="btn btn-primary btn-sm" onclick="CRMPage.showAddScriptModal()">+ Novo Script</button>
            </div>
            ${this.msgTemplates.map(t => `
                <div class="card" style="margin-bottom:12px;">
                    <div class="flex-between mb-16">
                        <strong>${t.name} (${t.channel})</strong>
                        ${t.is_default ? '<span class="badge badge-good">Padrão</span>' : ''}
                    </div>
                    ${t.subject ? `<div style="font-size:.82rem; color:var(--text-muted); margin-bottom:8px;">Assunto: ${t.subject}</div>` : ''}
                    <pre style="white-space:pre-wrap; font-size:.82rem; background:var(--bg-input); padding:12px; border-radius:8px; max-height:200px; overflow-y:auto;">${t.body}</pre>
                </div>`).join('')}
            <p style="color:var(--text-muted); font-size:.82rem; margin-top:12px;">
                Variáveis disponíveis: <code>{nome}</code>, <code>{empresa}</code>, <code>{demo_url}</code>
            </p>
        `);
    },

    showAddScriptModal() {
        App.openModal(`
            <h3 style="margin-bottom:16px;">✨ Novo Script</h3>
            <div class="input-group mb-16">
                <label>Nome da Abordagem</label>
                <input type="text" id="newScriptName" placeholder="Ex: Direta 2.0" />
            </div>
            <div class="input-group mb-16">
                <label>Canal</label>
                <select id="newScriptChannel">
                    <option value="whatsapp">WhatsApp</option>
                    <option value="email">E-mail</option>
                </select>
            </div>
            <div class="input-group mb-16" id="subjectGroup" style="display:none;">
                <label>Assunto</label>
                <input type="text" id="newScriptSubject" placeholder="Assunto do email" />
            </div>
            <div class="input-group mb-16">
                <label>Mensagem</label>
                <textarea id="newScriptBody" rows="6" placeholder="Olá {nome}! Vi o site da {empresa} e criei esta demo: {demo_url}"></textarea>
                <div style="font-size:0.75rem; color:var(--text-muted); margin-top:4px;">
                    Use {nome}, {empresa} e {demo_url}
                </div>
            </div>
            <div class="mt-24 flex-between">
                <button class="btn btn-ghost" onclick="CRMPage.showScriptsModal()">Cancelar</button>
                <button class="btn btn-primary" onclick="CRMPage.saveNewScript()">Salvar Script</button>
            </div>
        `);

        // Mostrar campo assunto apenas se for e-mail
        document.getElementById('newScriptChannel').addEventListener('change', (e) => {
            document.getElementById('subjectGroup').style.display = e.target.value === 'email' ? 'block' : 'none';
        });
    },

    async saveNewScript() {
        const name = document.getElementById('newScriptName').value;
        const channel = document.getElementById('newScriptChannel').value;
        const subject = document.getElementById('newScriptSubject').value;
        const body = document.getElementById('newScriptBody').value;

        if(!name || !body) {
            App.toast('Preencha nome e mensagem', 'warning');
            return;
        }

        try {
            await App.post('/api/message-templates', { name, channel, subject, body });
            App.toast('Script adicionado!', 'success');
            await this.loadData();
            this.showScriptsModal(); // Volta para a tela de lista
        } catch (e) {}
    }
};

App.registerPage('crm', CRMPage);
