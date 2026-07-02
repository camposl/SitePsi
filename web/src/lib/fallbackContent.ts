import type { SanityImage } from './sanity'

// Conteúdo de placeholder exibido enquanto o Sanity não está configurado
// (ou enquanto um campo específico ainda não foi preenchido no CMS).
// Assim que o Studio estiver rodando com dados reais, estes valores
// deixam de ser usados automaticamente (veja `fetchWithFallback` em sanity.ts).

// Nenhuma foto real de placeholder é versionada no repositório; sem imagem
// definida, o componente `Photo.astro` exibe um bloco ilustrativo orgânico.
const semFoto: SanityImage | undefined = undefined

export const siteSettingsFallback = {
  nomePsicologa: 'Dra. Ana Beatriz Ribeiro',
  crp: 'CRP 06/123456',
  tagline: 'Psicologia clínica on-line',
  logoTexto: 'ana beatriz',
  whatsappNumero: '5511999998888',
  whatsappMensagemPadrao: 'Olá! Gostaria de agendar uma consulta.',
  email: 'contato@anabeatrizpsicologa.com.br',
  instagram: 'https://instagram.com',
  horarios: ['Segunda a sexta, das 8h às 20h', 'Sábados, das 9h às 13h (sob consulta)'],
  textoRodape: 'Atendimento 100% on-line, para todo o Brasil, com sigilo e acolhimento.',
}

export const homePageFallback = {
  heroHeadline: 'Cuidar da sua mente também pode ser um gesto de leveza',
  heroSubheadline:
    'Atendimento psicológico 100% on-line, com escuta acolhedora e sigilo, para você se cuidar de onde estiver.',
  heroImagem: semFoto,
  heroCtaTexto: 'Agendar pelo WhatsApp',
  comoFuncionaTitulo: 'Como funciona',
  comoFuncionaPassos: [
    { titulo: 'Agendar', descricao: 'Você entra em contato pelo WhatsApp e combinamos o melhor horário.' },
    { titulo: 'Sessão on-line', descricao: 'Nos encontramos por videochamada, num espaço seguro e confidencial.' },
    { titulo: 'Acompanhamento', descricao: 'Seguimos juntas construindo seu processo, no seu tempo.' },
  ],
  bioTitulo: 'Um pouco sobre mim',
  bioTexto:
    'Sou psicóloga clínica e acredito que todo mundo merece um espaço de escuta sem julgamentos. Há mais de 8 anos acompanho pessoas em seus processos de autoconhecimento, sempre com base em evidências científicas e muito cuidado.',
  bioFoto: semFoto,
  bioCtaTexto: 'Conheça minha trajetória',
  areasTitulo: 'Áreas de atuação',
  areasSubtitulo: 'Alguns dos temas que costumo acompanhar em consulta.',
  depoimentosTitulo: 'Quem já passou por aqui',
  ctaFinalTitulo: 'Vamos conversar?',
  ctaFinalTexto: 'Dar o primeiro passo pode ser mais simples do que parece. Estou aqui para te ouvir.',
  ctaFinalBotaoTexto: 'Falar no WhatsApp',
}

export const aboutPageFallback = {
  titulo: 'Sobre mim',
  foto: semFoto,
  introducao:
    'Sou Ana Beatriz, psicóloga clínica formada com muito orgulho e movida pela crença de que a terapia é um ato de cuidado — comigo, com meus pacientes e com o processo de cada um.',
  trajetoria: [
    {
      _type: 'block',
      _key: 'traj-1',
      style: 'normal',
      children: [
        {
          _type: 'span',
          _key: 'traj-1-span',
          text:
            'Graduada em Psicologia pela Universidade Placeholder (2014), com especialização em Terapia Cognitivo-Comportamental (TCC) pelo Instituto Placeholder (2017). Desde então, venho me dedicando ao atendimento clínico on-line, unindo rigor técnico e uma escuta genuinamente humana.',
        },
      ],
    },
  ],
  abordagem: [
    {
      _type: 'block',
      _key: 'abord-1',
      style: 'normal',
      children: [
        {
          _type: 'span',
          _key: 'abord-1-span',
          text:
            'Meu trabalho é fundamentado principalmente na Terapia Cognitivo-Comportamental (TCC), abordagem com ampla evidência científica, que busca compreender como pensamentos, emoções e comportamentos se conectam. Cada processo é único: adapto as técnicas ao seu momento de vida, sempre respeitando seu tempo e sua história.',
        },
      ],
    },
  ],
  crp: 'CRP 06/123456',
  frase: 'Acredito que ninguém deveria atravessar seus momentos difíceis sozinho.',
}

