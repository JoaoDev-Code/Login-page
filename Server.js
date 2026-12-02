const express = require('express');
const bcrypt = require('bcrypt');
const session = require('express-session');

const app = express();
const PORT = 3001;

// Armazenamento temporário dos usuários
let usuarios = [];

// Permitir receber dados JSON
app.use(express.json());

// Configuração das sessões

app.use(session({
    secret: 'Minha-chave-secreta',
    resave: false,
    saveUninitialized: false,
    cookie: {
        maxAge: 1000 * 60 * 30
    }

}));

// Disponibilizar arquivos da pasta public
app.use(express.static("public", {
    index: false,
    dotfiles: 'deny'
}));

// Rota inicial
app.get('/', function(req, res) {
    res.send('Servidor funcionando!');
});

// Rota de cadastro
app.post('/cadastro', async function(req, res) {

    const { usuario, senha } = req.body;

    if (!usuario || !senha) {
        return res.status(400).json({
            mensagem: "Preencha todos os campos!"
        });
    }

    const usuarioExiste = usuarios.find(function(item) {
        return item.usuario === usuario;
    });

    if (usuarioExiste) {
        return res.status(409).json({
            mensagem: "Usuário já cadastrado!"
        });
    }

    // Gerar hash da senha
    const senhaHash = await bcrypt.hash(senha, 10);

    // Armazenar usuário e hash
    usuarios.push({
        usuario: usuario,
        senha: senhaHash
    });

    res.status(201).json({
        mensagem: "Usuário cadastrado com sucesso!"
    });

});

// Rota de login (ainda será implementada)

app.post('/login', async function(req, res) {

    const { usuario, senha } = req.body;

    if (!usuario || !senha) {
        return res.status(400).json({
            mensagem: "Preencha todos os campos!"
        });
    }

    // Procurar usuário cadastrado
    const usuarioEncontrado = usuarios.find(function(item) {
        return item.usuario === usuario;
    });

    if (!usuarioEncontrado) {
        return res.status(401).json({
            mensagem: "Usuário ou senha incorretos!"
        });
    }

    // Comparar senha com o hash armazenado
    const senhaCorreta = await bcrypt.compare(
        senha,
        usuarioEncontrado.senha
    );

    if (!senhaCorreta) {
        return res.status(401).json({
            mensagem: "Usuário ou senha incorretos!"
        });
    }

    // Criar sessão do usuário
       req.session.usuario = usuarioEncontrado.usuario;

       res.json({
    mensagem: "Login realizado com sucesso!",
    usuario: req.session.usuario
});

});

// Rota para verificar se o usuario ta logado
app.get('/verificar-login', function(req,res) {

    if (req.session.usuario) {
        return res.json({
           logado:true,
           usuario: req.session.usuario  
        });
    }

    res.status(401).json({
        logado: false,
        mensagem: "Usuário não está autenticado!"
    });
});

// Rota para fazer logout
app.post('/logout', function(req, res) {

    req.session.destroy(function(err) {

        if (err) {
            return res.status(500).json({
                mensagem: "Erro ao encerrar sessão!"
            });
        }

        res.clearCookie('connect.sid');

        res.json({
            mensagem: "Logout realizado com sucesso!"
        });

    });

});

// Rota protegida do dashboard
app.get('/dashboard', function(req, res) {

    if (!req.session.usuario) {
        return res.redirect('/');
    }

    res.sendFile(__dirname + '/public/dashboard.html');

});

// Iniciar servidor
app.listen(PORT, function() {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});
