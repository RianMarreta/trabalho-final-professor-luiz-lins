function carregar() {
  fetch("/api/mensagem")
    .then(r => r.json())
    .then(data => {
      document.getElementById("msg").innerText = data.mensagem;
    });
}