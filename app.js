//O principal objetivo deste desafio é fortalecer suas habilidades em lógica de programação. Aqui você deverá desenvolver a lógica para resolver o problema.

let amigos = [];


function adicionarAmigo() {
    
    if(document.querySelector('input').value === ''){

        alert('Por favor, insira um nome');

    }else{
        let nomeAmigo = document.querySelector('input').value;
        amigos.push(nomeAmigo);
        document.querySelector('input').value = '';
        listarAmigos();
        console.log(amigos);
    }
}

function listarAmigos() {
    let lista = document.querySelector('ul');
    lista.innerHTML = "";
    amigos.forEach(function(amigo) {
        let item = document.createElement('li');
        item.textContent = amigo;
        lista.appendChild(item);
    })
}

function sortearAmigo(){
    if(amigos.length < 2){
        alert('Adicione mais amigos para sortear');
    }else{
        let indiceSorteado = Math.floor(Math.random() * amigos.length);
        let amigoSorteado = amigos[indiceSorteado];
        alert('O amigo secreto sorteado é: ' + amigoSorteado);
    }
}