let todosOsPosts = [];

document.getElementById('btn-buscar-id').addEventListener('click', async () => {
    const id = document.getElementById('input-id').value;
    const resultadoDiv = document.getElementById('resultado-id');
    
    if (!id) {
        resultadoDiv.innerHTML = '<span style="color: red;">Por favor, digite um ID.</span>';
        return;
    }

    try {
        const response = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`);
        if (!response.ok) throw new Error('Usuário não encontrado');
        
        const user = await response.json();
        resultadoDiv.innerHTML = `Nome: ${user.name} | Telefone: ${user.phone}`;
    } catch (error) {
        resultadoDiv.innerHTML = `<span style="color: red;">Erro: ${error.message}</span>`;
    }
});

async function listarUsuariosComDetalhes() {
    try {
        const response = await fetch('https://jsonplaceholder.typicode.com/users');
        const users = await response.json();
        const listaDiv = document.getElementById('lista-usuarios-clicavel');
        listaDiv.innerHTML = '';

        users.forEach(user => {
            const div = document.createElement('div');
            div.className = 'item';
            div.textContent = user.name;
            
            const detalhesDiv = document.createElement('div');
            detalhesDiv.className = 'detalhes';
            detalhesDiv.style.display = 'none';
            detalhesDiv.innerHTML = `
                <strong>Email:</strong> ${user.email}<br>
                <strong>Telefone:</strong> ${user.phone}<br>
                <strong>Empresa:</strong> ${user.company.name}
            `;
            
            div.addEventListener('click', () => {
                const estaVisivel = detalhesDiv.style.display === 'block';
                detalhesDiv.style.display = estaVisivel ? 'none' : 'block';
            });

            div.appendChild(detalhesDiv);
            listaDiv.appendChild(div);
        });
    } catch (error) {
        console.error('Erro ao listar usuários:', error);
    }
}

async function buscarEFiltrarPosts() {
    try {
        const response = await fetch('https://jsonplaceholder.typicode.com/posts');
        todosOsPosts = await response.json();
        mostrarPosts(todosOsPosts);
    } catch (error) {
        console.error('Erro ao buscar posts:', error);
    }
}

function mostrarPosts(posts) {
    const listaDiv = document.getElementById('lista-posts-filtrados');
    listaDiv.innerHTML = '';

    posts.forEach(post => {
        const div = document.createElement('div');
        div.className = 'post-item';
        div.innerHTML = `<span class="post-title">${post.title}</span><br>${post.body}`;
        listaDiv.appendChild(div);
    });
}

document.getElementById('filtro-posts').addEventListener('input', (event) => {
    const termoBusca = event.target.value.toLowerCase();
    const postsFiltrados = todosOsPosts.filter(post => 
        post.title.toLowerCase().includes(termoBusca)
    );
    mostrarPosts(postsFiltrados);
});

listarUsuariosComDetalhes();
buscarEFiltrarPosts();