// Data do namoro (primeira vez que começaram a namorar)
const dataNamoro = new Date("2023-06-30"); 

// Data de hoje
const hoje = new Date();

// Próximo aniversário fixo: 30/06
let proximoAniversario = new Date(hoje.getFullYear(), 5, 30); // mês 5 = Junho (0-11)
if (proximoAniversario < hoje) {
  proximoAniversario.setFullYear(proximoAniversario.getFullYear() + 1);
}

// Diferença em dias
const diffMs = proximoAniversario - hoje;
const diasRestantes = Math.ceil(diffMs / (1000 * 60 * 60 * 24));

// Barra de progresso (um ano entre aniversários)
const inicioAno = new Date(proximoAniversario);
inicioAno.setFullYear(proximoAniversario.getFullYear() - 1);

const totalTempo = proximoAniversario - inicioAno;
const tempoPassado = hoje - inicioAno;

const porcentagem = Math.min((tempoPassado / totalTempo) * 100, 100).toFixed(2);

// Atualiza barra e textos
const progress = document.getElementById("progress");
if (progress) {
  progress.style.width = porcentagem + "%";
  document.getElementById("textoProgresso").innerText =
    `Nosso aniversário de namoro está ${porcentagem}% completo 💕`;
  document.getElementById("diasRestantes").innerText =
    `Faltam ${diasRestantes} dia(s) para o nosso próximo aniversário! 🎉`;
}

// Animação de corações
function criarCoracao() {
  const heartsContainer = document.querySelector(".hearts");
  if (!heartsContainer) return;

  const heart = document.createElement("div");
  heart.classList.add("heart");
  heart.innerText = "Skibidi";

  heart.style.left = Math.random() * 100 + "vw";
  heart.style.fontSize = Math.random() * 20 + 15 + "px";
  heart.style.animationDuration = Math.random() * 3 + 4 + "s";

  heartsContainer.appendChild(heart);

  setTimeout(() => {
    heart.remove();
  }, 7000);
}

setInterval(criarCoracao, 600);