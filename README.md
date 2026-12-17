# Apply Brasil

Site institucional da Apply Brasil, consultoria de tecnologia e projetos digitais. A página apresenta serviços de computação em nuvem, cibersegurança, tráfego pago e automação com IA. [Acesse o site](https://applybrasil.com.br/).

O projeto usa HTML e TypeScript, com Vite para o build, Tailwind CSS 4 e daisyUI 5 para os estilos e GSAP para as animações. É um site estático de página única — todo o conteúdo fica em `index.html`.

## Seções da página

- **Hero** — chamada principal com foto e CTA.
- **Clientes** (`#clientes`) — marquee infinito com os logos das empresas clientes.
- **Serviços** (`#servicos`) — grid de serviços oferecidos.
- **Sobre** (`#sobre`) — apresentação da empresa.
- **IA** (`#ia`) — seção sobre automação e inteligência artificial.
- **Depoimentos** (`#depoimentos`) — cards com depoimentos de clientes.
- **Contato** (`#contato`) — formulário e informações de contato.

## Desenvolvimento local

Você precisa do Git e do Node.js 20.19+ na série 20 ou 22.12+ nas séries mais recentes, com npm.

```sh
git clone https://github.com/thiagoprazeres/applybrasil.git
cd applybrasil
npm ci
npm run dev
```

Abra o endereço exibido no terminal.

## Build de produção

```sh
npm run build
npm run preview
```

O build verifica os tipos com TypeScript e gera o site estático em `dist/`. O comando `preview` serve esse resultado localmente.

## Deploy

O site é hospedado na **Netlify** e faz deploy automático a cada push na branch `main`:

- **Build command:** `npm run build`
- **Publish directory:** `dist`

Para publicar uma alteração, basta commitar e enviar para `main`:

```sh
git push origin main
```

## Estrutura do projeto

- [`index.html`](index.html) contém todo o conteúdo da página, as metatags de SEO/Open Graph, o tema visual (bloco `<style>` com Tailwind e daisyUI) e o CSS do marquee de clientes.
- [`src/main.ts`](src/main.ts) inicializa e gerencia o ciclo de vida das animações GSAP.
- [`src/gsap-animations.ts`](src/gsap-animations.ts) implementa as animações disparadas por `data-animate` e `data-animate-3d`.
- [`public/`](public/) reúne imagens, logotipos de clientes, `robots.txt` e `sitemap.xml`.
- [`vite.config.ts`](vite.config.ts) configura o Tailwind CSS e os alvos de compatibilidade com navegadores.

## Documentação

- [`AGENTS.md`](AGENTS.md) reúne os comandos e as convenções para trabalhar no repositório.
- [`DESIGN.md`](DESIGN.md) documenta o design system: cores do tema, tipografia, componentes e animações.
