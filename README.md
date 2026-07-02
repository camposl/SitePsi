# Site institucional + captação — Telepsicologia

Site institucional e de captação de pacientes para uma psicóloga que atende exclusivamente on-line. Duplo objetivo: transmitir credibilidade profissional e converter visitantes em agendamentos via WhatsApp.

Projeto composto por duas partes independentes:

```
site-telepsicologia/
├── web/     # Site estático (Astro) — o que os visitantes acessam
└── studio/  # Sanity Studio (CMS headless) — painel de edição da psicóloga
```

## Decisões técnicas

**Astro (site estático) em vez de Next.js.** O site é majoritariamente conteúdo institucional, sem interatividade complexa — o caso de uso ideal para a arquitetura de "ilhas" do Astro, que envia zero JavaScript por padrão para páginas sem interação no cliente. Isso resulta em carregamento mais rápido no celular (a maior parte do tráfego esperado), sem abrir mão de otimização de imagens (`astro:assets`), roteamento por arquivos e integração simples com Tailwind. Next.js traria complexidade desnecessária (SSR/ISR, runtime de servidor) para um site que é 100% estático e sem backend próprio.

**Sanity como CMS headless.** Editor de blocos maduro, Studio customizável hospedado gratuitamente (via `sanity deploy`), API generosa no plano gratuito e webhooks nativos para acionar rebuilds — exatamente o que é necessário aqui: a psicóloga edita textos/fotos/valores no Studio, publica, e isso dispara automaticamente um novo build do site estático.

**Tailwind CSS** para aplicar consistentemente a paleta e o espaçamento pedidos, com tokens de design centralizados em `web/tailwind.config.mjs`.

**Sem backend de aplicação.** Todos os agendamentos são direcionados para o WhatsApp (`wa.me`) com mensagem pré-preenchida. O formulário de contato é uma alternativa simples que usa **Netlify Forms** (zero configuração, se hospedado no Netlify) ou um endpoint externo tipo **Formspree** (se hospedado em outra plataforma, como Vercel) — configurável por variável de ambiente, sem exigir servidor próprio.

**Resiliente a CMS "vazio".** Cada página busca conteúdo no Sanity e mescla com um conjunto de dados de placeholder (`web/src/lib/fallbackContent.ts`). Isso permite rodar o site localmente com `npm install && npm run dev` **antes mesmo de configurar o Sanity**, e nunca deixa uma seção quebrada caso um campo específico ainda não tenha sido preenchido no CMS.

## Identidade visual

Como não havia logo definida, foi proposta uma direção coerente com o tom pedido:

