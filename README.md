# Padaria Versailles — Landing page institucional

Página única (one-page) da Padaria Versailles: história, produtos, diferenciais, galeria, localização e contato.

## Estrutura

```
index.html                  → página (conteúdo, SEO, dados estruturados)
assets/
  css/
    tokens.css              → identidade visual: cores, fontes, espaçamentos
    base.css                → reset, tipografia global, acessibilidade, animações
    components.css          → componentes reutilizáveis (botões, cartões, galeria…)
    sections.css            → layout de cada seção, na ordem da página
  js/main.js                → interações (menu, cabeçalho, animações, galeria, mapa)
  fonts/                    → fontes locais (Cormorant Garamond e Manrope, licença OFL)
  img/favicon.svg           → ícone provisório
docs/CONTEUDO-PROVISORIO.md → tudo que precisa ser substituído por informação oficial
robots.txt, sitemap.xml     → SEO (trocar o domínio antes de publicar)
```

Site estático, sem build e sem dependências: basta publicar a pasta em qualquer hospedagem (Netlify, Vercel, GitHub Pages, hospedagem comum).

## Visualizar localmente

```bash
python -m http.server 8000
# abrir http://localhost:8000
```

## Como editar

- **Textos, endereço, telefone e horários**: direto no `index.html`. Os trechos provisórios estão marcados com `class="tbd"`; veja o checklist em `docs/CONTEUDO-PROVISORIO.md`.
- **Cores e fontes**: em `assets/css/tokens.css`.
- **Fotos**: as atuais são ilustrativas (Unsplash), carregadas do CDN do Unsplash com tamanhos responsivos (`srcset`). Para usar fotos próprias, salve-as em `assets/img/` (WebP, até ~300 KB cada) e troque `src`/`srcset` das tags `<img>`.

## Decisões técnicas

- **Desempenho**: fontes locais com `preload`, imagem principal com prioridade alta, demais imagens com `loading="lazy"`, mapa do Google carregado só quando o visitante clica (também evita cookies de terceiros sem ação do usuário).
- **Acessibilidade**: HTML semântico, link "pular para o conteúdo", foco visível, menu e galeria operáveis por teclado (Esc, setas), respeito a `prefers-reduced-motion`, textos alternativos em todas as imagens.
- **SEO local**: title/description com cidade e bairro, Open Graph, dados estruturados `Bakery` (Schema.org), hierarquia H1–H3.
- **Sem JavaScript** o site continua completo e navegável; o JS apenas adiciona interações.
