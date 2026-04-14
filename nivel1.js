async function buscarUsuarios() {
    try {
        const response = await fetch('https://jsonplaceholder.typicode.com/users');
        const users = await response.json();
        const lista = document.getElementById('lista-usuarios');
        lista.innerHTML = ''; 
        users.forEach(user => {
            const div = document.createElement('div');
            div.className = 'item';
            div.innerHTML = `<strong>Nome:</strong> ${user.name} <br> <strong>Email:</strong> ${user.email}`;
            lista.appendChild(div);
        });
    } catch (error) {
        console.error('Erro ao buscar usuários:', error);
    }
}

async function buscarPosts() {
    try {
        const response = await fetch('https://jsonplaceholder.typicode.com/posts');
        const posts = await response.json();
        const lista = document.getElementById('lista-posts');
        lista.innerHTML = ''; 

        const cincoPrimeiros = posts.slice(0, 5);

        cincoPrimeiros.forEach(post => {
            const div = document.createElement('div');
            div.className = 'item';
            div.innerHTML = `<strong>Título:</strong> ${post.title} <p>${post.body}</p>`;
            lista.appendChild(div);
        });
    } catch (error) {
        console.error('Erro ao buscar posts:', error);
    }
}

document.getElementById('btn-carregar').addEventListener('click', async () => {
    try {
        const response = await fetch('https://jsonplaceholder.typicode.com/users');
        const users = await response.json();
        const listaClique = document.getElementById('lista-clique');
        listaClique.innerHTML = '<h3>Nomes carregados via botão:</h3>';

        users.forEach(user => {
            const p = document.createElement('p');
            p.textContent = user.name;
            listaClique.appendChild(p);
        });
    } catch (error) {
        console.error('Erro ao carregar via botão:', error);
    }
});

buscarUsuarios();
buscarPosts();