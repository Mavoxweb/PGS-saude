// src/data/siteData.js
// Central data source for all PGS Assessoria content

export const COMPANY = {
  name: 'PGS Assessoria',
  tagline: 'Planejamento • Gestão • Saúde',
  fullName: 'PGS Planejamento, Gestão e Consultoria em Saúde',
  description:
    'Especializada em Planejamento, Gestão e Consultoria para Saúde Pública Municipal no estado do Ceará e em todo o Brasil.',
  url: 'https://pgsassessoria.com.br',
  email: 'contato@pgsassessoria.com.br',
  whatsapp: '5585999999999',
  whatsappText: 'Olá! Vim pelo site e gostaria de conversar sobre as soluções da PGS.',
  linkedin: 'https://www.linkedin.com/company/pgs-assessoria-saude',
  instagram: 'https://www.instagram.com/pgs.assessoria',
  address: {
    street: 'Av. Santos Dumont, 2626 - Edifício Plaza Tower',
    neighborhood: 'Aldeota',
    city: 'Fortaleza',
    state: 'CE',
    cep: '60150-162',
  },
  hours: 'Segunda a Sexta, 08h às 18h',
}

export const STATS = [
  { value: '32+', label: 'Municípios Atendidos', icon: 'city' },
  { value: '98,7%', label: 'Metas Previne Brasil', icon: 'chart-line' },
  { value: '148+', label: 'Sistemas Sincronizados', icon: 'network-wired' },
  { value: '5+', label: 'Anos de Experiência', icon: 'calendar-check' },
]

export const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Empresa', to: '/empresa' },
  {
    label: 'Serviços',
    to: '/servicos',
    megaMenu: {
      columns: [
        {
          title: 'Sistemas do Ministério',
          links: [
            { label: 'e-SUS PEC', to: '/servicos/e-sus-pec', sub: 'Implantação e Suporte Técnico' },
            { label: 'DIGISUS', to: '/servicos/digisus', sub: 'Monitoramento e Gestão' },
            { label: 'CNES', to: '/servicos/cnes', sub: 'Cadastro Nacional de Estabelecimentos' },
            { label: 'SIOPS', to: '/servicos/siops', sub: 'Sistema de Orçamento Público' },
            { label: 'Ver todos os sistemas →', to: '/servicos#sistemas', isAction: true },
          ],
        },
        {
          title: 'Gestão Pública',
          links: [
            { label: 'Planejamento Municipal', to: '/servicos/planejamento-municipal', sub: 'Plano de Saúde e PMS' },
            { label: 'Indicadores Previne Brasil', to: '/servicos#gestao', sub: 'Monitoramento Contínuo' },
            { label: 'Auditoria Ambulatorial', to: '/servicos/auditoria', sub: 'Controle e Avaliação' },
            { label: 'Credenciamento APS', to: '/servicos/credenciamento', sub: 'Habilitação de Serviços' },
          ],
        },
        {
          title: 'Tecnologia & Infra',
          links: [
            { label: 'Hospedagem e-SUS Cloud', to: '/servicos#tecnologia', sub: 'Servidores Dedicados' },
            { label: 'Painel Eletrônico', to: '/servicos#tecnologia', sub: 'Gestão de Filas e Atendimento' },
            { label: 'Sistema de Ponto', to: '/servicos#tecnologia', sub: 'Registro Facial de Servidores' },
            { label: 'Locação de Computadores', to: '/servicos#tecnologia', sub: 'Infraestrutura Completa' },
          ],
        },
      ],
    },
  },
  { label: 'Blog', to: '/blog' },
  { label: 'Contato', to: '/contato' },
]

