const express = require('express');
const router = express.Router();
const db = require('../database');

// 1. CADASTRAR um empréstimo
router.post('/', (req, res) => {
    const { id_livro, id_usuario, data_emprestimo, data_vencimento, status } = req.body;
    const sql = `INSERT INTO emprestimos (id_livro, id_usuario, data_emprestimo, data_vencimento, status) 
                 VALUES (?, ?, ?, ?, ?)`;

    db.run(sql, [id_livro, id_usuario, data_emprestimo, data_vencimento, status], function(err) {
        if (err) return res.status(400).json({ erro: err.message });
        res.status(201).json({ mensagem: "Empréstimo registrado!", id: this.lastID });
    });
});

// 2. ATUALIZAR um empréstimo (ex: mudar status para CONCLUIDO)
router.put('/:id', (req, res) => {
    const { status } = req.body;
    db.run(`UPDATE emprestimos SET status = ? WHERE id = ?`, [status, req.params.id], (err) => {
        if (err) return res.status(400).json({ erro: err.message });
        res.send("Empréstimo atualizado!");
    });
});

// 3. LISTAR TODOS (Ordenados pela data mais recente)
router.get('/', (req, res) => {
    // Ordenamos pela data de forma decrescente (DESC)
    db.all("SELECT * FROM emprestimos ORDER BY data_emprestimo DESC", [], (err, rows) => {
        if (err) return res.status(500).json({ erro: err.message });
        console.log("=== LISTA DE EMPRÉSTIMOS ===");
        console.table(rows);
        res.json(rows);
    });
});

// 4. LISTAR POR USUÁRIO (Todos os empréstimos de um usuário pelo ID)
router.get('/usuario/:id', (req, res) => {
    db.all("SELECT * FROM emprestimos WHERE id_usuario = ?", [req.params.id], (err, rows) => {
        if (err) return res.status(500).json({ erro: err.message });
        res.json(rows);
    });
});

// 5. LISTAR POR STATUS (Filtrar ativos, atrasados, etc)
router.get('/status/:status', (req, res) => {
    db.all("SELECT * FROM emprestimos WHERE status = ?", [req.params.status], (err, rows) => {
        if (err) return res.status(500).json({ erro: err.message });
        res.json(rows);
    });
});

module.exports = router;