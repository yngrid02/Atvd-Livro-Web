const express = require('express');
const router = express.Router();
const db = require('../database');

// CADASTRAR um usuário
router.post('/', (req, res) => {
    const { nome, cpf, telefone, email } = req.body;
    const sql = `INSERT INTO usuarios (nome, cpf, telefone, email) VALUES (?, ?, ?, ?)`;

    db.run(sql, [nome, cpf, telefone, email], function(err) {
        if (err) return res.status(400).json({ erro: "CPF ou E-mail já existem ou dados inválidos." });
        res.status(201).json({ mensagem: "Usuário cadastrado!", id: this.lastID });
    });
});

// LISTAR POR CPF (busca exata)
router.get('/cpf/:cpf', (req, res) => {
    const sql = `SELECT * FROM usuarios WHERE cpf = ?`;
    db.get(sql, [req.params.cpf], (err, row) => {
        if (err) return res.status(500).json({ erro: err.message });
        if (!row) return res.status(404).json({ mensagem: "Usuário não encontrado." });
        
        console.log("=== USUÁRIO ENCONTRADO ===");
        console.table(row);
        res.json(row);
    });
});

// APAGAR um usuário
router.delete('/:id', (req, res) => {
    db.run(`DELETE FROM usuarios WHERE id = ?`, [req.params.id], (err) => {
        if (err) return res.status(400).json({ erro: err.message });
        res.send("Usuário removido com sucesso!");
    });
});

module.exports = router;