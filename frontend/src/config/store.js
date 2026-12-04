// Catálogo da loja — Allan Miranda, Mirandadeveloper.
// Fonte ÚNICA de verdade: o repositório CORRETO
// Mirandadevelopment/mirandadeveloper-portafolio (main e3daafc4) e o site ao
// vivo https://mirandadevelopment.github.io/mirandadeveloper-portafolio/
// Verificado em 2026-12-04.
// — Serviços: os 21 itens de Services.jsx, COM os preços reais em BRL que
//   já estão publicados no site. Nada de "Sob consulta" em massa.
// — Projetos: os 6 de Portfolio.jsx, com os repositórios reais no GitHub.
// — Prazos: faixas do FAQ do próprio site (landing e bots simples: 3 a 10
//   dias; sites e APIs: 1 a 3 semanas; sistemas maiores: mais tempo).
// — Pagamento (FAQ): geralmente 50% no início e 50% na entrega, ou por
//   marcos; PIX, transferência ou cartão.
// Não inventar clientes, preços, depoimentos ou métricas.

export const STORE_AUTHOR = 'Mirandadeveloper'
export const STORE_OWNER = 'Allan Miranda'
export const WHATSAPP_NUMBER = '5521980453478' // (21) 98045-3478
export const CONTACT_EMAIL = 'zeusmiranda63@gmail.com'
export const GITHUB_PROFILE = 'https://github.com/Mirandadevelopment'

export const SERVICE_CATEGORIES = [
  'Dev Fixo FiveM',
  'FiveM / Lua',
  'Python',
  'JavaScript / Node.js',
  'Web / React',
  'Discord / Bots',
  'Sistemas e Logística',
]

export const formatBRL = (value) =>
  new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value)

export function priceLabel(item) {
  if (item.priceValue == null) return 'Ver projeto'
  return item.billing === 'monthly'
    ? `a partir de ${formatBRL(item.priceValue)}/mês`
    : `a partir de ${formatBRL(item.priceValue)}`
}

