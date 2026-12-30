# Barry Agency — Landing Page Institucional e Comercial

Projeto independente construído de raiz em HTML5 semântico, CSS editorial (Vanilla CSS) e JavaScript leve, otimizado para velocidade, autoridade visual e conversão direta via WhatsApp.

## Estrutura do Projeto

- `index.html` — Estrutura semântica, SEO (meta tags, Open Graph, Twitter Card, JSON-LD) e todas as secções institucionais.
- `styles.css` — Design system minimalista em preto fosco (`#0A0A0C`), superfícies secundárias (`#121215`), tipografia *Cormorant Garamond* + *Inter*, cantos retos (`0px`) e molduras arquitetónicas finas.
- `script.js` — Fade-in discreto ao fazer scroll (`IntersectionObserver`), barra de progresso de leitura, estado ativo na navegação, menu mobile acessível e botão voltar ao topo.
- `favicon.svg` — Monograma geométrico **B** em SVG.
- `og-image.png` — Imagem de pré-visualização Open Graph (`1200×630`) para partilhas no WhatsApp e redes sociais.
- `vercel.json` — Configuração pronta para deploy estático na Vercel com cabeçalhos de segurança e cache.

## Desenvolvimento Local

Pode pré-visualizar localmente com qualquer servidor estático:

```bash
npx serve .
# ou
python3 -m http.server 3000
```

## Deploy na Vercel

Basta importar este repositório na Vercel ou executar:

```bash
npx vercel --prod
```

Sem passos de build obrigatórios — publicação imediata com desempenho máximo.
