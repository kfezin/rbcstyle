# Rbc_tranças | Trancista — landing page catálogo

Landing page em português brasileiro para apresentar o trabalho da Rebeca e facilitar a exploração dos estilos e fotos do portfólio. Versão de apresentação, bloqueada contra indexação.

## Como rodar

- Desenvolvimento (`http://localhost:3000/`): `npm install && npm run dev`
- Build de produção (`dist/`): `npm run build`
- Pré-visualização do build (`http://localhost:4173/`): `npm run preview`

`npm run dev` e `npm run build` já rodam `npm run render` antes, então o `index.html` nunca fica desatualizado em relação a `templates/index.html` e `src/data/`.

### Não use o Live Server na raiz do projeto

As imagens ficam em `public/images/`. O Vite serve a pasta `public/` na raiz do site (`/images/...`), mas o Live Server do VS Code serve a raiz do projeto, onde não existe `/images/`. Resultado: imagens quebradas só no Live Server. Use `npm run dev`. Se quiser o Live Server, rode `npm run build` e abra `dist/index.html` com ele.

### Publicação (GitHub Pages)

O deploy é feito pelo workflow `.github/workflows/deploy.yml`: a cada push na `main` ele roda o build e publica a pasta `dist/`. No repositório, em Settings > Pages, a opção Source precisa estar em "GitHub Actions". O `vite.config.js` usa `base: "./"`, então o site funciona em `/rbcstyle/` e na raiz de um domínio próprio.

## Estrutura

```text
index.html              HTML gerado a partir de templates/index.html + src/data/
CLAUDE.md               regras do projeto, estrutura e padrão de nomes
public/                 arquivos estáticos (favicon.svg, robots.txt, llms.txt, .nojekyll, images/)
src/
  main.js               ponto de entrada e limpeza de listeners
  data/                 site.js, services.js, gallery.js (conteúdo e [PREENCHER])
  modules/              navigation.js, gallery.js, faq.js, motion.js
  styles/               tokens.css, base.css, components.css, sections.css, responsive.css
  vendor/               bundles locais de GSAP, ScrollTrigger e Lenis
templates/index.html    template base usado por scripts/render-page.mjs
scripts/render-page.mjs gera o index.html estático com catálogo, FAQ e JSON-LD
```

## Editar conteúdo

Edite os dados em `src/data/` ou o HTML base em `templates/index.html` e rode `npm run render` para atualizar o `index.html`. Para adicionar uma imagem, coloque o arquivo em `public/images/` e use `./images/nome.webp` (sempre com `./`, nunca começando com `/`).

## Dados de apresentação a confirmar antes de publicar

O número formatado do briefing (`+55 75 9871-2028`) e o destino `wa.me/5575987128028` divergem; a página mantém o destino `wa.me` existente sem exibir o número na tela. Também faltam valores, adicionais, duração, preparação, regulamento, formas de pagamento, endereço, eventual agenda na Bahia, identificação civil/CNPJ, base legal/retenção e domínio definitivo.

Antes do lançamento, validar autorizações das pessoas fotografadas, trocar fotos provisórias pelos originais em alta resolução, atualizar `src/data/site.js` (domínio, `canonicalUrl`, `socialImage` e `robots: "index, follow"`) e liberar `public/robots.txt`.
