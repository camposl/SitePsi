import { defineField, defineType } from 'sanity'

export default defineType({
  name: 'servicesPage',
  title: 'Página: Serviços e Abordagem',
  type: 'document',
  groups: [
    { name: 'intro', title: 'O que é telepsicologia' },
    { name: 'formatos', title: 'Formatos e valores' },
  ],
  fields: [
    defineField({
      name: 'titulo',
      title: 'Título da página',
      type: 'string',
      group: 'intro',
      initialValue: 'Serviços e abordagem',
    }),
    defineField({
      name: 'oQueETitulo',
      title: 'Título: O que é telepsicologia',
      type: 'string',
      group: 'intro',
      initialValue: 'O que é a telepsicologia?',
    }),
    defineField({
      name: 'oQueETexto',
      title: 'Texto: O que é telepsicologia',
      type: 'array',
      of: [{ type: 'block' }],
      group: 'intro',
      initialValue: [
        {
          _type: 'block',
          style: 'normal',
          children: [
            {
              _type: 'span',
              text:
                'A telepsicologia é o atendimento psicológico realizado por videochamada, regulamentado pelo Conselho Federal de Psicologia. Ela oferece o mesmo cuidado e sigilo de uma consulta presencial, com a praticidade de você estar no ambiente onde se sente mais confortável.',
            },
          ],
        },
      ],
    }),
    defineField({
      name: 'paraQuemTitulo',
      title: 'Título: Para quem é indicada',
      type: 'string',
      group: 'intro',
      initialValue: 'Para quem é indicada',
    }),
    defineField({
      name: 'paraQuemTexto',
      title: 'Texto: Para quem é indicada',
      type: 'array',
      of: [{ type: 'block' }],
      group: 'intro',
      initialValue: [
        {
          _type: 'block',
          style: 'normal',
          children: [
            {
              _type: 'span',
              text:
                'Indicada para quem busca praticidade e flexibilidade de horário, mora longe dos grandes centros, tem dificuldade de locomoção ou simplesmente se sente mais à vontade em um ambiente familiar. Não é indicada para quadros que exijam intervenção presencial imediata ou de urgência.',
            },
          ],
        },
      ],
    }),
    defineField({
      name: 'formatosTitulo',
      title: 'Título da seção de formatos',
      type: 'string',
      group: 'formatos',
      initialValue: 'Formatos de atendimento',
    }),
    defineField({
      name: 'formatosNota',
      title: 'Nota sobre valores',
      type: 'text',
      rows: 2,
      group: 'formatos',
      initialValue:
        'Os valores variam conforme o formato e a frequência combinados. Consulte condições atualizadas diretamente pelo WhatsApp.',
    }),
  ],
  preview: {
    prepare: () => ({ title: 'Página: Serviços e Abordagem' }),
  },
})