// Cada serviço é UM item comprável — o mesmo id deve ser usado em
// Services.jsx (ver Services-unified.PATCH.md). Assim Loja e Serviços
// compartilham UM SÓ carrinho (QuoteContext), sem dois totais divergentes.
export const catalog = [
  // ------------------------------------------------- Dev Fixo FiveM
  {
    id: 'svc-dev-fixo-mensal', kind: 'service', category: 'Dev Fixo FiveM',
    title: 'Dev Fixo FiveM — Mensal',
    tagline: 'Um desenvolvedor dedicado ao seu servidor, todo mês.',
    description: 'Acompanhamento contínuo da sua base FiveM: correções, melhorias e evolução constante, com um desenvolvedor fixo dedicado ao servidor.',
    deliverables: ['Correções e melhorias contínuas', 'Acompanhamento da base FiveM', 'Suporte dedicado ao servidor'],
    tech: ['Lua', 'FiveM', 'QBcore', 'Creative'], process: ['Briefing rápido', 'Proposta clara', 'Desenvolvimento', 'Entrega e suporte'],
    priceValue: 350, billing: 'monthly', deadline: 'Mensal · renovação mensal',
    gradient: 'from-neon-cyan to-neon-purple', icon: 'game', featured: true,
  },
  {
    id: 'svc-dev-fixo-plus', kind: 'service', category: 'Dev Fixo FiveM',
    title: 'Dev Fixo FiveM — Plus',
    tagline: 'Plano Plus: mais horas e mais prioridade para o seu servidor.',
    description: 'Plano Plus do Dev Fixo FiveM, com mais dedicação e prioridade para servidores que precisam evoluir rápido.',
    deliverables: ['Tudo do plano Mensal', 'Mais horas dedicadas', 'Prioridade nas entregas'],
    tech: ['Lua', 'FiveM', 'QBcore', 'Creative'], process: ['Briefing rápido', 'Proposta clara', 'Desenvolvimento', 'Entrega e suporte'],
    priceValue: 650, billing: 'monthly', deadline: 'Mensal · renovação mensal',
    gradient: 'from-neon-purple to-neon-blue', icon: 'game', featured: true,
  },
  {
    id: 'svc-dev-fixo-manutencao', kind: 'service', category: 'Dev Fixo FiveM',
    title: 'Manutenção pontual FiveM',
    tagline: 'Correção e manutenção pontual da sua base, sem mensalidade.',
    description: 'Manutenção pontual para servidores FiveM: diagnóstico e correção de problemas específicos da base.',
    deliverables: ['Diagnóstico da base', 'Correção pontual', 'Validação após a correção'],
    tech: ['Lua', 'FiveM'], process: ['Diagnóstico', 'Correção', 'Validação'],
    priceValue: 250, billing: 'once', deadline: '3 a 10 dias',
    gradient: 'from-neon-blue to-neon-cyan', icon: 'gauge', featured: false,
  },
  // ------------------------------------------------- FiveM / Lua
  {
    id: 'svc-fivem-script', kind: 'service', category: 'FiveM / Lua',
    title: 'Criação de script FiveM',
    tagline: 'Um script Lua sob medida para o seu servidor.',
    description: 'Criação de script FiveM em Lua, sob medida para as regras e a economia do seu servidor.',
    deliverables: ['Script Lua sob medida', 'Testes no seu ambiente', 'Documentação de uso'],
    tech: ['Lua', 'QBcore', 'Creative'], process: ['Briefing rápido', 'Proposta clara', 'Desenvolvimento', 'Entrega e suporte'],
    priceValue: 280, billing: 'once', deadline: '3 a 10 dias',
    gradient: 'from-neon-cyan to-neon-purple', icon: 'game', featured: false,
  },
  {
    id: 'svc-fivem-instalacao', kind: 'service', category: 'FiveM / Lua',
    title: 'Instalação / atualização FiveM',
    tagline: 'Instalação e atualização de scripts e recursos da base.',
    description: 'Instalação e atualização de scripts, frameworks e recursos em servidores FiveM, com validação após a instalação.',
    deliverables: ['Instalação de scripts e recursos', 'Atualização da base', 'Validação pós-instalação'],
    tech: ['Lua', 'FiveM'], process: ['Diagnóstico da base', 'Instalação/atualização', 'Validação'],
    priceValue: 150, billing: 'once', deadline: '3 a 10 dias',
    gradient: 'from-neon-purple to-neon-cyan', icon: 'code', featured: false,
  },
  {
    id: 'svc-fivem-completo', kind: 'service', category: 'FiveM / Lua',
    title: 'Script FiveM completo',
    tagline: 'Um sistema completo: economia, inventário e jobs.',
    description: 'Script FiveM completo em Lua — sistemas de economia, inventário, jobs e integração com a base do servidor.',
    deliverables: ['Sistema completo sob medida', 'Economia e inventário', 'Integração com a base'],
    tech: ['Lua', 'QBcore', 'Creative', 'MySQL'], process: ['Briefing rápido', 'Proposta clara', 'Desenvolvimento', 'Entrega e suporte'],
    priceValue: 850, billing: 'once', deadline: '1 a 3 semanas',
    gradient: 'from-neon-blue to-neon-purple', icon: 'game', featured: true,
  },
  {
    id: 'svc-fivem-otimizacao', kind: 'service', category: 'FiveM / Lua',
    title: 'Otimização de base FiveM',
    tagline: 'Menos ms/tick, mais estabilidade para o seu servidor.',
    description: 'Otimização de base FiveM com foco em performance e estabilidade: redução de ms/tick e correção de gargalos.',
    deliverables: ['Diagnóstico de performance (ms/tick)', 'Otimização dos sistemas críticos', 'Relatório do antes e depois'],
    tech: ['Lua', 'FiveM', 'MySQL'], process: ['Medição da base atual', 'Otimização', 'Validação dos resultados'],
    priceValue: 550, billing: 'once', deadline: '1 a 3 semanas',
    gradient: 'from-neon-cyan to-emerald-400', icon: 'gauge', featured: false,
  },
  // ------------------------------------------------- Python
  {
    id: 'svc-python-automacao', kind: 'service', category: 'Python',
    title: 'Automação em Python',
    tagline: 'Rotinas repetitivas viram scripts que trabalham por você.',
    description: 'Automação de fluxos de trabalho em Python: rotinas manuais viram scripts que rodam sozinhos.',
    deliverables: ['Script de automação sob medida', 'Integração com os sistemas atuais', 'Documentação e acompanhamento'],
    tech: ['Python', 'APIs', 'SQL'], process: ['Mapeamento da rotina', 'Prototipagem', 'Testes com dados reais', 'Entrega e monitoramento'],
    priceValue: 450, billing: 'once', deadline: '3 a 10 dias',
    gradient: 'from-neon-purple to-neon-cyan', icon: 'spark', featured: false,
  },
  {
    id: 'svc-python-bot', kind: 'service', category: 'Python',
    title: 'Bot / integração em Python',
    tagline: 'Bots e integrações entre sistemas, em Python.',
    description: 'Bot ou integração em Python para conectar sistemas, automatizar tarefas e trocar dados entre plataformas.',
    deliverables: ['Bot ou integração sob medida', 'Integração entre sistemas', 'Testes e entrega'],
    tech: ['Python', 'APIs', 'Node.js'], process: ['Levantamento dos fluxos', 'Desenvolvimento', 'Testes', 'Entrega'],
    priceValue: 550, billing: 'once', deadline: '1 a 3 semanas',
    gradient: 'from-neon-blue to-neon-cyan', icon: 'bot', featured: false,
  },
  {
    id: 'svc-python-dados', kind: 'service', category: 'Python',
    title: 'Dados e relatórios em Python',
    tagline: 'Dados organizados em relatórios que você realmente usa.',
    description: 'Coleta, organização e relatórios de dados em Python, com painéis e relatórios automáticos.',
    deliverables: ['Coleta e organização de dados', 'Relatórios automáticos', 'Painel de acompanhamento'],
    tech: ['Python', 'SQL', 'Power BI'], process: ['Mapeamento das fontes de dados', 'Construção dos relatórios', 'Validação', 'Entrega'],
    priceValue: 500, billing: 'once', deadline: '1 a 3 semanas',
    gradient: 'from-neon-cyan to-neon-purple', icon: 'chart', featured: false,
  },
  // ------------------------------------------------- JavaScript / Node.js
  {
    id: 'svc-node-api', kind: 'service', category: 'JavaScript / Node.js',
    title: 'API REST / Backend em Node.js',
    tagline: 'Backend escalável, documentado e pronto para produção.',
    description: 'API REST e backend em Node.js: arquitetura, banco de dados e deploy, com código enxuto e auditável.',
    deliverables: ['API REST documentada', 'Banco de dados modelado', 'Deploy e configuração'],
    tech: ['Node.js', 'JavaScript', 'TypeScript', 'SQL', 'Supabase'], process: ['Arquitetura e modelo de dados', 'Desenvolvimento em entregas curtas', 'Testes', 'Deploy e documentação'],
    priceValue: 1800, billing: 'once', deadline: '1 a 3 semanas',
    gradient: 'from-neon-blue to-neon-cyan', icon: 'code', featured: true,
  },
  {
    id: 'svc-node-automacao', kind: 'service', category: 'JavaScript / Node.js',
    title: 'Automação em JavaScript / Node.js',
    tagline: 'Fluxos manuais automatizados com Node.js.',
    description: 'Automação de fluxos de trabalho em JavaScript/Node.js, integrando sistemas e APIs.',
    deliverables: ['Automação sob medida', 'Integração com APIs', 'Monitoramento'],
    tech: ['Node.js', 'JavaScript', 'APIs'], process: ['Mapeamento da rotina', 'Desenvolvimento', 'Testes', 'Entrega'],
    priceValue: 650, billing: 'once', deadline: '3 a 10 dias',
    gradient: 'from-neon-purple to-neon-blue', icon: 'spark', featured: false,
  },
  {
    id: 'svc-node-whatsapp', kind: 'service', category: 'JavaScript / Node.js',
    title: 'Integração WhatsApp Business',
    tagline: 'Seu negócio atendendo pelo WhatsApp, com automação.',
    description: 'Integração com WhatsApp Business para atendimento e automação de mensagens.',
    deliverables: ['Integração WhatsApp Business', 'Fluxos de atendimento', 'Testes e entrega'],
    tech: ['Node.js', 'APIs', 'WhatsApp Business'], process: ['Levantamento do fluxo de atendimento', 'Integração', 'Testes', 'Entrega'],
    priceValue: 450, billing: 'once', deadline: '3 a 10 dias',
    gradient: 'from-neon-cyan to-neon-purple', icon: 'chat', featured: false,
  },
  // ------------------------------------------------- Web / React
  {
    id: 'svc-web-landing', kind: 'service', category: 'Web / React',
    title: 'Landing page',
    tagline: 'Uma página rápida e direta para vender a sua ideia.',
    description: 'Landing page responsiva em React, rápida e focada em conversão.',
    deliverables: ['Landing page responsiva', 'Formulário de contato', 'Deploy'],
    tech: ['React', 'JavaScript', 'Tailwind CSS'], process: ['Briefing', 'Layout', 'Desenvolvimento', 'Deploy'],
    priceValue: 800, billing: 'once', deadline: '3 a 10 dias',
    gradient: 'from-neon-purple to-neon-cyan', icon: 'layout', featured: true,
  },
  {
    id: 'svc-web-institucional', kind: 'service', category: 'Web / React',
    title: 'Site institucional (até 5 páginas)',
    tagline: 'O site completo da sua empresa, em até 5 páginas.',
    description: 'Site institucional em React com até 5 páginas, responsivo e com SEO básico.',
    deliverables: ['Site com até 5 páginas', 'Design responsivo', 'Formulário de contato', 'Deploy'],
    tech: ['React', 'JavaScript', 'Tailwind CSS'], process: ['Briefing', 'Arquitetura das páginas', 'Desenvolvimento', 'Deploy'],
    priceValue: 1600, billing: 'once', deadline: '1 a 3 semanas',
    gradient: 'from-neon-blue to-neon-purple', icon: 'layout', featured: false,
  },
  {
    id: 'svc-web-ecommerce', kind: 'service', category: 'Web / React',
    title: 'E-commerce básico',
    tagline: 'Sua loja online vendendo, com catálogo e checkout.',
    description: 'E-commerce básico em React: catálogo de produtos, carrinho e checkout.',
    deliverables: ['Catálogo de produtos', 'Carrinho de compras', 'Checkout', 'Deploy'],
    tech: ['React', 'Node.js', 'SQL'], process: ['Briefing', 'Catálogo e checkout', 'Desenvolvimento', 'Deploy'],
    priceValue: 3800, billing: 'once', deadline: 'Sistemas maiores: mais tempo',
    gradient: 'from-neon-cyan to-neon-purple', icon: 'cart', featured: true,
  },
  {
    id: 'svc-web-dashboard', kind: 'service', category: 'Web / React',
    title: 'Dashboard / painel',
    tagline: 'Seus números em um painel claro, em tempo real.',
    description: 'Dashboard e painel de gestão em React, com gráficos e indicadores do seu negócio.',
    deliverables: ['Painel com indicadores', 'Gráficos e relatórios', 'Integração com o banco de dados'],
    tech: ['React', 'Node.js', 'SQL', 'Power BI'], process: ['Mapeamento dos indicadores', 'Construção do painel', 'Integração', 'Entrega'],
    priceValue: 2200, billing: 'once', deadline: '1 a 3 semanas',
    gradient: 'from-neon-purple to-neon-blue', icon: 'chart', featured: false,
  },
  // ------------------------------------------------- Discord / Bots
  {
    id: 'svc-discord-tickets', kind: 'service', category: 'Discord / Bots',
    title: 'Tickets + whitelist para Discord',
    tagline: 'Atendimento organizado e entrada controlada no servidor.',
    description: 'Sistema de tickets e whitelist para Discord: atendimento organizado, verificação e controle de acesso.',
    deliverables: ['Sistema de tickets', 'Whitelist automatizada', 'Verificação de membros'],
    tech: ['Node.js', 'discord.js'], process: ['Levantamento das rotinas', 'Desenvolvimento', 'Testes', 'Entrega'],
    priceValue: 350, billing: 'once', deadline: '3 a 10 dias',
    gradient: 'from-neon-blue to-neon-cyan', icon: 'bot', featured: false,
  },
  {
    id: 'svc-discord-avancado', kind: 'service', category: 'Discord / Bots',
    title: 'Bot avançado para Discord',
    tagline: 'Um bot completo para gerir a sua comunidade.',
    description: 'Bot avançado para Discord com tickets, whitelist, moderação e gestão de staff, em Discord.js v14.',
    deliverables: ['Bot sob medida', 'Tickets com transcrição', 'Whitelist e moderação', 'Gestão de staff'],
    tech: ['Node.js', 'discord.js v14', 'IA'], process: ['Levantamento das rotinas', 'Desenvolvimento dos módulos', 'Testes', 'Entrega'],
    priceValue: 850, billing: 'once', deadline: '1 a 3 semanas',
    gradient: 'from-neon-purple to-neon-cyan', icon: 'bot', featured: false,
  },
  // ------------------------------------------------- Sistemas e Logística
  {
    id: 'svc-sistemas-estoque', kind: 'service', category: 'Sistemas e Logística',
    title: 'Sistema de estoque / logística',
    tagline: 'Controle de materiais e estoque sem planilha solta.',
    description: 'Sistema de estoque e logística — controle de materiais, almoxarifado e compras técnicas, com a experiência aplicada em operações reais na EPS (Petrobras) e na Sodexo.',
    deliverables: ['Controle de estoque e almoxarifado', 'Fluxo de compras técnicas', 'Painéis e relatórios'],
    tech: ['Node.js', 'SQL', 'Power BI'], process: ['Mapeamento do processo', 'Definição dos controles', 'Implementação', 'Treinamento'],
    priceValue: 2800, billing: 'once', deadline: 'Sistemas maiores: mais tempo',
    gradient: 'from-emerald-400 to-neon-cyan', icon: 'chart', featured: true,
  },
  {
    id: 'svc-sistemas-consultoria', kind: 'service', category: 'Sistemas e Logística',
    title: 'Consultoria técnica (5h)',
    tagline: '5 horas de consultoria para destravar o seu processo.',
    description: 'Consultoria técnica de 5 horas para diagnóstico de processos, sistemas e logística.',
    deliverables: ['Diagnóstico técnico documentado', 'Plano de ação priorizado'],
    tech: ['Logística', 'SQL', 'Processos'], process: ['Diagnóstico', 'Plano de ação', 'Recomendações'],
    priceValue: 300, billing: 'once', deadline: 'A combinar',
    gradient: 'from-neon-cyan to-emerald-400', icon: 'gauge', featured: false,
  },

  // ---------------------------------------------------------- PROJETOS
  {
    id: 'proj-apex', kind: 'project', category: 'Bots/Automação',
    title: 'Apex Nexus V3',
    tagline: 'Bot profissional para Discord com IA, tickets e whitelist.',
    description: 'Bot de alta performance para Discord com IA integrada, sistema de tickets com transcrição HTML, whitelist por Steam ID, integração FiveM/RedM e gestão de staff. Desenvolvido em Discord.js v14.',
    deliverables: ['Tickets com transcrição em HTML', 'Whitelist por Steam ID', 'Integração FiveM/RedM', 'Gestão de staff'],
    tech: ['Node.js', 'discord.js v14', 'IA'], process: ['Levantamento das rotinas da comunidade', 'Implementação dos módulos', 'Testes em servidor real', 'Publicação no GitHub'],
    repo: 'https://github.com/Mirandadevelopment/discord-bot-professional-v3',
    priceValue: null, billing: 'once', deadline: 'Entregue',
    gradient: 'from-neon-purple to-neon-blue', icon: 'bot', featured: true,
  },
  {
    id: 'proj-fivem', kind: 'project', category: 'FiveM',
    title: 'Frameworks & Scripts FiveM',
    tagline: 'Otimização de servidores e sistemas customizados.',
    description: 'Otimização de servidores FiveM com redução de consumo (ms/tick), sistemas customizados de inventário, whitelist e integração web-game, no framework Hypnonema (Complexo da Maré).',
    deliverables: ['Sistemas customizados de inventário', 'Whitelist e controle de acesso', 'Otimização de consumo (ms/tick)', 'Integração web-game'],
    tech: ['Lua', 'vRP', 'Creative', 'MySQL'], process: ['Análise da base e medição de ms/tick', 'Refatoração dos sistemas críticos', 'Testes com carga', 'Entrega e ajustes'],
    repo: 'https://github.com/Mirandadevelopment/complexodamare.fivem-hypnonema',
    priceValue: null, billing: 'once', deadline: 'Entregue',
    gradient: 'from-neon-cyan to-neon-purple', icon: 'game', featured: true,
  },
  {
    id: 'proj-nexus', kind: 'project', category: 'Ferramentas',
    title: 'NEXUS-Optimizer',
    tagline: 'Otimizador profissional para PC Windows, multilíngue.',
    description: 'Otimizador profissional para PC Windows com suporte multilíngue, desenvolvido em PowerShell para deixar a máquina mais rápida e limpa.',
    deliverables: ['Otimização de performance do Windows', 'Suporte a vários idiomas'],
    tech: ['PowerShell', 'Windows'], process: ['Definição das rotinas', 'Implementação em PowerShell', 'Publicação no GitHub'],
    repo: 'https://github.com/Mirandadevelopment/NEXUS-Optimizer',
    priceValue: null, billing: 'once', deadline: 'Entregue',
    gradient: 'from-neon-blue to-neon-purple', icon: 'pc', featured: false,
  },
  {
    id: 'proj-miranda', kind: 'project', category: 'Full Stack',
    title: 'Portfolio Miranda',
    tagline: 'Este portfólio: o próprio site onde você está.',
    description: 'Portfólio pessoal de Allan Miranda — o site onde você está navegando agora, com a loja, os serviços e os projetos.',
    deliverables: ['Site portfólio completo', 'Loja de serviços e projetos', 'Deploy no GitHub Pages'],
    tech: ['React', 'Vite', 'Tailwind CSS', 'Supabase'], process: ['Design', 'Desenvolvimento', 'Deploy no GitHub Pages'],
    repo: 'https://github.com/Mirandadevelopment/portfolio-miranda',
    priceValue: null, billing: 'once', deadline: 'Entregue',
    gradient: 'from-neon-cyan to-neon-blue', icon: 'layout', featured: true,
  },
  {
    id: 'proj-discordia', kind: 'project', category: 'Discord',
    title: 'Discord IA',
    tagline: 'Inteligência artificial dentro do Discord.',
    description: 'Projeto de integração de inteligência artificial ao Discord — automações que levam IA para dentro do servidor.',
    deliverables: ['Integração de IA ao Discord', 'Automação de rotinas do servidor'],
    tech: ['Node.js', 'IA'], process: ['Experimentos com IA', 'Integração ao Discord', 'Publicação no GitHub'],
    repo: 'https://github.com/Mirandadevelopment/Discord-IA',
    priceValue: null, billing: 'once', deadline: 'Entregue',
    gradient: 'from-neon-cyan to-neon-blue', icon: 'ai', featured: false,
  },
  {
    id: 'proj-jarvis', kind: 'project', category: 'Discord',
    title: 'Discord Bot Professional',
    tagline: 'Bot profissional para Discord, em TypeScript.',
    description: 'Bot profissional para Discord — automação e gestão de servidor, desenvolvido em TypeScript (bot-discord-jarvis).',
    deliverables: ['Automação para Discord', 'Código em TypeScript'],
    tech: ['TypeScript', 'Node.js'], process: ['Definição dos comandos e fluxos', 'Implementação em TypeScript', 'Publicação no GitHub'],
    repo: 'https://github.com/Mirandadevelopment/bot-discord-jarvis',
    priceValue: null, billing: 'once', deadline: 'Entregue',
    gradient: 'from-neon-purple to-neon-cyan', icon: 'bot', featured: false,
  },
]

export const services = catalog.filter((item) => item.kind === 'service')
export const projects = catalog.filter((item) => item.kind === 'project')

export function kindLabel(kind) {
  return kind === 'service' ? 'Serviço' : 'Projeto feito'
}

export function totalsFor(items) {
  const priced = items.filter((i) => i.priceValue != null)
  return {
    oneOff: priced.filter((i) => i.billing !== 'monthly').reduce((s, i) => s + i.priceValue, 0),
    monthly: priced.filter((i) => i.billing === 'monthly').reduce((s, i) => s + i.priceValue, 0),
    hasMonthly: priced.some((i) => i.billing === 'monthly'),
  }
}
