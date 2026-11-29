const usuario = document.getElementById("usuario");
const senha = document.getElementById("senha");
const botao = document.getElementById("entrar");
const mensagem = document.getElementById("mensagem");

botao.addEventListener("click", function() {

    fetch('/login', {

        
        method: 'POST',

        headers: {
            'Content-Type': 'application/json'
        },

        body: JSON.stringify({
            usuario: usuario.value,
            senha: senha.value
        })
    })

    .then(function(resposta) {
        return resposta.json();
    })

    .then(function(dados) {
        mensagem.textContent = dados.mensagem;
    })

    .catch(function(erro) {
        mensagem.textContent = "Erro ao conectar com o servidor!";
        console.log(erro);
    });

});