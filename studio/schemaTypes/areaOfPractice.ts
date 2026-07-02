import { defineField, defineType } from 'sanity'

export default defineType({
  name: 'areaOfPractice',
  title: 'Área de atuação',
  type: 'document',
  fields: [
    defineField({
      name: 'titulo',
      title: 'Título',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'descricao',
      title: 'Descrição curta',
      type: 'text',
      rows: 3,
      validation: (Rule) => Rule.required().max(220),
    }),
    defineField({
      name: 'icone',
      title: 'Ícone',
      description: 'Nome de um ícone simples (usado apenas como referência visual no card).',
      type: 'string',
      options: {
        list: [
          { title: 'Folha (autoconhecimento)', value: 'folha' },
          { title: 'Coração (relacionamentos)', value: 'coracao' },
          { title: 'Onda (ansiedade/estresse)', value: 'onda' },
          { title: 'Sol (autoestima)', value: 'sol' },
          { title: 'Semente (desenvolvimento pessoal)', value: 'semente' },
          { title: 'Concha (luto e perdas)', value: 'concha' },
        ],
      },
      initialValue: 'folha',
    }),
    defineField({
      name: 'ordem',
      title: 'Ordem de exibição',
      type: 'number',
      initialValue: 0,
    }),
  ],
  orderings: [
    {
      title: 'Ordem de exibição',
      name: 'ordemAsc',
      by: [{ field: 'ordem', direction: 'asc' }],
    },
  ],
  preview: {
    select: { title: 'titulo', subtitle: 'descricao' },
  },
})
