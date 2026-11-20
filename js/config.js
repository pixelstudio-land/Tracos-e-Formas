// ==========================================================================
// CONFIGURAÇÃO OFICIAL — TRAÇOS & FORMAS INTERIORES
// Baseado no Briefing Oficial respondido em 11/11/2026
// Mogi Guaçu, Mogi Mirim, Jaguariúna, Holambra, Araras e Itapira
// ==========================================================================

const CONFIG = {
    // 1. DADOS DA EMPRESA E ATENDIMENTO
    empresa: {
        nome1: "TRAÇO",
        simbolo: "&",
        nome2: "FORMAS",
        subtitulo: "INTERIORES",
        slogan: "Sua história, nosso acabamento.",
        cidade: "Mogi Guaçu, Mogi Mirim, Jaguariúna, Holambra, Araras e Itapira",
        cidadesLista: [
            "Mogi Guaçu",
            "Mogi Mirim",
            "Jaguariúna",
            "Holambra",
            "Araras",
            "Itapira"
        ],
        // WhatsApp da loja (Ajuste para o número oficial com DDD 19)
        whatsapp: "5519999999999",
        telefoneExibicao: "(19) Atendimento Oficial",
        tempoMercado: "8 anos de mercado",
        cnpj: "62.685.501/0001-06",
        garantiaInstalacao: "1 ano de garantia técnica na instalação",
        garantiaProduto: "De 7 a 25 anos conforme o fabricante",
        horario: "Das 9h30 às 17h (Atendimento com flexibilidade fora do horário)",
        instagram: "@traco_e_formas",
        instagramUrl: "https://www.instagram.com/traco_e_formas"
    },

    // 2. PRODUTOS E PREÇOS (CONFORME BRIEFING OFICIAL)
    // ⚠️ Valores com materiais completos e mão de obra própria especializada inclusos
    pisos: [
        {
            categoria: "Pisos Vinílicos de Alto Padrão (100% Resistentes à Água)",
            nome: "Piso Vinílico Colado LVT (Tarkett / Quick-Step / Ecomex)",
            preco: 333.81,
            sobConsulta: false,
            // R$ 333,81/m² conforme briefing oficial
            itensInclusos: "Piso vinílico, rodapé, massa autonivelante, primer e cola especial + instalação própria",
            descricao: "Pacote Completo: Piso Vinílico Colado LVT + Rodapé + Autonivelante + Primer + Cola Especial + Mão de Obra Própria de Instalação. Máximo conforto térmico, acústico e fácil higienização."
        },
        {
            categoria: "Pisos Laminados de Alta Durabilidade",
            nome: "Piso Laminado Linha Premium (Quick-Step / Durafloor / Tarkett)",
            preco: 232.59,
            sobConsulta: false,
            // R$ 232,59/m² conforme briefing oficial
            itensInclusos: "Piso laminado, manta, rodapé e perfis + instalação própria",
            descricao: "Pacote Completo: Piso Laminado de Alta Resistência + Manta Térmica/Acústica + Rodapé + Perfis de Acabamento + Instalação Especializada com Mão de Obra Própria da Loja."
        },
        {
            categoria: "Pisos Vinílicos de Alto Padrão (100% Resistentes à Água)",
            nome: "Piso Vinílico Clicado SPC Rígido (Durafloor / Quick-Step / Graddus)",
            preco: null,
            sobConsulta: true,
            itensInclusos: "Piso SPC rígido, manta integrada, rodapés, perfis + instalação própria",
            descricao: "Pacote Master: Vinílico rígido SPC com encaixe click sem cola e manta acústica integrada. Estabilidade máxima e instalação expressa limpa."
        },
        {
            categoria: "Pisos Especiais & Paginações Autorais",
            nome: "Piso Vinílico Paginação Especial (Chevron / Espinha de Peixe)",
            preco: null,
            sobConsulta: true,
            itensInclusos: "Paginação arquitetônica nobre + cortes milimétricos + instalação própria",
            descricao: "Pacote Arquitetônico: Paginação nobre Chevron ou Espinha de Peixe com cortes angulares milimétricos e acabamento de luxo sob medida."
        },
        {
            categoria: "Acabamentos & Interiores Complementares",
            nome: "Painéis Ripados, Boiserie, Roda-Teto & Tetos Vinílicos/PVC",
            preco: null,
            sobConsulta: true,
            itensInclusos: "Painéis, boiseries, molduras e tetos especiais instalados",
            descricao: "Harmonia Completa: Boiserie clássico, ripados modernos, roda-teto e forros vinílicos/PVC para compor todo o projeto de interiores."
        }
    ],

    // 3. OPÇÕES DE PISO ATUAL NO LOCAL
    opcoesPisoAtual: [
        { valor: "Contrapiso", texto: "Contrapiso de Cimento Regular" },
        { valor: "Ceramica", texto: "Cerâmica ou Porcelanato Existente" },
        { valor: "Madeira", texto: "Madeira / Taco / Assoalho Antigo" },
        { valor: "VinilicoLaminado", texto: "Piso Vinílico ou Laminado Existente" },
        { valor: "Outro", texto: "Outro / Avaliar na Visita Técnica de Cortesia" }
    ],

    // 4. BÔNUS E INCLUSÕES NA PROPOSTA EXECUTIVA
    bonus: [
        { titulo: "Mão de Obra 100% Própria (Sem Terceirização)", subtitulo: "INCLUSO", strike: "", gratis: true },
        { titulo: "Venda de Material e Instalação Completa no Mesmo Lugar", subtitulo: "CHAVE NA MÃO", strike: "", gratis: true },
        { titulo: "1 Ano de Garantia Técnica na Instalação", subtitulo: "INCLUSO", strike: "", gratis: true },
        { titulo: "Garantia de 7 a 25 Anos de Fábrica nos Produtos", subtitulo: "GARANTIDO", strike: "", gratis: true },
        { titulo: "10% de Desconto para Pagamento à Vista", subtitulo: "DISPONÍVEL", strike: "", gratis: true },
        { titulo: "Parcelamento em até 10x Sem Juros no Cartão", subtitulo: "DISPONÍVEL", strike: "", gratis: true },
        { titulo: "Visita Técnica e Medição no Local", subtitulo: "CORTESIA*", strike: "R$ 150", gratis: true },
        { titulo: "8 Anos de Mercado e Milhares de m² Instalados na Região", subtitulo: "COMPROVADO", strike: "", gratis: true }
    ],

    // 5. CAMPANHAS ESPECIAIS ATIVAS (BRIEFING)
    campanhas: {
        blackFriday: {
            ativa: true,
            selo: "BLACK FRIDAY ATIVA",
            chamada: "50% DE DESCONTO NO SERVIÇO DE INSTALAÇÃO",
            detalhe: "Válido para todos os clientes que comprarem o material com a Traços & Formas. Aproveite durante novembro e dezembro!",
            periodo: "Novembro e Dezembro"
        },
        brzGiardini: {
            ativa: true,
            empreendimento: "Portal Giardini Di Firenze — Morro Vermelho (Mogi Mirim)",
            chamada: "Condição Exclusiva: Novos Proprietários BRZ",
            detalhe: "Vai receber as chaves em Novembro? Condições especiais de pagamento e cronograma prioritário de instalação para você entrar no apê novo com piso pronto!",
            mensagemZap: "Olá! Vou receber as chaves no Portal Giardini Di Firenze (BRZ Mogi Mirim) e gostaria de solicitar a condição especial para pisos da Traço & Formas!"
        }
    },

    // 6. MARCAS PARCEIRAS HOMOLOGADAS
    marcas: [
        "QUICK-STEP",
        "DURAFLOOR",
        "TARKETT",
        "ECOMEX",
        "GRADDUS"
    ]
};
