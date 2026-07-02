import { defineConfig } from 'sanity'
import { structureTool } from 'sanity/structure'
import { visionTool } from '@sanity/vision'
import { schemaTypes } from './schemaTypes'

const projectId = process.env.SANITY_STUDIO_PROJECT_ID || '<seu-project-id>'
const dataset = process.env.SANITY_STUDIO_DATASET || 'production'

// Documentos "singleton": existe apenas 1 instância (ex: uma página Home, uma Home de configurações)
const singletonTypes = new Set([
  'siteSettings',
  'homePage',
  'aboutPage',
  'servicesPage',
  'contactPage',
])

export default defineConfig({
  name: 'default',
  title: 'Telepsicologia — Painel de Conteúdo',

  projectId,
  dataset,

  plugins: [
    structureTool({
      structure: (S) =>
        S.list()
          .title('Conteúdo do site')
          .items([
            S.listItem()
              .title('Configurações gerais')
              .id('siteSettings')
              .child(
                S.document().schemaType('siteSettings').documentId('siteSettings')
              ),
            S.divider(),
            S.listItem()
              .title('Página: Home')
              .id('homePage')
              .child(S.document().schemaType('homePage').documentId('homePage')),
            S.listItem()
              .title('Página: Sobre')
              .id('aboutPage')
              .child(S.document().schemaType('aboutPage').documentId('aboutPage')),
            S.listItem()
              .title('Página: Serviços e Abordagem')
              .id('servicesPage')
              .child(
                S.document().schemaType('servicesPage').documentId('servicesPage')
              ),
            S.listItem()
              .title('Página: Contato')
              .id('contactPage')
              .child(
                S.document().schemaType('contactPage').documentId('contactPage')
              ),
            S.divider(),
            S.documentTypeListItem('areaOfPractice').title('Áreas de atuação'),
            S.documentTypeListItem('testimonial').title('Depoimentos'),
            S.documentTypeListItem('pricingPlan').title('Formatos de atendimento'),
          ]),
    }),
    visionTool(),
  ],

  schema: {
    types: schemaTypes,
    // Impede que o usuário crie múltiplos documentos dos tipos singleton pela busca/criação genérica
    templates: (templates) =>
      templates.filter(({ schemaType }) => !singletonTypes.has(schemaType)),
  },

  document: {
    // Remove as ações de duplicar/criar para os tipos singleton, e some com eles da lista de "novo documento"
    actions: (input, context) =>
      singletonTypes.has(context.schemaType)
        ? input.filter(({ action }) => action && !['duplicate', 'delete'].includes(action))
        : input,
    newDocumentOptions: (prev, { creationContext }) => {
      if (creationContext.type === 'global') {
        return prev.filter(({ templateId }) => !singletonTypes.has(templateId))
      }
      return prev
    },
  },
})
