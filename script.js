function trocarTitulo() {
  const titulo = document.getElementById("titulo");
  titulo.textContent = "Título Alterado com JavaScript!";
}

function mudarCor() {
  const cores = ["#f5f5f5", "#ffeeba", "#d4edda", "#f8d7da"];
  const corAtual = document.body.style.backgroundColor;
  let novaCor;

  do {
    novaCor = cores[Math.floor(Math.random() * cores.length)];
  } while (novaCor === corAtual);

  document.body.style.backgroundColor = novaCor;
}