export const SERVICES = [
  {
    id: 'e-sus-pec',
    title: 'Implantação e-SUS PEC',
    shortDesc: 'Configuração, migração de dados, treinamento e suporte técnico completo para a plataforma e-SUS PEC do Ministério da Saúde.',
    icon: 'laptop-medical',
    tag: 'Sistemas MS',
    to: '/servicos/e-sus-pec',
    featured: true,
  },
  {
    id: 'digisus',
    title: 'Assessoria DIGISUS',
    shortDesc: 'Apoio na inserção, monitoramento e prestação de contas dos Relatórios Quadrimestrais de Gestão no DIGISUS.',
    icon: 'file-chart-column',
    tag: 'Sistemas MS',
    to: '/servicos/digisus',
  },
  {
    id: 'cnes',
    title: 'Cadastro CNES',
    shortDesc: 'Saneamento do CNES para evitar glosas de repasses por inconsistências na vinculação de médicos e equipes de PSF.',
    icon: 'hospital',
    tag: 'Sistemas MS',
    to: '/servicos/cnes',
    featured: true,
  },
  {
    id: 'siops',
    title: 'Sistema SIOPS',
    shortDesc: 'Acompanhamento fiscal bimestral para garantir a declaração e validação corretas do índice constitucional.',
    icon: 'scale-balanced',
    tag: 'Sistemas MS',
    to: '/servicos/siops',
  },
  {
    id: 'planejamento-municipal',
    title: 'Planejamento Municipal',
    shortDesc: 'Assessoria na confecção do PMS, PAS e Relatórios Quadrimestrais de Gestão (RDQA).',
    icon: 'calendar-days',
    tag: 'Gestão Pública',
    to: '/servicos/planejamento-municipal',
    featured: true,
  },
  {
    id: 'auditoria',
    title: 'Auditoria Ambulatorial',
    shortDesc: 'Controle e avaliação analítica do faturamento SUS, revisando prontuários e reduzindo inconsistências.',
    icon: 'magnifying-glass-chart',
    tag: 'Gestão Pública',
    to: '/servicos/auditoria',
  },
  {
    id: 'credenciamento',
    title: 'Credenciamento APS',
    shortDesc: 'Assessoria técnica para habilitação e credenciamento de serviços na Atenção Primária à Saúde.',
    icon: 'certificate',
    tag: 'Gestão Pública',
    to: '/servicos/credenciamento',
  },
  {
    id: 'tecnologia',
    title: 'Tecnologia & Infraestrutura',
    shortDesc: 'Hospedagem Cloud e-SUS, painéis eletrônicos, sistema biométrico de ponto e locação de equipamentos.',
    icon: 'server',
    tag: 'Tecnologia',
    to: '/servicos#tecnologia',
  },
]

export const BLOG_POSTS = [
  {
    slug: 'novo-previne-brasil',
    title: 'Novo Previne Brasil 2025: O Que Muda para os Municípios e Como Garantir os Repasses',
    excerpt: 'O Ministério da Saúde reestruturou os indicadores do Previne Brasil. Entenda as novas metas, os critérios de avaliação e como garantir que seu município não perca verba federal.',
    category: 'Previne Brasil',
    categoryColor: 'blue',
    date: '28 Jun, 2026',
    dateISO: '2026-06-28',
    readTime: '8 min',
    featured: true,
  },
  {
    slug: 'prazos-siops-2026',
    title: 'Prazos SIOPS 2026: Calendário Completo e Riscos de Multa por Descumprimento',
    excerpt: 'O não cumprimento dos prazos de declaração no SIOPS pode resultar em bloqueio de transferências fundo a fundo. Veja o calendário completo e proteja seu município.',
    category: 'SIOPS & Financiamento',
    categoryColor: 'gold',
    date: '20 Jun, 2026',
    dateISO: '2026-06-20',
    readTime: '6 min',
  },
  {
    slug: 'hospedagem-cloud-saude',
    title: 'Hospedagem Cloud para e-SUS PEC: Por que é a única opção segura para municípios',
    excerpt: 'Servidores locais estão sujeitos a quedas de energia, falhas de hardware e ausência de backup. Entenda como a nuvem garante 99,9% de uptime e conformidade com a LGPD.',
    category: 'Tecnologia & Cloud',
    categoryColor: 'blue',
    date: '15 Jun, 2026',
    dateISO: '2026-06-15',
    readTime: '7 min',
  },
  {
    slug: 'organizacao-cnes-atencao-primaria',
    title: 'Organização de Cadastro CNES: A Chave para Eliminar Glosas na Atenção Primária',
    excerpt: 'Cadastros duplicados ou desalinhados com a Receita Federal causam rejeições sistêmicas no Ministério da Saúde. Aprenda o passo a passo do saneamento preventivo.',
    category: 'Regulação e CNES',
    categoryColor: 'gold',
    date: '10 Jun, 2026',
    dateISO: '2026-06-10',
    readTime: '9 min',
  },
  {
    slug: 'elaborar-plano-municipal-saude',
    title: 'Como Elaborar um Plano Municipal de Saúde (PMS) Alinhado às Demandas do SUS',
    excerpt: 'O PMS é o principal norteador fiscal das gestões de saúde municipais. Conheça as melhores metodologias de escuta social, dados demográficos e metas físicas.',
    category: 'Orçamento e Planejamento',
    categoryColor: 'blue',
    date: '02 Jun, 2026',
    dateISO: '2026-06-02',
    readTime: '10 min',
  },
  {
    slug: 'faturamento-sia-sih-auditoria',
    title: 'Faturamento SIA e SIH: Identificando Perdas Silenciosas nas AIHs e AIAs do Município',
    excerpt: 'Muitos hospitais municipais realizam procedimentos que são glosados por falhas banais de preenchimento. Saiba como estruturar uma comissão interna de auditoria.',
    category: 'Auditoria Médica',
    categoryColor: 'gold',
    date: '26 Mai, 2026',
    dateISO: '2026-05-26',
    readTime: '8 min',
  },
]