export const servicesPageFallback = {
  titulo: 'Serviços e abordagem',
  oQueETitulo: 'O que é a telepsicologia?',
  oQueETexto: [
    {
      _type: 'block',
      _key: 'oque-1',
      style: 'normal',
      children: [
        {
          _type: 'span',
          _key: 'oque-1-span',
          text:
            'A telepsicologia é o atendimento psicológico realizado por videochamada, regulamentado pelo Conselho Federal de Psicologia. Ela oferece o mesmo cuidado e sigilo de uma consulta presencial, com a praticidade de você estar no ambiente onde se sente mais confortável.',
        },
      ],
    },
  ],
  paraQuemTitulo: 'Para quem é indicada',
  paraQuemTexto: [
    {
      _type: 'block',
      _key: 'paraquem-1',
      style: 'normal',
      children: [
        {
          _type: 'span',
          _key: 'paraquem-1-span',
          text:
            'Indicada para quem busca praticidade e flexibilidade de horário, mora longe dos grandes centros, tem dificuldade de locomoção ou simplesmente se sente mais à vontade em um ambiente familiar. Não é indicada para quadros que exijam intervenção presencial imediata ou de urgência.',
        },
      ],
    },
  ],
  formatosTitulo: 'Formatos de atendimento',
  formatosNota:
    'Os valores variam conforme o formato e a frequência combinados. Consulte condições atualizadas diretamente pelo WhatsApp.',
}

export const contactPageFallback = {
  titulo: 'Vamos conversar',
  introducao:
    'O primeiro passo é o mais simples: me chame no WhatsApp e vamos encontrar o melhor horário para conversarmos.',
  whatsappCtaTexto: 'Agendar consulta pelo WhatsApp',
  horariosTitulo: 'Horários de atendimento',
  formularioTitulo: 'Prefere escrever? Deixe sua mensagem',
  formularioDescricao: 'Retorno o contato assim que possível, geralmente em até 1 dia útil.',
}

export const areasOfPracticeFallback = [
  { _id: 'placeholder-1', titulo: 'Ansiedade', descricao: 'Ferramentas para lidar com preocupação excessiva e crises de ansiedade no dia a dia.', icone: 'onda' },
  { _id: 'placeholder-2', titulo: 'Autoconhecimento', descricao: 'Um espaço para se entender melhor e construir escolhas mais alinhadas com quem você é.', icone: 'folha' },
  { _id: 'placeholder-3', titulo: 'Relacionamentos', descricao: 'Cuidado com vínculos afetivos, familiares e sociais que fazem parte da sua vida.', icone: 'coracao' },
  { _id: 'placeholder-4', titulo: 'Autoestima', descricao: 'Fortalecimento da relação consigo mesmo e da confiança nas próprias capacidades.', icone: 'sol' },
]

export const testimonialsFallback = [
  { _id: 'depo-1', texto: 'A terapia on-line facilitou muito minha rotina. Me senti acolhida desde a primeira sessão.', autor: 'M. S., paciente há 8 meses' },
  { _id: 'depo-2', texto: 'Encontrei um espaço seguro para falar sobre o que sentia sem medo de julgamento.', autor: 'R. A., paciente há 1 ano' },
  { _id: 'depo-3', texto: 'Recomendo muito. O atendimento por vídeo é tão bom quanto o presencial, ou até melhor.', autor: 'C. T., paciente há 4 meses' },
]

export const pricingPlansFallback = [
  { _id: 'plano-1', titulo: 'Sessão avulsa', frequencia: 'Sem compromisso fixo', descricao: 'Ideal para quem quer experimentar o processo terapêutico ou tem uma necessidade pontual.', precoLabel: 'Consulte valores via WhatsApp', destaque: false },
  { _id: 'plano-2', titulo: 'Pacote mensal', frequencia: '1x por semana', descricao: 'Formato mais indicado para processos contínuos de acompanhamento psicológico.', precoLabel: 'Consulte valores via WhatsApp', destaque: true },
  { _id: 'plano-3', titulo: 'Pacote quinzenal', frequencia: 'A cada 15 dias', descricao: 'Para quem já está em processo avançado e busca espaçar o acompanhamento.', precoLabel: 'Consulte valores via WhatsApp', destaque: false },
]
