# Conteúdo provisório — checklist para substituição

Tudo o que está nesta lista foi deixado de propósito como provisório, porque não há informação oficial confirmada. **Nada aqui foi inventado como fato.** Na página, os textos provisórios aparecem com um sublinhado tracejado dourado (classe `tbd`). Para localizar todos no código, busque por `class="tbd"` e por `[` em `index.html`.

## 1. Dados do estabelecimento (prioridade alta)

| Item | Onde aparece em `index.html` |
|---|---|
| Endereço completo (rua, número, bairro, cidade, UF, CEP) | Hero (linha "Endereço"), seção *Visite-nos*, mapa, rodapé, JSON-LD |
| Telefone | *Visite-nos*, rodapé, JSON-LD (`telephone`) |
| WhatsApp | *Visite-nos*, rodapé, botão flutuante (`href="https://wa.me/5500000000000..."`) |
| Horário de funcionamento (seg–sex, sábado, domingo, feriados) | *Visite-nos* (tabela), rodapé |
| Redes sociais (Instagram, Facebook) | Rodapé e `"sameAs"` no JSON-LD |
| Link de rota do Google Maps | Botão "Abrir rota no Google Maps": hoje busca apenas "Padaria Versailles"; trocar pelo link do perfil no Google Business Profile ou pelo endereço completo |
| Mapa incorporado | `data-src` do bloco `data-map`: trocar pela URL de incorporação ("Compartilhar → Incorporar um mapa") do endereço oficial |

> Telefone e WhatsApp: ao confirmar, troque o `<span class="tbd">` por um link (`tel:` / `https://wa.me/`). Há comentários no HTML com o formato.

## 2. História da padaria

- Texto da seção *Nossa história*: os dois parágrafos entre colchetes (fundação e marcos da trajetória).
- Fichas "Fundação", "Fundadores" e "Bairro".
- Ao substituir, **remova o aviso "Texto provisório"** (`<div class="placeholder-note">`).
- O primeiro parágrafo é genérico e coerente com o briefing ("padaria tradicional e conhecida na região"); revise com o proprietário.

## 3. Produtos

- As seis categorias (Pães, Bolos e tortas, Doces, Salgados, Cafés, Especiais) são **ilustrativas**. Confirmar com o proprietário quais categorias fazem sentido e ajustar as descrições.
- Remover a frase "Categorias ilustrativas: o catálogo oficial será apresentado em breve" quando houver confirmação.

## 4. Fotografias

- **Todas as fotos são ilustrativas** (Unsplash), carregadas do CDN do Unsplash e creditadas no rodapé ("Imagens ilustrativas — créditos").
- Substituir por fotos oficiais da padaria (fachada, ambiente, vitrines, produtos, equipe), com autorização de uso.
- Ao trocar todas as fotos, remover o bloco de créditos do rodapé e a frase da galeria "Imagens ilustrativas...".
- Imagem de compartilhamento (`og:image`): hoje é uma foto ilustrativa; ideal ter uma foto oficial em 1200×630.

## 5. Marca

- O logotipo é **tipográfico e provisório** ("PADARIA / Versailles" em Cormorant Garamond). Se houver logotipo oficial, substituir nos blocos `.brand` (cabeçalho e rodapé) e no `assets/img/favicon.svg`.

## 6. SEO e publicação

- Trocar `[seudominio]` em: `<link rel="canonical">`, `og:url`, JSON-LD (`url`), `robots.txt` e `sitemap.xml`.
- Trocar `[Cidade]` e `[Bairro]` no `<title>` e na `meta description` (essencial para buscas locais, como "padaria em [bairro]").
- No JSON-LD, incluir `openingHoursSpecification` quando os horários forem confirmados.
- Cadastrar ou reivindicar o perfil no **Google Business Profile** com o mesmo nome, endereço e telefone do site (consistência NAP) e adicionar o link do perfil em `"sameAs"`.
