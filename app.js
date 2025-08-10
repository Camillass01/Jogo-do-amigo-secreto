//O principal objetivo deste desafio é fortalecer suas habilidades em lógica de programação. Aqui você deverá desenvolver a lógica para resolver o problema.

let amigos = [];

function adicionarAmigo(){
    let nome = document.getElementById("amigo").value;

    if (nome.trim() === ""){
        alert('Por favor, insira um nome válido.');
        return;
    }

    amigos.push(nome);
    atualizarLista(); 
    console.log(amigos);
    document.getElementById("amigo").value = '';
}

function atualizarLista(){
    const lista = document.getElementById("listaAmigos");
    lista.innerHTML = "";
    for (let i = 0; i < amigos.length; i ++){
        lista.innerHTML += `<li>${amigos[i]}</li>`;
    }
}

function sortearAmigo(){
    if (amigos.length === 0){
    alert("Adicione pelo menos um nome antes de sortear.");
    return;
    }
    
    const indiceAleatorio = Math.floor(Math.random() * amigos.length);
    const amigoSorteado = amigos[indiceAleatorio];
    const resultado = document.getElementById("resultado");
    resultado.innerHTML = `<li>Amigo sorteado: ${amigoSorteado}</li>`;
}
