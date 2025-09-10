function mostrarLoading(callback) {
  const load = document.getElementById("loading");
  load.style.display = "flex";

  setTimeout(() => {
    load.style.display = "none";
    if (callback) callback();
  }, 2000);
}

function irCadastro() {
  mostrarLoading(() => {
    window.location.href = "index2.html";
  });
}

function irLogin() {
  mostrarLoading(() => {
    window.location.href = "index3.html";
  });
}
