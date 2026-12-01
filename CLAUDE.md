# CLAUDE.md — Rbc_tranças | Trancista

## Stack e regras do projeto

- **Stack:** Vite + JavaScript moderno (ES6+, ES Modules), HTML e CSS puros, GSAP (`ScrollTrigger`) e Lenis.
- **Sem TypeScript:** usar apenas `.js` (ou `.mjs` em scripts Node). Não criar arquivos `.ts` ou `.tsx`.
- **Sem dependências novas sem aprovação:** GSAP (`3.15.1`), `ScrollTrigger` e Lenis (`1.3.29`) ficam em `src/vendor/` e são importados por `src/modules/motion.js`.
- **Caminhos relativos:** `vite.config.js` usa `base: "./"` e `publicDir: "public"`. Nunca usar caminhos absolutos iniciando com `/` para assets, imagens, fontes, CSS ou JS.
- **Idioma e comentários:** identificadores (funções, variáveis, constantes) em **inglês**, curtos e específicos; comentários e documentação em **português**, apenas explicando o *porquê* de decisões não óbvias.
- **Conteúdo real:** nunca inventar preços, prazos, regulamentos, formas de pagamento, endereço, CNPJ, depoimentos ou promessas. Campos pendentes ficam centralizados em `src/data/` com `[PREENCHER]`.

## Estrutura de pastas

```text
rbcstyle-main/
├── index.html                  # HTML gerado pelo script de renderização e entrada do Vite
├── package.json                # Scripts render, dev, build e preview
├── vite.config.js              # base: "./" e publicDir: "public"
├── CLAUDE.md                   # Regras, arquitetura e convenções do projeto
├── DESIGN.md                   # Design system (paleta, tipografia, movimento, componentes)
├── public/                     # Arquivos estáticos copiados sem hash para dist/
│   ├── .nojekyll
│   ├── favicon.svg
│   ├── llms.txt
│   ├── robots.txt              # Bloqueia indexação até o lançamento (Disallow: /)
│   └── images/                 # Fotos WebP usadas na página e no portfólio
├── scripts/
│   └── render-page.mjs         # Gera index.html a partir de templates/index.html + src/data/
├── src/
│   ├── main.js                 # Ponto de entrada: inicializa módulos e limpa listeners no pagehide
│   ├── data/
│   │   ├── site.js             # Marca, contatos, WhatsApp, SEO, privacidade e imagens fixas
│   │   ├── services.js         # Grupos de estilos, tabela de valores, adicionais, regras e FAQ
│   │   └── gallery.js          # Itens, categorias e descrições do portfólio
│   ├── modules/
│   │   ├── navigation.js       # Menu móvel (820px), retorno de foco e marcador da seção ativa
│   │   ├── gallery.js          # Filtros, trilho horizontal e diálogo ampliado (lightbox)
│   │   ├── faq.js              # Acordeão exclusivo para itens <details> da FAQ
│   │   └── motion.js           # Entrada da capa, parallax leve e Lenis (respeitando reduced-motion)
│   ├── styles/
│   │   ├── main.css            # Entrada CSS (importa as camadas na ordem da cascata)
│   │   ├── tokens.css          # Variáveis CSS de cores, fontes, espaçamentos, raios e durações
│   │   ├── base.css            # Reset mínimo, foco visível, skip-link, tipografia e utilitários
│   │   ├── components.css      # Cabeçalho, botões, links, molduras, botão flutuante e lightbox
│   │   ├── sections.css        # Estilos específicos de cada seção e rodapé
│   │   └── responsive.css      # Media queries (1050px, 820px, 600px, 340px, reduced-motion)
│   └── vendor/                 # Bundles locais de GSAP, ScrollTrigger e Lenis
└── templates/
    └── index.html              # Template HTML base consumido por npm run render
```

## Padrão de nomes e estilo de código

- **Classes CSS:** nomeadas pelo papel semântico do componente (`.site-header`, `.work-card__caption`, `.booking-card`), usando variação em `--` (`.button--light`, `.about__portrait--secondary`) e estado em `.is-active` ou atributos `data-*` / `aria-*`.
- **Ordem das propriedades CSS:** posicionamento (`position`, `z-index`, `top/right/bottom/left`) → display e caixa (`display`, dimensões, `grid`/`flex`, `overflow`, `margin`, `padding`) → borda e fundo (`border`, `background`, `box-shadow`, `opacity`) → tipografia (`color`, `font-*`, `letter-spacing`, `line-height`, `text-*`) → transformação, transição e comportamento (`transform`, `transition`, `cursor`).
- **JS:** módulos pequenos com responsabilidade única, funções curtas com retorno antecipado, constantes nomeadas em `UPPER_SNAKE_CASE` e função de limpeza (`destroy`) registrada em `pagehide`.

## Fluxo de edição e verificação

1. Ao alterar textos, serviços, preços, fotos ou metadados, edite `src/data/` (ou `templates/index.html`) e rode `npm run render`.
2. Para desenvolvimento local: `npm run dev` (`http://localhost:3000/`).
3. Para produção: `npm run build` gera `dist/` pronto para publicação estática (inclusive em subpasta). Use `npm run preview` para testar o `dist/`.
