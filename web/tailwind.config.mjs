/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        // Verde-sálvia — cor primária institucional
        sage: {
          50: '#F4F6F1',
          100: '#E7EBE0',
          200: '#CFD8C3',
          300: '#B2C0A0',
          400: '#9AAB84',
          500: '#7F9468', // base
          600: '#657653',
          700: '#4E5C40',
        },
        // Bege / areia — fundo e superfícies secundárias
        sand: {
          50: '#FDFBF8',
          100: '#F7F1E7',
          200: '#EFE5D3',
          300: '#E2D2B4',
        },
        // Terracota suave — cor de destaque (CTAs, ícones)
        terracotta: {
          400: '#DA9576',
          500: '#C77B58', // base
          600: '#AC6244',
          700: '#8C4E36',
        },
        // Branco-osso — fundo principal
        bone: '#FDFBF5',
        // Texto — marrom-acinzentado quente, nunca preto puro
        ink: {
          DEFAULT: '#3E3A34',
          light: '#6B655C',
        },
      },
      fontFamily: {
        serif: ['"Fraunces"', 'ui-serif', 'Georgia', 'serif'],
        sans: ['"Nunito Sans"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        xl2: '1.25rem',
        blob: '2.5rem',
      },
    },
  },
  plugins: [],
}
