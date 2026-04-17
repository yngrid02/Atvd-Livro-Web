const express = require('express');
const app = express();

app.use(express.json());

const rotasLivros = require('./src/routes/livros');
const rotasUsuarios = require('./src/routes/usuarios');
const rotasEmprestimos = require('./src/routes/emprestimos');

app.use('/livros', rotasLivros);
app.use('/usuarios', rotasUsuarios);
app.use('/emprestimos', rotasEmprestimos);


const PORT = 3000;
app.listen(PORT, () => {
    console.log(` `);
    console.log(`Servidor rodando em http://localhost:${3000}`);
    console.log(`Pressione Ctrl + C para parar o servidor`);
    console.log(` `);
});