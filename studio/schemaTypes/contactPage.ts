import { defineField, defineType } from 'sanity'

export default defineType({
  name: 'contactPage',
  title: 'Página: Contato',
  type: 'document',
  fields: [
    defineField({
      name: 'titulo',
      title: 'Título da página',
      type: 'string',
      initialValue: 'Vamos conversar',
    }),
    defineField({
      name: 'introducao',
      title: 'Texto de introdução',
      type: 'text',
      rows: 3,
      initialValue:
        'O primeiro passo é o mais simples: me chame no WhatsApp e vamos encontrar o melhor horário para conversarmos.',
    }),
    defineField({
      name: 'whatsappCtaTexto',
      title: 'Texto do botão de WhatsApp',
      type: 'string',
      initialValue: 'Agendar consulta pelo WhatsApp',
    }),
    defineField({
      name: 'horariosTitulo',
      title: 'Título da seção de horários',
      type: 'string',
      initialValue: 'Horários de atendimento',
    }),
    defineField({
      name: 'formularioTitulo',
      title: 'Título do formulário',
      type: 'string',
      initialValue: 'Prefere escrever? Deixe sua mensagem',
    }),
    defineField({
      name: 'formularioDescricao',
      title: 'Descrição do formulário',
      type: 'text',
      rows: 2,
      initialValue: 'Retorno o contato assim que possível, geralmente em até 1 dia útil.',
    }),
  ],
  preview: {
    prepare: () => ({ title: 'Página: Contato' }),
  },
})
