
const check = document.querySelector("#check");

function darkmode() {
  const darkelement = document.body;
  if (check.checked) {
    darkelement.classList.add("dark");
    localStorage.setItem("dark-mode", "true");
  } else {
    darkelement.classList.remove("dark");
    localStorage.setItem("dark-mode", "false");
  }
}

addEventListener("DOMContentLoaded", () => {
  const darkModeStatus = localStorage.getItem("dark-mode");
  check.checked = darkModeStatus === "true";
  darkmode();
});

check.addEventListener("change", darkmode);

const form = document.getElementById("formulario");
if (form) {
  const nome = document.getElementById("nome");
  const email = document.getElementById("email");
  const msg = document.getElementById("msg");

  nome?.addEventListener("input", () => {
    nome.value = nome.value.replace(/[^a-zA-ZÀ-ÿ\s]/g, "");
  });

  email?.addEventListener("input", () => {
    email.value = email.value.replace(/\s/g, "");
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const nomeVal = nome.value.trim();
    const emailVal = email.value.trim();
    const mensagemVal = document.getElementById("mensagem").value.trim();
    if (nomeVal.length < 3) return (msg.textContent = "Digite seu nome completo.");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(emailVal))
      return (msg.textContent = "E-mail inválido.");
    if (mensagemVal.length < 5) return (msg.textContent = "Mensagem muito curta.");
    msg.textContent = "";
    abrirModal("Mensagem enviada com sucesso! ✅");
    form.reset();
  });
}

function abrirModal(texto) {
  let modal = document.getElementById("modal");
  if (!modal) {
    modal = document.createElement("div");
    modal.id = "modal";
    document.body.appendChild(modal);
  }
  modal.textContent = texto;
  modal.classList.add("ativo");
  setTimeout(() => modal.classList.remove("ativo"), 2500);
}

const typing = document.querySelector(".typing");
if (typing) {
  const texto = typing.dataset.texto || "Estudante de Informática 💻";
  let i = 0;
  function digitar() {
    if (i < texto.length) {
      typing.textContent += texto.charAt(i);
      i++;
      setTimeout(digitar, 80);
    }
  }
  digitar();
}

const animar = document.querySelectorAll(".animar");
function revelarAoRolar() {
  const alturaTela = window.innerHeight * 0.85;
  animar.forEach((el) => {
    const topo = el.getBoundingClientRect().top;
    if (topo < alturaTela) el.classList.add("visivel");
  });
}
window.addEventListener("scroll", revelarAoRolar);
revelarAoRolar();
