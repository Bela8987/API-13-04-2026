async function CarregarUsuarios(){
    let response = await fetch("https://dog.ceo/api/breeds/image/random");
    let data = await response.json()

    console.log(data)
    let imgDog = document.getElementById('My-dog') 
    imgDog.src = data.message;
}

let botao = document.getElementById("btn-dog");
botao.addEventListener("click", CarregarUsuarios);