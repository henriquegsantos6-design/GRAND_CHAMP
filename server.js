
const express = require('express');
const http = require('http');
const { Server } = require('socket.io');

const app = express();
const server = http.createServer(app);
const io = new Server(server);

// Pasta dos arquivos do site
app.use(express.static('public'));

// Conexão dos usuários
io.on('connection', (socket) => {

    console.log('Usuário conectado:', socket.id);

    socket.on('entrar', (nome) => {
        socket.nome = nome;
        console.log(nome + ' entrou no Messenger');
    });

    socket.on('mensagem', (texto) => {

        if (!socket.nome || !texto.trim()) {
            return;
        }

        io.emit('mensagem recebida', {
            nome: socket.nome,
            texto: texto,
            horario: new Date().toLocaleTimeString('pt-BR', {
                hour: '2-digit',
                minute: '2-digit'
            })
        });

    });

    socket.on('disconnect', () => {
        console.log('Usuário desconectado');
    });

});

// Iniciar servidor
server.listen(3000, () => {
    console.log('Messenger funcionando!');
    console.log('Acesse http://localhost:3000');
});
