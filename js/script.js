// Abre e fecha o menu no celular
function alternarMenu() {
  var lista = document.getElementById("menu-lista");
  lista.classList.toggle("aberto");
}

// Mostra uma saudação de acordo com o horário (só existe na home)
function mostrarSaudacao() {
  var saudacao = document.getElementById("saudacao");
  if (saudacao == null) {
    return;
  }
  var hora = new Date().getHours();
  var texto = "Boa noite!";
  if (hora < 12) {
    texto = "Bom dia!";
  } else if (hora < 18) {
    texto = "Boa tarde!";
  }
  saudacao.textContent = texto + " Seja bem-vindo(a) ao meu portfólio.";
}

// Preenche o ano atual no rodapé
function mostrarAno() {
  document.getElementById("ano").textContent = new Date().getFullYear();
}

// Valida o formulário de contato (só existe na página de contato)
function validarFormulario(evento) {
  evento.preventDefault();
  var nome = document.getElementById("nome").value.trim();
  var email = document.getElementById("email").value.trim();
  var texto = document.getElementById("texto").value.trim();
  var caixa = document.getElementById("resultado");

  if (nome == "" || email == "" || texto == "") {
    caixa.className = "mensagem erro";
    caixa.textContent = "Preencha todos os campos antes de enviar.";
  } else if (email.indexOf("@") == -1) {
    caixa.className = "mensagem erro";
    caixa.textContent = "Digite um e-mail válido, com @.";
  } else {
    caixa.className = "mensagem sucesso";
    caixa.textContent = "Obrigado, " + nome + "! Sua mensagem foi registrada.";
    document.getElementById("form-contato").reset();
  }
}

// Ligações entre os elementos e as funções
document.getElementById("menu-botao").addEventListener("click", alternarMenu);
var formulario = document.getElementById("form-contato");
if (formulario != null) {
  formulario.addEventListener("submit", validarFormulario);
}
mostrarSaudacao();
mostrarAno();