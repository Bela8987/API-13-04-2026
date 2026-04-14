let todosPosts = [];

async function carregarPosts() {
  const response = await fetch("https://jsonplaceholder.typicode.com/posts");
  const posts = await response.json();

  todosPosts = posts;
  mostrarPosts(posts);
}

function mostrarPosts(posts) {
  const container = document.getElementById("posts");
  container.innerHTML = "";

  posts.forEach(post => {
    const card = document.createElement("div");
    card.classList.add("card");

    card.innerHTML = `
      <h4>${post.title}</h4>
      <p>${post.body}</p>
    `;

    container.appendChild(card);
  });
}

document.getElementById("buscaPost").addEventListener("input", (e) => {
  const texto = e.target.value.toLowerCase();

  const filtrados = todosPosts.filter(post =>
    post.title.toLowerCase().includes(texto)
  );

  mostrarPosts(filtrados);
});

async function buscarCEP() {
  const cep = document.getElementById("cep").value;
  const resultado = document.getElementById("resultadoCEP");

  try {
    const response = await fetch(`https://viacep.com.br/ws/${cep}/json/`);
    const dados = await response.json();

    resultado.innerHTML = `
      <p>Rua: ${dados.logradouro}</p>
      <p>Bairro: ${dados.bairro}</p>
      <p>Cidade: ${dados.localidade}</p>
    `;
  } catch (erro) {
    resultado.textContent = "Erro ao buscar CEP";
  }
}

document.getElementById("form").addEventListener("submit", async (e) => {
  e.preventDefault();

  const nome = document.getElementById("nome").value;
  const email = document.getElementById("email").value;

  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/users", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        name: nome,
        email: email
      })
    });

    const resultado = await response.json();

    console.log("Resposta da API:", resultado);
  } catch (erro) {
    console.error("Erro ao enviar:", erro);
  }
});

carregarPosts();