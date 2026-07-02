import { defineField, defineType } from 'sanity'

export default defineType({
  name: 'testimonial',
  title: 'Depoimento',
  type: 'document',
  fields: [
    defineField({
      name: 'texto',
      title: 'Depoimento',
      type: 'text',
      rows: 4,
      validation: (Rule) => Rule.required().max(400),
    }),
    defineField({
      name: 'autor',
      title: 'Identificação do autor',
      description:
        'Por sigilo, recomenda-se usar apenas iniciais ou "Paciente há X meses". Nunca use o nome completo sem autorização expressa.',
      type: 'string',
      initialValue: 'M. S., paciente há 8 meses',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'destaque',
      title: 'Exibir na Home',
      type: 'boolean',
      initialValue: true,
    }),
  ],
  preview: {
    select: { title: 'autor', subtitle: 'texto' },
  },
})
