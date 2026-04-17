const express = require('express');
const router = express.Router();
const db = require('../database');

// 1. CADASTRAR um livro
router.post('/', (req, res) => {
    const { nome, autores, data_publicacao, qtd_paginas, num_edicao, categoria, status } = req.body;
    const sql = `INSERT INTO livros (nome, autores, data_publicacao, qtd_paginas, num_edicao, categoria, status) 
                 VALUES (?, ?, ?, ?, ?, ?, ?)`;
    
    db.run(sql, [nome, autores, data_publicacao, qtd_paginas, num_edicao, categoria, status], function(err) {
        if (err) return res.status(400).json({ erro: err.message });
        res.status(201).json({ mensagem: "Livro cadastrado!", id: this.lastID });
    });
});

// 2. LISTAR TODOS os livros
router.get('/', (req, res) => {
    db.all("SELECT * FROM livros", [], (err, rows) => {
        if (err) return res.status(500).json({ erro: err.message });
        console.log("=== LISTA DE TODOS OS LIVROS ===");
        console.table(rows);
        res.json(rows);
    });
});

// 3. LISTAR POR NOME (busca por parte do nome)
router.get('/busca/:nome', (req, res) => {
    const termo = `%${req.params.nome}%`;
    db.all("SELECT * FROM livros WHERE nome LIKE ?", [termo], (err, rows) => {
        if (err) return res.status(500).json({ erro: err.message });
        res.json(rows);
    });
});

// 4. LISTAR A QUANTIDADE DE CÓPIAS (agrupado por nome e edição)
router.get('/copias', (req, res) => {
    const sql = `SELECT nome, num_edicao, COUNT(*) as quantidade 
                 FROM livros 
                 GROUP BY nome, num_edicao`;
    db.all(sql, [], (err, rows) => {
        if (err) return res.status(500).json({ erro: err.message });
        console.log("=== QUANTIDADE DE EXEMPLARES ===");
        console.table(rows);
        res.json(rows);
    });
});

// 5. ATUALIZAR dados de um livro
router.put('/:id', (req, res) => {
    const { nome, autores, data_publicacao, qtd_paginas, num_edicao, categoria, status } = req.body;
    const sql = `UPDATE livros SET nome=?, autores=?, data_publicacao=?, qtd_paginas=?, num_edicao=?, categoria=?, status=? 
                 WHERE id = ?`;
    
    db.run(sql, [nome, autores, data_publicacao, qtd_paginas, num_edicao, categoria, status, req.params.id], (err) => {
        if (err) return res.status(400).json({ erro: err.message });
        res.send("Livro atualizado com sucesso!");
    });
});

// 6. APAGAR um livro
router.delete('/:id', (req, res) => {
    db.run("DELETE FROM livros WHERE id = ?", [req.params.id], (err) => {
        if (err) return res.status(400).json({ erro: err.message });
        res.send("Livro apagado com sucesso!");
    });
});

module.exports = router;