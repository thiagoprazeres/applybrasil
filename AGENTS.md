# Apply Brasil

Este repositório contém o site institucional da Apply Brasil. O conteúdo e os estilos da página ficam em `index.html`, os scripts TypeScript em `src/` e os arquivos estáticos em `public/`.

## Desenvolvimento

- Use `npm ci` para instalar as dependências do `package-lock.json` e `npm run dev` para rodar o site localmente.
- Rode `npm run build` após alterações no site. Esse comando verifica os tipos com TypeScript e gera o build de produção com Vite. Use `npm run preview` para conferir o build localmente.
- Ao formatar arquivos alterados, use `npx prettier --write <arquivos>`. O plugin configurado em `.prettierrc` organiza as classes do Tailwind CSS.

## Deploy

- O site é hospedado na Netlify com deploy automático a partir da branch `main` (build: `npm run build`, publish: `dist`). Push em `main` publica em produção.
- Atualize `public/sitemap.xml` e as metatags quando a URL ou o conteúdo principal mudar.

## Estrutura do conteúdo

- As seções da página ficam em `<section>` com `id` dentro de `index.html`, na ordem: `hero`, `clientes`, `servicos`, `sobre`, `ia`, `depoimentos`, `contato`.
- O marquee de clientes usa uma `<ul class="clientes-track">` com a lista de logos **duplicada**: a segunda metade tem `aria-hidden="true"` e `alt=""` para o loop infinito. Ao adicionar ou remover um cliente, altere as duas metades.
- Metatags de SEO e Open Graph ficam no `<head>` de `index.html`. Use sempre o domínio `https://applybrasil.com.br/` nas URLs canônicas.

## Estilos e componentes

- O bloco `<style>` de `index.html` carrega o Tailwind CSS 4 e o daisyUI 5 e define o tema `applybrasil`. Mantenha as alterações de tema nesse bloco — a referência completa das cores está em `DESIGN.md`.
- Use os componentes e modificadores do daisyUI e combine-os com utilitários do Tailwind para layout, espaçamento e responsividade. Siga os padrões dos componentes existentes na página.
- Prefira cores semânticas do tema, como `bg-base-100`, `text-base-content` e `btn-primary`. Combine cada fundo com a cor `*-content` correspondente quando o componente não fizer isso automaticamente.
- O site é dark-only (`prefersdark: true`, `color-scheme: dark`). Não crie variantes de tema claro.
- Consulte a [documentação do daisyUI](https://daisyui.com/docs/) para classes e exemplos de componentes.

## Animações

As animações são implementadas em `src/gsap-animations.ts` e ativadas por atributos no HTML:

- `data-animate="fade"` — entrada com fade.
- `data-animate="fade-up"` — padrão; entra subindo 18px com fade.
- `data-animate="scale"` — entra com scale de 0.96 + fade.
- `data-animate-3d="card"` — card com tilt 3D seguindo o mouse.

Regras:

- `initAnimations` sai cedo quando o usuário tem `prefers-reduced-motion: reduce`. O marquee de clientes também respeita isso via CSS — mantenha o `@media (prefers-reduced-motion)` ao criar novas animações em CSS.
- Ao adicionar animação nova, prefira reutilizar os atributos existentes ou estender `gsap-animations.ts`, e garanta que `cleanupAnimations`/`reinitAnimations` continuem funcionando (usados no `visibilitychange` e em conteúdo dinâmico).
- Evite animar layout properties (width, height, top); prefira `transform` e `opacity`.

## Acessibilidade

- Preserve os rótulos acessíveis (`aria-label`, `alt` descritivo) e o suporte a `prefers-reduced-motion` ao alterar componentes, navegação ou animações.
- Elementos decorativos ou duplicados (como a segunda metade do marquee) devem usar `aria-hidden="true"` e `alt=""`.
