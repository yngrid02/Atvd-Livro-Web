const sqlite3 = require('sqlite3').verbose();

// Cria o arquivo do banco de dados (ou abre se já existir)
const db = new sqlite3.Database('./database.db');

// Criar as tabelas
db.serialize(() => {
    // Tabela de Livros
    db.run(`CREATE TABLE IF NOT EXISTS livros (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        nome TEXT NOT NULL,
        autores TEXT NOT NULL,
        data_publicacao TEXT NOT NULL,
        qtd_paginas INTEGER NOT NULL,
        num_edicao INTEGER NOT NULL,
        categoria TEXT NOT NULL,
        status TEXT NOT NULL
    )`);

    // Tabela de Usuários
    db.run(`CREATE TABLE IF NOT EXISTS usuarios (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        nome TEXT NOT NULL,
        cpf TEXT UNIQUE NOT NULL,
        telefone TEXT NOT NULL,
        email TEXT UNIQUE NOT NULL
    )`);

    // Tabela de Empréstimos
    db.run(`CREATE TABLE IF NOT EXISTS emprestimos (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        id_livro INTEGER NOT NULL,
        id_usuario INTEGER NOT NULL,
        data_emprestimo TEXT NOT NULL,
        data_vencimento TEXT NOT NULL,
        status TEXT NOT NULL,
        FOREIGN KEY (id_livro) REFERENCES livros(id),
        FOREIGN KEY (id_usuario) REFERENCES usuarios(id)
    )`);

    // --- CODIGO PARA MOSTRAR AS TABELAS NO TERMINAL ---
    db.all("SELECT name FROM sqlite_master WHERE type='table' AND name NOT LIKE 'sqlite_%'", [], (err, tables) => {
        if (err) {
            console.error("Erro ao listar tabelas:", err);
            return;
        }
        console.log("\n--- TABELAS CRIADAS NO BANCO DE DADOS ---");
        console.table(tables);
        console.log("------------------------------------------\n");
    });
});

module.exports = db;