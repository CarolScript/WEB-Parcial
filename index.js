// Array da 5ª questão
const cargos = [
  "Analista de Sistemas",
  "Desenvolvedor Web",
  "Suporte Técnico",
  "Gerente de Projetos",
  "Estagiário de TI"
];

document.addEventListener("DOMContentLoaded", function () {
  const btnQ1 = document.getElementById("btn-q1");
  const btnQ2 = document.getElementById("btn-q2");
  const btnQ3 = document.getElementById("btn-q3");
  const btnQ4 = document.getElementById("btn-q4");
  const btnQ5 = document.getElementById("btn-q5");

  btnQ1.addEventListener("click", executarQuestao1);
  btnQ2.addEventListener("click", executarQuestao2);
  btnQ3.addEventListener("click", executarQuestao3);
  btnQ4.addEventListener("click", executarQuestao4);
  btnQ5.addEventListener("click", executarQuestao5);
});

function executarQuestao1() {
  const nome = prompt("Digite seu nome:");
  const saida1 = document.getElementById("saida1");

  if (!nome) {
    saida1.innerText = "Você não digitou o nome.";
    return;
  }

  saida1.innerText = `Olá, ${nome}! Estou fazendo a prova parcial.`;
}

function executarQuestao2() {
  const cidade = prompt("Digite o nome da sua cidade:");
  const idade = prompt("Digite sua idade:");
  const saida2 = document.getElementById("saida2");

  if (!cidade || !idade) {
    saida2.innerText = "Informações incompletas. Tente novamente.";
    return;
  }

  const idadeNumero = Number(idade);

  if (Number.isNaN(idadeNumero)) {
    saida2.innerText = "Idade inválida. Digite apenas números.";
    return;
  }

  saida2.innerText = `Você mora em ${cidade} e tem ${idadeNumero} anos.`;
}

function executarQuestao3() {
  const n1Input = document.getElementById("n1");
  const n2Input = document.getElementById("n2");
  const saida3 = document.getElementById("saida3");

  const n1 = Number(n1Input.value);
  const n2 = Number(n2Input.value);

  if (n1Input.value === "" || n2Input.value === "") {
    saida3.innerText = "Preencha os dois números para somar.";
    return;
  }

  if (Number.isNaN(n1) || Number.isNaN(n2)) {
    saida3.innerText = "Valores inválidos. Use apenas números.";
    return;
  }

  const resultado = n1 + n2;

  saida3.innerText = `A soma de ${n1} + ${n2} é ${resultado}.`;
}

function executarQuestao4() {
  const idadeInput = document.getElementById("idade");
  const saida4 = document.getElementById("saida4");

  const idadeValor = Number(idadeInput.value);

  if (idadeInput.value === "") {
    saida4.innerText = "Digite sua idade para verificar.";
    return;
  }

  if (Number.isNaN(idadeValor) || idadeValor < 0) {
    saida4.innerText = "Idade inválida.";
    return;
  }

  if (idadeValor >= 18) {
    saida4.innerText = "Você é maior de idade.";
  } else {
    saida4.innerText = "Você é menor de idade.";
  }
}

function executarQuestao5() {
  const saida10 = document.getElementById("saida10");

  let htmlLista = '<ul class="lista-cargos">';
  for (let i = 0; i < cargos.length; i++) {
    htmlLista += `<li>${cargos[i]}</li>`;
  }
  htmlLista += "</ul>";

  saida10.innerHTML = htmlLista;
}
