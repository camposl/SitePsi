import { defineField, defineType } from 'sanity'

export default defineType({
  name: 'homePage',
  title: 'Página: Home',
  type: 'document',
  groups: [
    { name: 'hero', title: 'Topo (Hero)' },
    { name: 'comoFunciona', title: 'Como funciona' },
    { name: 'bio', title: 'Mini-bio' },
    { name: 'areas', title: 'Áreas de atuação' },
    { name: 'depoimentos', title: 'Depoimentos' },
    { name: 'ctaFinal', title: 'CTA final' },
  ],
  fields: [
    defineField({
      name: 'heroHeadline',
      title: 'Título principal (headline)',
      type: 'string',
      group: 'hero',
      initialValue: 'Cuidar da sua mente também pode ser um gesto de leveza',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'heroSubheadline',
      title: 'Subtítulo',
      type: 'text',
      rows: 3,
      group: 'hero',
      initialValue:
        'Atendimento psicológico 100% on-line, com escuta acolhedora e sigilo, para você se cuidar de onde estiver.',
    }),
    defineField({
      name: 'heroImagem',
      title: 'Imagem do topo',
      type: 'image',
      group: 'hero',
      options: { hotspot: true },
    }),
    defineField({
      name: 'heroCtaTexto',
      title: 'Texto do botão principal',
      type: 'string',
      group: 'hero',
      initialValue: 'Agendar pelo WhatsApp',
    }),
    defineField({
      name: 'comoFuncionaTitulo',
      title: 'Título da seção',
      type: 'string',
      group: 'comoFunciona',
      initialValue: 'Como funciona',
    }),
    defineField({
      name: 'comoFuncionaPassos',
      title: 'Passos',
      type: 'array',
      group: 'comoFunciona',
      of: [
        {
          type: 'object',
          name: 'passo',
          fields: [
            { name: 'titulo', title: 'Título', type: 'string' },
            { name: 'descricao', title: 'Descrição', type: 'text', rows: 2 },
          ],
          preview: { select: { title: 'titulo', subtitle: 'descricao' } },
        },
      ],
      validation: (Rule) => Rule.max(3).min(3),
      initialValue: [
        {
          titulo: 'Agendar',
          descricao: 'Você entra em contato pelo WhatsApp e combinamos o melhor horário.',
        },
        {
          titulo: 'Sessão on-line',
          descricao: 'Nos encontramos por videochamada, num espaço seguro e confidencial.',
        },
        {
          titulo: 'Acompanhamento',
          descricao: 'Seguimos juntas construindo seu processo, no seu tempo.',
        },
      ],
    }),
    defineField({
      name: 'bioTitulo',
      title: 'Título da seção',
      type: 'string',
      group: 'bio',
      initialValue: 'Um pouco sobre mim',
    }),
    defineField({
      name: 'bioTexto',
      title: 'Texto da mini-bio',
      type: 'text',
      rows: 4,
      group: 'bio',
      initialValue:
        'Sou psicóloga clínica e acredito que todo mundo merece um espaço de escuta sem julgamentos. Há mais de 8 anos acompanho pessoas em seus processos de autoconhecimento, sempre com base em evidências científicas e muito cuidado.',
    }),
    defineField({
      name: 'bioFoto',
      title: 'Foto da psicóloga',
      type: 'image',
      group: 'bio',
      options: { hotspot: true },
    }),
    defineField({
      name: 'bioCtaTexto',
      title: 'Texto do link para a página Sobre',
      type: 'string',
      group: 'bio',
      initialValue: 'Conheça minha trajetória',
    }),
    defineField({
      name: 'areasTitulo',
      title: 'Título da seção',
      type: 'string',
      group: 'areas',
      initialValue: 'Áreas de atuação',
    }),
    defineField({
      name: 'areasSubtitulo',
      title: 'Subtítulo da seção',
      type: 'text',
      rows: 2,
      group: 'areas',
      initialValue: 'Alguns dos temas que costumo acompanhar em consulta.',
    }),
    defineField({
      name: 'depoimentosTitulo',
      title: 'Título da seção',
      type: 'string',
      group: 'depoimentos',
      initialValue: 'Quem já passou por aqui',
    }),
    defineField({
      name: 'ctaFinalTitulo',
      title: 'Título',
      type: 'string',
      group: 'ctaFinal',
      initialValue: 'Vamos conversar?',
    }),
    defineField({
      name: 'ctaFinalTexto',
      title: 'Texto',
      type: 'text',
      rows: 2,
      group: 'ctaFinal',
      initialValue: 'Dar o primeiro passo pode ser mais simples do que parece. Estou aqui para te ouvir.',
    }),
    defineField({
      name: 'ctaFinalBotaoTexto',
      title: 'Texto do botão',
      type: 'string',
      group: 'ctaFinal',
      initialValue: 'Falar no WhatsApp',
    }),
  ],
  preview: {
    prepare: () => ({ title: 'Página: Home' }),
  },
})
