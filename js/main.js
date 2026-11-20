// ==========================================================================
// MÁQUINA DE ORÇAMENTOS — TRAÇOS & FORMAS INTERIORES
// Lógica de Simulação em Tempo Real, Validações e Integração WhatsApp
// ==========================================================================

document.addEventListener("DOMContentLoaded", () => {
    inicializarDadosEstruturais();
    configurarEventosGlobais();
});

// 1. INICIALIZAÇÃO DE DADOS DINÂMICOS
function inicializarDadosEstruturais() {
    // 1.1 Links do WhatsApp (Header e Floating)
    const headerZapBtn = document.getElementById('headerZapBtn');
    if (headerZapBtn) {
        headerZapBtn.href = `https://wa.me/${CONFIG.empresa.whatsapp}?text=${encodeURIComponent("Olá! Conheci a Traço & Formas e gostaria de tirar dúvidas sobre pisos laminados e vinílicos.")}`;
    }

    const brzBtn = document.getElementById('brzZapBtn');
    if (brzBtn) {
        brzBtn.href = `https://wa.me/${CONFIG.empresa.whatsapp}?text=${encodeURIComponent(CONFIG.campanhas.brzGiardini.mensagemZap)}`;
    }

    const blackFridayBtn = document.getElementById('blackFridayZapBtn');
    if (blackFridayBtn) {
        blackFridayBtn.href = `https://wa.me/${CONFIG.empresa.whatsapp}?text=${encodeURIComponent("Olá! Gostaria de aproveitar a oferta especial de Black Friday da Traço & Formas com 50% de desconto na instalação de pisos!")}`;
    }

    // 1.2 Popular Opções de Piso Atual
    const pisoAtualSelect = document.getElementById('pisoAtual');
    if (pisoAtualSelect) {
        pisoAtualSelect.innerHTML = '';
        CONFIG.opcoesPisoAtual.forEach(op => {
            const tempOption = document.createElement('option');
            tempOption.value = op.valor;
            tempOption.innerText = op.texto;
            pisoAtualSelect.appendChild(tempOption);
        });
    }

    // 1.3 Popular Select de Modelos de Piso com Categorias
    const modeloSelect = document.getElementById('modelo');
    if (modeloSelect) {
        modeloSelect.innerHTML = '';

        const categorias = [...new Set(CONFIG.pisos.map(item => item.categoria))];

        categorias.forEach(cat => {
            const optgroup = document.createElement('optgroup');
            optgroup.label = cat;

            const pisosDaCategoria = CONFIG.pisos.filter(p => p.categoria === cat);
            pisosDaCategoria.forEach(piso => {
                const tempOption = document.createElement('option');
                const isSobConsulta = piso.sobConsulta || piso.preco === null;

                tempOption.value = JSON.stringify({
                    nome: piso.nome,
                    preco: piso.preco,
                    sobConsulta: isSobConsulta,
                    itensInclusos: piso.itensInclusos || "",
                    descricao: piso.descricao
                });

                if (isSobConsulta) {
                    tempOption.innerText = `${piso.nome} — Sob Consulta (Cotação Exclusiva)`;
                } else {
                    const precoStr = piso.preco.toFixed(2).replace('.', ',');
                    tempOption.innerText = `${piso.nome} — R$ ${precoStr}/m² (Tudo Incluso)`;
                }

                optgroup.appendChild(tempOption);
            });

            modeloSelect.appendChild(optgroup);
        });
    }

    // 1.4 Popular Lista de Bônus / Inclusões no Modal
    const bonusListContainer = document.getElementById('bonusListRenderer');
    if (bonusListContainer) {
        bonusListContainer.innerHTML = '';
        CONFIG.bonus.forEach(bonus => {
            const div = document.createElement('div');
            div.className = 'bonus-item';

            const badgeClass = bonus.gratis ? (bonus.strike ? 'badge-courtesy' : 'badge-included') : 'badge-optional';
            const iconClass = bonus.gratis ? 'fa-check-circle' : 'fa-info-circle';
            const strikeHtml = bonus.strike ? `<span class="strike">${bonus.strike}</span> ` : '';

            div.innerHTML = `
                <div class="bonus-item-title">
                    <i class="fas ${iconClass}"></i>
                    <span>${bonus.titulo}</span>
                </div>
                <div class="bonus-item-status">
                    ${strikeHtml}<span class="bonus-badge ${badgeClass}">${bonus.subtitulo}</span>
                </div>
            `;
            bonusListContainer.appendChild(div);
        });
    }

    // 1.5 Popular Marcas Parceiras
    const brandsContainer = document.getElementById('brandsListRenderer');
    if (brandsContainer) {
        brandsContainer.innerHTML = '';
        CONFIG.marcas.forEach((marca, idx) => {
            const span = document.createElement('span');
            span.innerText = marca;
            brandsContainer.appendChild(span);

            if (idx < CONFIG.marcas.length - 1) {
                const dot = document.createElement('span');
                dot.className = 'brand-dot';
                dot.innerText = '•';
                brandsContainer.appendChild(dot);
            }
        });
    }
}

// 2. CONFIGURAÇÃO DE EVENTOS GLOBAIS
function configurarEventosGlobais() {
    // Tecla ESC para fechar modal
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            fecharModal();
        }
    });

    // Clique fora do modal
    const modal = document.getElementById('modalProposta');
    if (modal) {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                fecharModal();
            }
        });
    }
}

