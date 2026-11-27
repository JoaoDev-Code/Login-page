const usuario = document.getElementById("usuario");
const senha = document.getElementById("senha");
const botao = document.getElementById("entrar");
const mensagem = document.getElementById("mensagem");

let usuarioCadastrado = "joao";
let senhaCadastrada = "1323";

botao.addEventListener("click", function() {

    if (usuario.value === "" || senha.value === "") {

        mensagem.innerHTML = "Preencha todos os campos!";
        mensagem.style.color = "yellow";

    } else if (
        usuario.value === usuarioCadastrado &&
        senha.value === senhaCadastrada
    ) {

        mensagem.innerHTML = "Login realizado com sucesso!";
        mensagem.style.color = "lightgreen";

    } else {

        mensagem.innerHTML = "Usuário ou senha incorretos!";
        mensagem.style.color = "red";

    }

});
