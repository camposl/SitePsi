import { defineField, defineType } from 'sanity'

export default defineType({
  name: 'aboutPage',
  title: 'Página: Sobre',
  type: 'document',
  fields: [
    defineField({
      name: 'titulo',
      title: 'Título da página',
      type: 'string',
      initialValue: 'Sobre mim',
    }),
    defineField({
      name: 'foto',
      title: 'Foto profissional',
      type: 'image',
      options: { hotspot: true },
    }),
    defineField({
      name: 'introducao',
      title: 'Parágrafo de introdução',
      type: 'text',
      rows: 4,
      initialValue:
        'Sou Ana Beatriz, psicóloga clínica formada com muito orgulho e movida pela crença de que a terapia é um ato de cuidado — comigo, com meus pacientes e com o processo de cada um.',
    }),
    defineField({
      name: 'trajetoria',
      title: 'Trajetória e formação',
      type: 'array',
      of: [{ type: 'block' }],
      initialValue: [
        {
          _type: 'block',
          style: 'normal',
          children: [
            {
              _type: 'span',
              text:
                'Graduada em Psicologia pela Universidade Placeholder (2014), com especialização em Terapia Cognitivo-Comportamental (TCC) pelo Instituto Placeholder (2017). Desde então, venho me dedicando ao atendimento clínico on-line, unindo rigor técnico e uma escuta genuinamente humana.',
            },
          ],
        },
      ],
    }),
    defineField({
      name: 'abordagem',
      title: 'Abordagem terapêutica',
      type: 'array',
      of: [{ type: 'block' }],
      initialValue: [
        {
          _type: 'block',
          style: 'normal',
          children: [
            {
              _type: 'span',
              text:
                'Meu trabalho é fundamentado principalmente na Terapia Cognitivo-Comportamental (TCC), abordagem com ampla evidência científica, que busca compreender como pensamentos, emoções e comportamentos se conectam. Cada processo é único: adapto as técnicas ao seu momento de vida, sempre respeitando seu tempo e sua história.',
            },
          ],
        },
      ],
    }),
    defineField({
      name: 'crp',
      title: 'CRP (registro profissional)',
      type: 'string',
      initialValue: 'CRP 06/123456',
    }),
    defineField({
      name: 'frase',
      title: 'Frase de destaque (citação)',
      type: 'text',
      rows: 2,
      initialValue: 'Acredito que ninguém deveria atravessar seus momentos difíceis sozinho.',
    }),
  ],
  preview: {
    prepare: () => ({ title: 'Página: Sobre' }),
  },
})
