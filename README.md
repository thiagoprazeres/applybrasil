# Apply Brasil

Site institucional da Apply Brasil, consultoria de tecnologia e projetos digitais. A página apresenta serviços de computação em nuvem, cibersegurança, tráfego pago e automação com IA. [Acesse o site](https://applybrasil.com.br/).

O projeto usa HTML e TypeScript, com Vite para o build, Tailwind CSS e daisyUI para os estilos e GSAP para as animações.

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

O build verifica os tipos com TypeScript e gera o site estático em `dist/`. O comando `preview` serve esse resultado localmente. Para publicar o site, use `dist/` como diretório de saída na hospedagem estática.

## Estrutura do projeto

- [`index.html`](index.html) contém o conteúdo da página, as metatags e o tema visual.
- [`src/main.ts`](src/main.ts) inicializa as animações de [`src/gsap-animations.ts`](src/gsap-animations.ts).
- [`public/`](public/) reúne imagens, logotipos, `robots.txt` e `sitemap.xml`.
- [`vite.config.ts`](vite.config.ts) configura o Tailwind CSS e os alvos de compatibilidade com navegadores.
- [`AGENTS.md`](AGENTS.md) reúne os comandos e as convenções para trabalhar no repositório.
