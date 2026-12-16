// Site Cecília Fonseca Advogados: JavaScript puro, sem bibliotecas.

// 1. Menu do celular
const botaoMenu = document.querySelector('.abre-menu');

function mostrarMenu(aberto) {
  botaoMenu.setAttribute('aria-expanded', String(aberto));
  botaoMenu.textContent = aberto ? 'Fechar' : 'Menu';
}

botaoMenu.addEventListener('click', () => {
  mostrarMenu(botaoMenu.getAttribute('aria-expanded') !== 'true');
});

document.addEventListener('keydown', (evento) => {
  if (evento.key === 'Escape' && botaoMenu.getAttribute('aria-expanded') === 'true') {
    mostrarMenu(false);
    botaoMenu.focus();
  }
});

// 2. Formulário de contato: monta a mensagem e abre o WhatsApp. Nada fica guardado no site.
const formulario = document.querySelector('#form-contato');

if (formulario) {
  formulario.addEventListener('submit', (evento) => {
    evento.preventDefault();
    const valor = (id) => document.getElementById(id).value.trim();
    const mensagem = [
      'Olá. Gostaria de falar com o escritório.',
      '',
      `Nome: ${valor('nome')}`,
      `Assunto: ${valor('assunto')}`,
      `Resumo: ${valor('resumo')}`,
    ].join('\n');
    window.open(`${formulario.action}?text=${encodeURIComponent(mensagem)}`, '_blank', 'noopener');
  });
}

// 3. Mapa: só carrega o Google quando a pessoa pede
const botaoMapa = document.querySelector('#ver-mapa');

if (botaoMapa) {
  botaoMapa.addEventListener('click', () => {
    const mapa = document.querySelector('#mapa');
    const quadro = document.createElement('iframe');
    quadro.src = mapa.dataset.src;
    quadro.title = 'Mapa com o endereço do escritório';
    mapa.replaceChildren(quadro);
    botaoMapa.remove();
  });
}

// 4. Perguntas: abre a que veio no link e leva o assunto para a mensagem do WhatsApp
const perguntas = document.querySelectorAll('main details[id]');
const botoesZap = document.querySelectorAll('.zap-fixo, .botao-topo, .zap-conteudo');
const botaoFixo = document.querySelector('.zap-fixo');
const textoFixo = botaoFixo.textContent;

function assuntoNoZap(pergunta) {
  const assunto = pergunta ? pergunta.querySelector('summary strong').textContent : '';
  const mensagem = assunto
    ? `Olá. Gostaria de falar com o escritório sobre este assunto: ${assunto}`
    : 'Olá. Gostaria de falar com o escritório.';
  botoesZap.forEach((botao) => {
    botao.href = `https://wa.me/5562983002101?text=${encodeURIComponent(mensagem)}`;
  });
  botaoFixo.textContent = assunto ? 'Falar sobre isso no WhatsApp' : textoFixo;
}

perguntas.forEach((pergunta) => {
  pergunta.addEventListener('toggle', () => {
    const abertas = document.querySelectorAll('main details[id][open]');
    assuntoNoZap(pergunta.open ? pergunta : abertas[abertas.length - 1]);
  });
});

function abrirPerguntaDoLink() {
  const alvo = document.getElementById(location.hash.slice(1));
  if (alvo && alvo.tagName === 'DETAILS') {
    alvo.open = true;
    // Direto, sem animação: a rolagem suave podia parar no meio ao abrir a página
    alvo.scrollIntoView({ behavior: 'instant' });
  }
}

window.addEventListener('hashchange', abrirPerguntaDoLink);
abrirPerguntaDoLink();
window.addEventListener('load', abrirPerguntaDoLink);
