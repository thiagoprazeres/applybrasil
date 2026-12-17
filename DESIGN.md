# Design System — Apply Brasil

Referência visual do site. O tema é definido no bloco `<style>` de `index.html` usando **Tailwind CSS 4** e **daisyUI 5**, com um tema customizado chamado `applybrasil`. O site é **dark-only**.

## Tema `applybrasil`

### Cores

| Token daisyUI  | Cor                            | Uso                                    |
| -------------- | ------------------------------ | -------------------------------------- |
| `base-100`     | `#040609`                      | Fundo principal da página              |
| `base-200`     | `#0b0e12`                      | Fundo de seções/cards secundários      |
| `base-300`     | `#12161b`                      | Bordas e divisores (`border-base-300`) |
| `base-content` | `#f8f9fa`                      | Texto principal                        |
| `primary`      | `oklch(77.48% 0.204 60.62)`    | Âmbar/dourado — CTAs, destaques        |
| `secondary`    | `oklch(45.98% 0.248 305.03)`   | Roxo — acentos secundários             |
| `accent`       | `oklch(64.8% 0.223 136.073)`   | Verde — destaques pontuais             |
| `info`         | `oklch(54.615% 0.215 262.88)`  | Azul informativo                       |
| `success`      | `oklch(62.705% 0.169 149.213)` | Verde sucesso                          |
| `warning`      | `oklch(66.584% 0.157 58.318)`  | Amarelo alerta                         |
| `error`        | `oklch(65.72% 0.199 27.33)`    | Vermelho erro                          |
| `neutral`      | `oklch(24.371% 0.046 65.681)`  | Neutros quentes                        |

Cada cor tem uma variante `*-content` para texto sobre ela. Sempre que usar um fundo colorido (`bg-primary`, `badge-secondary`, etc.), combine com a `*-content` correspondente se o componente não fizer isso automaticamente.

### Regras de cor

- Prefira sempre as cores semânticas do tema (`bg-base-100`, `text-base-content`, `btn-primary`) em vez de valores arbitrários do Tailwind (`bg-[#040609]`).
- Para texto secundário sobre fundos do tema, use a opacidade: `text-base-content/80`.
- O header usa `bg-base-100/50` com `backdrop-blur` para o efeito glass.

### Raios e bordas

- `--radius-selector` / `--radius-field`: `0.5rem` (inputs, botões)
- `--radius-box`: `0.25rem` (cards, boxes)
- `--border`: `1px`, `--depth`: `1`, `--noise`: `0`

## Tipografia

- Fonte: padrão do sistema (nenhuma fonte web customizada carregada).
- Idioma da página: `pt-BR` (`<html lang="pt-BR">`).
- Hierarquia observada:
  - Títulos de seção: `text-3xl font-bold tracking-tight` (`<h2>`)
  - Hero: `text-4xl leading-tight font-bold tracking-tight sm:text-5xl`
  - Títulos de card: `card-title` do daisyUI
  - Texto de apoio: `text-base-content/80`
  - Destaques inline: `text-primary` ou `text-secondary` + `font-semibold`

## Componentes daisyUI em uso

- **Layout**: `navbar`, `hero`, `hero-content`, `footer`, `menu-horizontal`
- **Cards**: `card`, `card-body`, `card-title`, `card-actions` (com `data-animate-3d="card"` nos cards de depoimentos/IA)
- **Botões**: `btn`, `btn-primary`, `btn-ghost`, `btn-outline`, `btn-sm`
- **Badges**: `badge`, `badge-xs`, `badge-sm`, `badge-outline`, `badge-primary`, `badge-secondary`
- **Stats**: `stats`, `stats-vertical`, `stats-horizontal`, `stat`, `stat-title`, `stat-value`, `stat-desc`
- **Alertas**: `alert`

Para classes e variações, consulte a [documentação do daisyUI](https://daisyui.com/docs/).

## Marquee de clientes

Implementado em CSS puro (sem JS), no bloco `<style>` de `index.html`:

- `.clientes-marquee` — container com `overflow: hidden` e máscara de gradiente nas laterais.
- `.clientes-track` — `display: flex` com `width: max-content` e animação `clientes-scroll` de 28s linear infinita (translada `-50%`, por isso a lista é duplicada).
- `.cliente-logo-item` — `flex: 0 0 auto` com largura/altura via `clamp()`.
- `.cliente-logo` — logos normalizados em branco com `filter: brightness(0) saturate(100%) invert(1)` e `opacity: 0.9`, para ficarem consistentes independente da cor original.
- Respeita `prefers-reduced-motion` (animação desligada).

## Animações (GSAP + ScrollTrigger)

Definidas em `src/gsap-animations.ts`, ativadas por atributos no HTML:

| Atributo                 | Efeito                                                                        |
| ------------------------ | ----------------------------------------------------------------------------- |
| `data-animate="fade"`    | Fade-in                                                                       |
| `data-animate="fade-up"` | Fade + subida de 18px (padrão)                                                |
| `data-animate="scale"`   | Fade + scale de 0.96 → 1                                                      |
| `data-animate-3d="card"` | Tilt 3D do card seguindo o mouse (perspectiva 1000, rotação máx. ~±centro/10) |

Características:

- Todas as animações de scroll usam `once: true` (disparam uma vez) com `start: "top 85%"`, duração 0.6s e ease `power2.out`.
- Desativadas automaticamente com `prefers-reduced-motion: reduce`.
- Ciclo de vida gerenciado em `src/main.ts`: cleanup ao trocar de aba (`visibilitychange`) e re-init quando conteúdo dinâmico é adicionado.

## Imagens e assets

- Diretório `public/`:
  - `apllybrasil.svg` / `apllybrasil_.svg` — logos da marca (atenção à grafia "aplly").
  - `assets/` — imagens otimizadas (hero em `.webp` com preload).
  - `clientes/` — logos dos clientes do marquee.
  - `depoimentos/`, `servicos/`, `sobre-nos-applybrasil.webp` — imagens de seção.
  - `robots.txt`, `sitemap.xml`.
- Sempre inclua `width`/`height` nas `<img>` para evitar layout shift, `loading="lazy"` e `decoding="async"` em imagens abaixo da dobra.
- Mantenha a imagem de Open Graph em `https://applybrasil.com/assets/og-image.webp`.

## SEO

- Metatags de SEO, Open Graph e Twitter no `<head>` de `index.html`.
- Dados estruturados `Organization` em JSON-LD.
- Domínio canônico: `https://applybrasil.com.br/`.
