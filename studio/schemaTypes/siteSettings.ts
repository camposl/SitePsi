import { defineField, defineType } from 'sanity'

export default defineType({
  name: 'siteSettings',
  title: 'Configurações gerais',
  type: 'document',
  fields: [
    defineField({
      name: 'nomePsicologa',
      title: 'Nome da psicóloga',
      type: 'string',
      initialValue: 'Dra. Ana Beatriz Ribeiro',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'crp',
      title: 'CRP (registro profissional)',
      type: 'string',
      description: 'Ex: CRP 06/123456',
      initialValue: 'CRP 06/123456',
    }),
    defineField({
      name: 'tagline',
      title: 'Frase curta de identidade (usada no cabeçalho/rodapé)',
      type: 'string',
      initialValue: 'Psicologia clínica on-line',
    }),
    defineField({
      name: 'logoTexto',
      title: 'Texto do logotipo',
      description: 'Enquanto não há uma logo definitiva, o nome/sigla é exibido em texto estilizado.',
      type: 'string',
      initialValue: 'ana beatriz',
    }),
    defineField({
      name: 'favicon',
      title: 'Ícone do site (favicon)',
      type: 'image',
    }),
    defineField({
      name: 'whatsappNumero',
      title: 'Número do WhatsApp (com DDI e DDD)',
      description: 'Formato internacional sem espaços, ex: 5511999998888',
      type: 'string',
      validation: (Rule) =>
        Rule.required().regex(/^\d{10,15}$/, {
          name: 'telefone',
          invert: false,
        }).error('Use apenas números, com DDI e DDD. Ex: 5511999998888'),
      initialValue: '5511999998888',
    }),
    defineField({
      name: 'whatsappMensagemPadrao',
      title: 'Mensagem pré-preenchida do WhatsApp',
      type: 'string',
      initialValue: 'Olá! Gostaria de agendar uma consulta.',
    }),
    defineField({
      name: 'email',
      title: 'E-mail de contato',
      type: 'string',
      initialValue: 'contato@anabeatrizpsicologa.com.br',
    }),
    defineField({
      name: 'instagram',
      title: 'Link do Instagram',
      type: 'url',
    }),
    defineField({
      name: 'horarios',
      title: 'Horários de atendimento',
      type: 'array',
      of: [{ type: 'string' }],
      description: 'Cada item é uma linha exibida na página de Contato e no rodapé.',
      initialValue: [
        'Segunda a sexta, das 8h às 20h',
        'Sábados, das 9h às 13h (sob consulta)',
      ],
    }),
    defineField({
      name: 'textoRodape',
      title: 'Texto adicional do rodapé',
      type: 'text',
      rows: 2,
      initialValue:
        'Atendimento 100% on-line, para todo o Brasil, com sigilo e acolhimento.',
    }),
  ],
  preview: {
    prepare: () => ({ title: 'Configurações gerais' }),
  },
})
