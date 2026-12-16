# Site Cecília Fonseca Advogados

HTML, CSS e JavaScript puros, escritos à mão. Sem framework, sem instalação e sem etapa de build: editou, salvou, recarregou.

- Ver no computador: `node servidor.js` e abrir http://localhost:4330
- Páginas: `index.html`, `areas-de-atuacao/`, `sobre/`, `contato/` e `politica-de-privacidade/`. O agronegócio (com o crédito rural dentro) abre Áreas de atuação, em perguntas que abrem ao toque (`<details>`).
- Cada pergunta tem um `id`: o link `areas-de-atuacao/#quebra-de-safra` já chega com ela aberta, e o assunto vai na mensagem do WhatsApp.
- Estilo em `css/site.css`, comportamento em `js/site.js`, fotos em `img/`, fontes em `fonts/`.
- Topo e rodapé se repetem em cada página: ao mudar telefone, menu ou endereço, trocar nos 6 arquivos (contando a `404.html`).
- O vermelho `#a01228` é só para botões e links.
- `assets/fotos` guarda os originais. Os recortes em `img/` só cortam, sem retoque.
- Textos jurídicos: sem prazo, número de lei ou promessa, de propósito, para não ficarem errados quando a regra mudar.
- Falta a foto da lavoura na página inicial: trocar o bloco `foto-pendente` por uma `<img>`.
- Artigos: sem página até existir o primeiro texto. Pautas sugeridas: quebra de safra, prorrogação de dívida, CPR e cédula, Proagro negado, sucessão no campo, leitura de contrato.
- Publicação: GitHub Pages, branch `main`, pasta raiz. Ao usar domínio próprio, trocar o endereço em `canonical`, `og:`, `sitemap.xml` e `404.html`.
- Regras da OAB (Provimento 205/2021): sem promessa de resultado, preço, depoimento, número de casos nem "especialista" sem título.