export const TESTIMONIALS = [
  {
    id: 1,
    name: 'Dra. Carla Fontenelle',
    role: 'Secretária Municipal de Saúde',
    city: 'Município do Ceará (CE)',
    text: 'A PGS transformou nossa gestão de dados. Em 3 meses, zeramos as pendências no DIGISUS e aumentamos em 22% os repasses do Previne Brasil. Trabalho técnico de altíssimo nível.',
    stars: 5,
  },
  {
    id: 2,
    name: 'Francisco Melo',
    role: 'Coordenador de Atenção Primária',
    city: 'Secretaria Municipal de Saúde',
    text: 'A implantação do e-SUS PEC foi feita em tempo recorde e com treinamento completo para toda a equipe. O suporte pós-implantação é rápido e eficiente.',
    stars: 5,
  },
  {
    id: 3,
    name: 'Ana Beatriz Cavalcante',
    role: 'Diretora de Regulação e Controle',
    city: 'Secretaria de Saúde',
    text: 'Recuperamos R$ 180.000 em glosas corrigidas pelo saneamento do CNES. O retorno sobre o investimento foi imediato. Recomendo sem reservas.',
    stars: 5,
  },
]

export const FORM_SERVICE_OPTIONS = [
  { value: '', label: 'Selecione uma opção...' },
  { value: 'e-sus', label: 'Implantação e-SUS PEC / Cloud' },
  { value: 'digisus', label: 'Assessoria DIGISUS & SIOPS' },
  { value: 'cnes', label: 'Auditoria e Saneamento CNES' },
  { value: 'planejamento', label: 'Planejamento Municipal de Saúde' },
  { value: 'auditoria', label: 'Faturamento SIA / SIH / Auditoria' },
  { value: 'tecnologia', label: 'Locação de Computadores / Biometria Facial' },
  { value: 'outro', label: 'Outra Demanda' },
]

export const SEO_DEFAULTS = {
  siteName: 'PGS Assessoria',
  defaultTitle: 'Consultoria em Saúde Pública Ceará | PGS Assessoria',
  defaultDescription:
    'Planejamento, Gestão e Consultoria em Saúde Pública Municipal no Ceará. Implantação e-SUS PEC, DIGISUS, CNES, SIOPS, auditoria e capacitação para municípios.',
  defaultKeywords:
    'consultoria em saúde pública, consultoria para municípios, consultoria SUS, gestão pública da saúde, implantação e-SUS PEC, consultoria DIGISUS, consultoria CNES, consultoria SIOPS',
  twitterHandle: '@pgsassessoria',
}
