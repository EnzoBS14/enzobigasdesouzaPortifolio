// =========================================================
// Atividade Prática - Fundamentos da Programação Web
// =========================================================

const menuToggle = document.getElementById('menuToggle');
const menuPrincipal = document.getElementById('menuPrincipal');

menuToggle.addEventListener('click', () => {
  const aberto = menuPrincipal.classList.toggle('aberto');
  menuToggle.setAttribute('aria-expanded', aberto);
});


document.querySelectorAll('.menu-principal a').forEach((link) => {
  link.addEventListener('click', () => {
    menuPrincipal.classList.remove('aberto');
    menuToggle.setAttribute('aria-expanded', 'false');
  });
});


const htmlEl = document.documentElement;
const themeToggle = document.getElementById('themeToggle');
const themeLabel = themeToggle.querySelector('.theme-label');
const themeIcon = themeToggle.querySelector('.theme-icon');


const temaSalvo = localStorage.getItem('tema');
if (temaSalvo) {
  htmlEl.setAttribute('data-theme', temaSalvo);
  atualizarBotaoTema(temaSalvo);
}

themeToggle.addEventListener('click', () => {
  const temaAtual = htmlEl.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
  const novoTema = temaAtual === 'dark' ? 'light' : 'dark';

  htmlEl.setAttribute('data-theme', novoTema);
  localStorage.setItem('tema', novoTema); 
  atualizarBotaoTema(novoTema);
});

function atualizarBotaoTema(tema) {
  const ehEscuro = tema === 'dark';
  themeToggle.setAttribute('aria-pressed', ehEscuro);
  themeLabel.textContent = ehEscuro ? 'Modo claro' : 'Modo escuro';
  themeIcon.textContent = ehEscuro ? '☀' : '☾';
}


const form = document.getElementById('formContato');
const campoNome = document.getElementById('nome');
const campoEmail = document.getElementById('email');
const campoMensagem = document.getElementById('mensagem');


const REGEX_EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

form.addEventListener('submit', (evento) => {
  evento.preventDefault(); 

  let formularioValido = true;

  formularioValido = validarCampo(
    campoNome,
    campoNome.value.trim().length > 0,
    'Por favor, informe seu nome.'
  ) && formularioValido;

  formularioValido = validarCampo(
    campoEmail,
    REGEX_EMAIL.test(campoEmail.value.trim()),
    'Informe um e-mail válido, ex: usuario@dominio.com.'
  ) && formularioValido;

  formularioValido = validarCampo(
    campoMensagem,
    campoMensagem.value.trim().length > 0,
    'Escreva uma mensagem antes de enviar.'
  ) && formularioValido;

  if (formularioValido) {
    
    form.reset();
    abrirModal();
  }
});


function validarCampo(campoInput, condicaoValida, mensagemErro) {
  const wrapper = campoInput.closest('.campo');
  const spanErro = wrapper.querySelector('.erro');

  if (condicaoValida) {
    wrapper.classList.remove('invalido');
    spanErro.textContent = '';
    return true;
  }

  wrapper.classList.add('invalido');
  spanErro.textContent = mensagemErro;
  return false;
}

// ---------- 4) Modal de confirmação ----------
const modalOverlay = document.getElementById('modalOverlay');
const modalFechar = document.getElementById('modalFechar');

function abrirModal() {
  modalOverlay.classList.add('ativo');
}
function fecharModal() {
  modalOverlay.classList.remove('ativo');
}

modalFechar.addEventListener('click', fecharModal);
modalOverlay.addEventListener('click', (evento) => {
  
  if (evento.target === modalOverlay) fecharModal();
});

// ---------- 5) Ano atual no rodapé ----------
document.getElementById('anoAtual').textContent = new Date().getFullYear();
