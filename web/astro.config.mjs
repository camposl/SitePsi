import { defineConfig } from 'astro/config'
import tailwind from '@astrojs/tailwind'

// Site estático (build-time rendering). Sem servidor/backend próprio:
// todo o conteúdo é buscado do Sanity durante o `astro build`.
export default defineConfig({
  site: 'https://exemplo-anabeatrizpsicologa.vercel.app',
  output: 'static',
  integrations: [
    tailwind({
      applyBaseStyles: false,
    }),
  ],
  image: {
    // Permite otimizar imagens servidas pelo CDN de imagens do Sanity
    domains: ['cdn.sanity.io'],
  },
})