- **Paleta**: verde-sálvia (cor primária/institucional), bege/areia (fundos secundários), terracota suave (destaque/CTAs), branco-osso (fundo principal). Tokens em `web/tailwind.config.mjs` (`sage`, `sand`, `terracotta`, `bone`, `ink`).
- **Tipografia**: [Fraunces](https://fonts.google.com/specimen/Fraunces) (serifada, acolhedora) para títulos; [Nunito Sans](https://fonts.google.com/specimen/Nunito+Sans) para corpo de texto. Carregadas via `@fontsource` (self-hosted, sem dependência de CDN externo).
- **Logo**: enquanto não há uma marca definitiva, o nome da psicóloga é exibido em texto estilizado minúsculo no cabeçalho (`logoTexto`, editável no CMS). Quando houver uma logo definitiva, basta trocar o componente `Header.astro` para usar uma imagem.
- **Formas**: bordas bem arredondadas (`rounded-xl2`, `rounded-blob`), ícones orgânicos desenhados à mão (folha, onda, coração, sol) em vez de ícones clínicos, fotografias em molduras orgânicas (blob) em vez de retângulos retos.

## Estrutura de conteúdo editável (CMS)

No Sanity Studio, o conteúdo é organizado em:

| Tipo | O que controla |
|---|---|
| `siteSettings` (singleton) | Nome, CRP, WhatsApp, e-mail, Instagram, horários, textos do rodapé |
| `homePage` (singleton) | Textos e imagem do Hero, passos do "Como funciona", mini-bio, títulos das seções |
| `aboutPage` (singleton) | Foto, introdução, trajetória/formação (rich text), abordagem terapêutica (rich text), CRP, frase de destaque |
| `servicesPage` (singleton) | Textos sobre telepsicologia, para quem é indicada, nota sobre valores |
| `contactPage` (singleton) | Textos da página de contato e do formulário |
| `areaOfPractice` (lista) | Cards de "Áreas de atuação" (título, descrição, ícone) |
| `testimonial` (lista) | Depoimentos exibidos na Home |
| `pricingPlan` (lista) | Formatos de atendimento (avulso, pacote etc.) e texto de valor |

Todos os textos, a foto de perfil, as áreas de atuação e os formatos/valores são editáveis sem tocar em código.

---

## Setup local

Pré-requisitos: Node.js 20+ e uma conta gratuita em [sanity.io](https://www.sanity.io) (necessária apenas para editar conteúdo real; o site roda sem ela, usando placeholders).

### 1. Studio (CMS)

```bash
cd site-telepsicologia/studio
npm install
```

Crie um projeto Sanity (se ainda não tiver um):

```bash
npx sanity@latest init
# Escolha "Create new project", dataset "production",
# e quando perguntado sobre template, escolha "Clean project with no predefined schemas"
# (o schema já está pronto neste repositório, em schemaTypes/)
```

Copie o `.env.example` para `.env` e preencha com o `projectId` gerado:

```bash
cp .env.example .env
```

```
SANITY_STUDIO_PROJECT_ID=seu-project-id
SANITY_STUDIO_DATASET=production
```

Rode o Studio localmente:

```bash
npm run dev
```

Acesse `http://localhost:3333`, faça login e preencha os documentos (Configurações gerais, as 4 páginas, áreas de atuação, depoimentos e formatos de atendimento).

### 2. Site (Astro)

Em outro terminal:

```bash
cd site-telepsicologia/web
npm install
cp .env.example .env
```

Preencha `.env` com o mesmo `projectId`/`dataset` usados no Studio:

```
PUBLIC_SANITY_PROJECT_ID=seu-project-id
PUBLIC_SANITY_DATASET=production
```

> Se deixar `PUBLIC_SANITY_PROJECT_ID` em branco, o site funciona normalmente usando o conteúdo de placeholder definido em `src/lib/fallbackContent.ts` — útil para testar o layout antes de configurar o CMS.

Rode o site:

```bash
npm run dev
```

Acesse `http://localhost:4321`.

---

## Deploy em produção

### Passo 1 — Publicar o Studio (para a psicóloga poder editar o conteúdo)

```bash
cd site-telepsicologia/studio
npm run deploy
```

Isso publica o Studio em uma URL própria (ex: `https://ana-beatriz-psicologia.sanity.studio`), que pode ser enviada diretamente para a cliente usar — sem precisar rodar nada localmente.

### Passo 2 — Deploy do site estático

#### Opção A: Vercel

1. Importe o repositório no [Vercel](https://vercel.com/new).
2. Em "Root Directory", selecione `site-telepsicologia/web`.
3. O Vercel detecta automaticamente o framework Astro (configuração em `vercel.json`).
4. Configure as variáveis de ambiente do projeto (`Settings > Environment Variables`):
   - `PUBLIC_SANITY_PROJECT_ID`
   - `PUBLIC_SANITY_DATASET`
   - `PUBLIC_FORM_ENDPOINT` (opcional — endpoint do Formspree para o formulário de contato, já que o Vercel não tem um equivalente ao Netlify Forms)
5. Deploy.
6. Para rebuild automático via webhook: crie um **Deploy Hook** em `Settings > Git > Deploy Hooks` e use a URL gerada no Passo 3.

#### Opção B: Netlify

1. Importe o repositório no [Netlify](https://app.netlify.com/start).
2. Configurações de build já estão em `site-telepsicologia/web/netlify.toml` (base, comando e diretório de publicação).
3. Configure as variáveis de ambiente (`Site settings > Environment variables`):
   - `PUBLIC_SANITY_PROJECT_ID`
   - `PUBLIC_SANITY_DATASET`
4. Deploy. O formulário de contato funciona automaticamente via **Netlify Forms** (sem configuração adicional) — não é preciso definir `PUBLIC_FORM_ENDPOINT` neste caso.
5. Para rebuild automático via webhook: crie um **Build Hook** em `Site settings > Build & deploy > Build hooks` e use a URL gerada no Passo 3.

### Passo 3 — Conectar o Sanity ao rebuild automático

No [sanity.io/manage](https://www.sanity.io/manage), abra o projeto → **API** → **Webhooks** → **Create webhook**:

- **URL**: a Deploy Hook (Vercel) ou Build Hook (Netlify) gerada no Passo 2.
- **Dataset**: `production`.
- **Trigger on**: Create, Update, Delete.
- **HTTP method**: `POST`.

A partir daí, toda vez que a psicóloga publicar uma alteração no Studio, o site é automaticamente reconstruído e atualizado em produção — sem qualquer intervenção técnica.

---

## Manutenção (o que a cliente final consegue editar sozinha)

Usando apenas o Studio publicado (link do Passo 1), sem tocar em código:

- Todos os textos das 4 páginas.
- Foto de perfil/profissional.
- Número de WhatsApp e mensagem pré-preenchida.
- Horários de atendimento.
- Áreas de atuação (adicionar, remover, reordenar).
- Depoimentos.
- Formatos de atendimento e textos de valor.

Qualquer alteração de código (novos componentes, mudança de paleta, nova página) continua exigindo um desenvolvedor.

## Scripts disponíveis

**`web/`**
- `npm run dev` — ambiente de desenvolvimento local
- `npm run build` — build de produção (gera `dist/`)
- `npm run preview` — pré-visualiza o build de produção localmente

**`studio/`**
- `npm run dev` — Studio local em `http://localhost:3333`
- `npm run deploy` — publica o Studio em uma URL hospedada pelo Sanity
