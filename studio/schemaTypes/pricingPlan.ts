import { defineField, defineType } from 'sanity'

export default defineType({
  name: 'pricingPlan',
  title: 'Formato de atendimento',
  type: 'document',
  fields: [
    defineField({
      name: 'titulo',
      title: 'Título',
      type: 'string',
      description: 'Ex: Sessão avulsa, Pacote mensal, Pacote trimestral',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'frequencia',
      title: 'Frequência sugerida',
      type: 'string',
      description: 'Ex: 1x por semana, Quinzenal',
    }),
    defineField({
      name: 'descricao',
      title: 'Descrição',
      type: 'text',
      rows: 3,
    }),
    defineField({
      name: 'precoLabel',
      title: 'Texto de valor',
      description: 'Ex: "Consulte valores via WhatsApp" ou "A partir de R$ 150"',
      type: 'string',
      initialValue: 'Consulte valores via WhatsApp',
    }),
    defineField({
      name: 'destaque',
      title: 'Marcar como opção recomendada',
      type: 'boolean',
      initialValue: false,
    }),
    defineField({
      name: 'ordem',
      title: 'Ordem de exibição',
      type: 'number',
      initialValue: 0,
    }),
  ],
  orderings: [
    { title: 'Ordem de exibição', name: 'ordemAsc', by: [{ field: 'ordem', direction: 'asc' }] },
  ],
  preview: {
    select: { title: 'titulo', subtitle: 'precoLabel' },
  },
})
