# Apply Brasil

Este repositório contém o site institucional da Apply Brasil. O conteúdo e os estilos da página ficam em `index.html`, os scripts TypeScript em `src/` e os arquivos estáticos em `public/`.

## Desenvolvimento

- Use `npm ci` para instalar as dependências do `package-lock.json` e `npm run dev` para rodar o site localmente.
- Rode `npm run build` após alterações no site. Esse comando verifica os tipos com TypeScript e gera o build de produção com Vite. Use `npm run preview` para conferir o build localmente.
- Ao formatar arquivos alterados, use o Prettier do projeto. O plugin configurado em `.prettierrc` organiza as classes do Tailwind CSS.

## Estilos e componentes

- O bloco `<style>` de `index.html` carrega o Tailwind CSS 4 e o daisyUI 5 e define o tema `applybrasil`. Mantenha as alterações de tema nesse bloco.
- Use os componentes e modificadores do daisyUI e combine-os com utilitários do Tailwind para layout, espaçamento e responsividade. Siga os padrões dos componentes existentes na página.
- Prefira cores semânticas do tema, como `bg-base-100`, `text-base-content` e `btn-primary`. Combine cada fundo com a cor `*-content` correspondente quando o componente não fizer isso automaticamente.
- Preserve os rótulos acessíveis e o suporte a `prefers-reduced-motion` ao alterar componentes, navegação ou animações.
- Consulte a [documentação do daisyUI](https://daisyui.com/docs/) para classes e exemplos de componentes.
