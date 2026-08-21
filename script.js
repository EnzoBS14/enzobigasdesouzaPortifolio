// =========================================================
// Atividade Prática - Fundamentos da Programação Web
// script.js - JavaScript puro (sem frameworks/bibliotecas)
// =========================================================

// ---------- 1) Menu responsivo (mostra/esconde em telas pequenas) ----------
const menuToggle = document.getElementById('menuToggle');
const menuPrincipal = document.getElementById('menuPrincipal');

menuToggle.addEventListener('click', () => {
  const aberto = menuPrincipal.classList.toggle('aberto');
  menuToggle.setAttribute('aria-expanded', aberto);
});

// Fecha o menu mobile automaticamente ao clicar em um link (melhora a navegação)
document.querySelectorAll('.menu-principal a').forEach((link) => {
  link.addEventListener('click', () => {
    menuPrincipal.classList.remove('aberto');
    menuToggle.setAttribute('aria-expanded', 'false');
  });
});

// ---------- 2) Alternância de tema claro/escuro ----------
const htmlEl = document.documentElement;
const themeToggle = document.getElementById('themeToggle');
const themeLabel = themeToggle.querySelector('.theme-label');
const themeIcon = themeToggle.querySelector('.theme-icon');

// Recupera preferência salva pelo usuário (se houver) e aplica ao carregar a página
const temaSalvo = localStorage.getItem('tema');
if (temaSalvo) {
  htmlEl.setAttribute('data-theme', temaSalvo);
  atualizarBotaoTema(temaSalvo);
}

themeToggle.addEventListener('click', () => {
  const temaAtual = htmlEl.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
  const novoTema = temaAtual === 'dark' ? 'light' : 'dark';

  htmlEl.setAttribute('data-theme', novoTema);
  localStorage.setItem('tema', novoTema); // persiste a escolha do usuário
  atualizarBotaoTema(novoTema);
});

function atualizarBotaoTema(tema) {
  const ehEscuro = tema === 'dark';
  themeToggle.setAttribute('aria-pressed', ehEscuro);
  themeLabel.textContent = ehEscuro ? 'Modo claro' : 'Modo escuro';
  themeIcon.textContent = ehEscuro ? '☀' : '☾';
}

// ---------- 3) Validação e simulação de envio do formulário de contato ----------
const form = document.getElementById('formContato');
const campoNome = document.getElementById('nome');
const campoEmail = document.getElementById('email');
const campoMensagem = document.getElementById('mensagem');

// Expressão regular simples para validar o formato "usuario@dominio.com"
const REGEX_EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

form.addEventListener('submit', (evento) => {
  evento.preventDefault(); // impede o envio real, já que é uma simulação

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
    // Simulação de envio: limpa o formulário e exibe a mensagem de confirmação
    form.reset();
    abrirModal();
  }
});

// Valida um campo específico, exibindo/limpando a mensagem de erro correspondente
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
  // Fecha o modal ao clicar fora da caixa de conteúdo
  if (evento.target === modalOverlay) fecharModal();
});

// ---------- 5) Ano atual no rodapé ----------
document.getElementById('anoAtual').textContent = new Date().getFullYear();