// 3. FUNÇÃO PRINCIPAL DE CÁLCULO E ABERTURA DO MODAL
function calcular() {
    const metragemInput = document.getElementById('metragem').value;
    const metragem = parseFloat(metragemInput.replace(',', '.'));

    if (isNaN(metragem) || metragem <= 0) {
        alert("Por favor, digite uma metragem válida maior que zero (Ex: 45).");
        document.getElementById('metragem').focus();
        return;
    }

    const modeloEl = document.getElementById('modelo');
    if (!modeloEl || !modeloEl.value) {
        alert("Por favor, selecione uma linha de piso.");
        return;
    }

    let modeloData;
    try {
        modeloData = JSON.parse(modeloEl.value);
    } catch (e) {
        console.error("Erro ao ler modelo:", e);
        return;
    }

    const pisoAtualEl = document.getElementById('pisoAtual');
    const pisoAtualNome = pisoAtualEl ? pisoAtualEl.options[pisoAtualEl.selectedIndex].text : "Não especificado";

    const nivelamentoEl = document.getElementById('nivelamento');
    const nivelamentoNome = nivelamentoEl ? nivelamentoEl.options[nivelamentoEl.selectedIndex].text : "Avaliar no local";

    // Disparar Lead no Meta Pixel se implementado
    if (typeof trackLead === 'function') {
        const valorEstimadoLead = modeloData.preco ? metragem * modeloData.preco : 0;
        trackLead(valorEstimadoLead);
    }

    // Modal Elements
    const modal = document.getElementById('modalProposta');
    const modalTitle = document.getElementById('modalPisoNome');
    const modalDescricao = document.getElementById('modalPisoDescricao');
    const modalMetragem = document.getElementById('modalMetragem');
    const modalPisoAtual = document.getElementById('modalPisoAtual');
    const modalNivelamento = document.getElementById('modalNivelamento');
    const modalPrecoTotal = document.getElementById('modalPrecoTotal');
    const modalPrecoAVista = document.getElementById('modalPrecoAVista');
    const modalPrecoParcelado = document.getElementById('modalPrecoParcelado');
    const modalItensInclusos = document.getElementById('modalItensInclusos');
    const btnConfirmarZap = document.getElementById('btnConfirmarZap');
    const alertBlackFriday = document.getElementById('alertBlackFriday');

    modalTitle.innerText = modeloData.nome;
    modalDescricao.innerText = modeloData.descricao;
    modalMetragem.innerText = `${metragem.toFixed(1).replace('.0', '')} m²`;
    modalPisoAtual.innerText = pisoAtualNome;
    modalNivelamento.innerText = nivelamentoNome;
    modalItensInclusos.innerText = modeloData.itensInclusos || "Conforme especificações do projeto";

    let textoZap = "";

    if (modeloData.sobConsulta || !modeloData.preco) {
        modalPrecoTotal.innerText = "SOB CONSULTA";
        modalPrecoAVista.innerText = "Condição especial com consultor";
        modalPrecoParcelado.innerText = "Consulte opções em até 10x sem juros";
        if (alertBlackFriday) alertBlackFriday.style.display = 'block';

        textoZap = `Olá! Acabei de fazer uma simulação no site da Traço & Formas:
        
🏢 *PROJETO DE INTERIORES — CONSULTA EXCLUSIVA*
📐 *Metragem Estimada:* ${metragem} m²
✨ *Linha Desejada:* ${modeloData.nome}
🏗️ *Piso Atual:* ${pisoAtualNome}
💧 *Nivelamento:* ${nivelamentoNome}
📍 *Região de Atendimento:* Mogi Guaçu / Mogi Mirim e Região

Gostaria de agendar uma visita técnica gratuita ou receber uma cotação personalizada desta linha!`;
    } else {
        const precoM2 = modeloData.preco;
        const total = metragem * precoM2;
        const aVista = total * 0.90; // 10% de desconto à vista
        const valorParcela = total / 10; // 10x sem juros

        const totalFormatado = total.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
        const aVistaFormatado = aVista.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
        const parcelaFormatada = valorParcela.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

        modalPrecoTotal.innerText = totalFormatado;
        modalPrecoAVista.innerText = `${aVistaFormatado} (10% OFF)`;
        modalPrecoParcelado.innerText = `ou 10x de ${parcelaFormatada} sem juros`;
        if (alertBlackFriday) alertBlackFriday.style.display = 'block';

        textoZap = `Olá! Acabei de fazer uma simulação no site da Traço & Formas:

🏠 *ORÇAMENTO DE PISOS — TRAÇO & FORMAS*
📐 *Metragem:* ${metragem} m²
✨ *Linha:* ${modeloData.nome}
📦 *Pacote:* ${modeloData.itensInclusos}
🏗️ *Piso Atual:* ${pisoAtualNome}
💧 *Nivelamento da Base:* ${nivelamentoNome}

💰 *INVESTIMENTO ESTIMADO (COM INSTALAÇÃO PRÓPRIA):*
• *Total em até 10x:* ${totalFormatado} (10x de ${parcelaFormatada} sem juros)
• *À Vista com 10% OFF:* ${aVistaFormatado}
🔥 *Campanha Black Friday:* 50% de desconto na instalação ativo!
🛡️ *Garantia:* 1 ano de instalação própria + 7 a 25 anos de fábrica

Gostaria de validar as medidas e dar andamento com a Traço & Formas!`;
    }

    btnConfirmarZap.href = `https://wa.me/${CONFIG.empresa.whatsapp}?text=${encodeURIComponent(textoZap)}`;

    // Exibir modal
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

// 4. FECHAR MODAL
function fecharModal() {
    const modal = document.getElementById('modalProposta');
    if (modal) {
        modal.classList.remove('active');
        document.body.style.overflow = 'auto';
    }
}
