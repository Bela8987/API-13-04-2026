let usuarios = [];

async function carregarUsuarios() {
  const status = document.getElementById("status");
  const container = document.getElementById("container");

  status.textContent = "Carregando...";
  container.innerHTML = "";

  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/users");

    if (!response.ok) {
      throw new Error("Erro na API");
    }

    usuarios = await response.json();

    status.textContent = "";
    mostrarUsuarios(usuarios);

  } catch (erro) {
    status.textContent = "Erro ao carregar dados";
    console.error(erro);
  }
}

function mostrarUsuarios(lista) {
  const container = document.getElementById("container");
  container.innerHTML = "";

  lista.forEach(user => {
    const card = document.createElement("div");
    card.classList.add("card");

    card.innerHTML = `<h3>${user.name}</h3>`;

    card.addEventListener("click", () => {
      mostrarDetalhes(user);
    });

    container.appendChild(card);
  });
}

function mostrarDetalhes(user) {
  const detalhes = document.getElementById("detalhes");

  detalhes.innerHTML = `
    <h2>${user.name}</h2>
    <p>Email: ${user.email}</p>
    <p>Telefone: ${user.phone}</p>
    <p>Empresa: ${user.company.name}</p>
    <p>Cidade: ${user.address.city}</p>
  `;
}

document.getElementById("busca").addEventListener("input", (e) => {
  const texto = e.target.value.toLowerCase();

  const filtrados = usuarios.filter(user =>
    user.name.toLowerCase().includes(texto)
  );

  mostrarUsuarios(filtrados);
});

carregarUsuarios();