async function carregarUsuarios() {
  const status = document.getElementById("status");
  const container = document.getElementById("container");

  status.textContent = "Carregando...";
  container.innerHTML = "";

  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/users");


    if (!response.ok) {
      throw new Error("Erro na requisição");
    }

    const usuarios = await response.json();

    status.textContent = "";

    usuarios.forEach(user => {
      const card = document.createElement("div");
      card.classList.add("card");

      card.innerHTML = `
        <h3>${user.name}</h3>
        <p>Email: ${user.email}</p>
        <p>Cidade: ${user.address.city}</p>
      `;

      container.appendChild(card);
    });

  } catch (erro) {
    status.textContent = "Erro ao carregar dados";
    console.error(erro);
  }
}

carregarUsuarios();