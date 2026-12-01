# Catxioca Tech — Soluções Informáticas ao teu alcance

Website estático da marca **CATXIOCA TECH**: serviços informáticos, assistência técnica e catálogo de equipamentos e acessórios, com pedidos por WhatsApp. HTML5, CSS3 e JavaScript puro: sem build, sem dependências, sem backend.

## Estrutura (raiz do projecto = raiz do ZIP)
```
index.html                 página única (início, sobre nós, serviços, loja, orçamento, FAQ, contactos)
assets/css/styles.css      estilos
assets/js/config.js        TODOS os conteúdos editáveis (contactos, serviços, produtos, promoções, FAQ, horário, localização)
assets/js/app.js           lógica (catálogo, filtros, pesquisa, WhatsApp, formulários, menu)
assets/img/logo.svg        logótipo com slogan
assets/img/favicon.svg     favicon
assets/img/og-image.png    imagem de partilha 1200×630 (Open Graph / Twitter)
robots.txt                 permite indexação e indica o sitemap (domínio pendente)
sitemap.xml                sitemap (domínio pendente)
_headers                   cabeçalhos de segurança e cache da Cloudflare Pages
```

## Executar localmente
```
python3 -m http.server 8080      # abra http://localhost:8080
```
Abrir `index.html` directamente com duplo clique também funciona para ver o site.

## Publicar na Cloudflare Pages

### Passo 0 — Definir o domínio (obrigatório antes de publicar)
Estes ficheiros usam o domínio provisório `SEU-DOMINIO.pages.dev`, marcado com «DOMÍNIO PENDENTE»:
| Ficheiro | O que contém |
|---|---|
| `index.html` | `canonical`, `og:url`, `og:image`, `twitter:image`, e `url`/`logo` nos dados estruturados |
| `sitemap.xml` | `<loc>` da página inicial |
| `robots.txt` | linha `Sitemap:` |

Em qualquer editor de texto, use **Localizar e substituir em todos os ficheiros** de `SEU-DOMINIO.pages.dev` para o endereço final, **sem** `https://` nem `/` (ex.: `catxioca-tech.pages.dev` ou `www.catxiocatech.ao`). Se ainda não souber o endereço, crie primeiro o projecto na Cloudflare (passo 1 e 2), copie o endereço `<nome>.pages.dev` que lhe for atribuído, faça a substituição e volte a carregar (passo 3). Até esta substituição, o canonical e as pré-visualizações de partilha apontam para um endereço que não existe.

### Upload directo (sem Git)
1. Descompacte o ZIP. Em Cloudflare: *Workers & Pages → Create → Pages → Upload assets*.
2. Dê um nome ao projecto.
3. Carregue a **pasta descompactada** (o `index.html` tem de ficar na raiz do que carrega) e clique em *Deploy*. O endereço será `https://<nome-do-projecto>.pages.dev`.

### Com Git
Envie a pasta para um repositório; em *Connect to Git* use *Framework preset: None*, *Build command:* vazio, *Build output directory:* `/`.

### Depois de publicar
- Abra o endereço no telemóvel e teste os dois números de WhatsApp e os dois formulários.
- Verifique `https://DOMINIO/robots.txt` e `https://DOMINIO/sitemap.xml`.
- Submeta o sitemap no Google Search Console.

O ficheiro `_headers` é aplicado automaticamente. Se acrescentar scripts, fontes ou imagens de outros domínios, ajuste a `Content-Security-Policy` desse ficheiro.

## Editar conteúdos (`assets/js/config.js`)
- **Produtos:** `price` (número em Kz ou `null` = «Preço sob consulta»), `available` (`true`/`false`/`null`), `image` (ex. `"assets/img/portatil.jpg"`). Todos os produtos actuais são **exemplos**: quando um produto for real, acrescente `demo: false`. O aviso «Catálogo demonstrativo» desaparece quando já não houver produtos de exemplo.
- **Promoções:** a lista `promos` está vazia e a secção escondida. Acrescente `{ title, text }` para a mostrar.
- **Horário e localização:** substitua os textos «Por confirmar».
- **Email:** `email` em `config.js` e `datatechpro.ao@gmail.com` nos dados estruturados e no `<noscript>` de `index.html` (mantém-se até haver um novo).

## Formulários
Não há backend. Os formulários validam os dados e abrem o **WhatsApp** (número à escolha) ou o **cliente de email** com a mensagem preparada; o site não guarda nem confirma envios, e diz isso ao utilizador. Têm campo anti-bot (honeypot) e intervalo mínimo de 15 s entre envios (limitação apenas do lado do cliente).

## SEO
Título, descrição, Open Graph (`pt_AO`), Twitter Card, dados estruturados (Organization), favicon, `robots.txt` e `sitemap.xml` estão configurados. A única dependência é o domínio (Passo 0). Acrescente novas páginas ao `sitemap.xml` se as criar.

## Conteúdos que precisam de confirmação
- Missão, visão e valores (textos provisórios, marcados no site).
- Lista final de serviços.
- Produtos reais, fotografias, preços e disponibilidade.
- Horário, localização/endereço, NIF e dados legais.
- Promoções reais.
- Novo email, quando existir.

## Fase futura (não implementada)
Backend para pedidos, gestão de produtos e stock, painel administrativo e pagamentos digitais. Os dados estão isolados em `config.js` para facilitar essa migração.
