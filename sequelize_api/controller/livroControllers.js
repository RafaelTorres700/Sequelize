const express = require('express');
const router = express.Router();        
const Livro = require('../model/livro');



// Obter todos os livros
router.get('/', async (req, res) => {
    try {
        const livros = await Livro.findAll();
        res.status(200).json(livros);
    } catch (error) {
        res.status(500).json({ error: 'Erro ao buscar livros' });
    }
});

// Obter um livro por ID
router.get('/:id', async (req, res) => {
    try {
        const livro = await Livro.findByPk(req.params.id);
        if (livro) {
            res.status(200).json(livro);
        } else {
            res.status(404).json({ error: 'Livro não encontrado' });
        }
    } catch (error) {
        res.status(500).json({ error: 'Erro ao buscar livro' });
    }
});

// Criar um novo livro
router.post('/', async (req, res) => {
    try {
        const {nome, imagem, descricao, preco} = req.body;
        const novolivro = await Livro.create({nome, imagem, descricao, preco});
        res.status(201).json(novolivro);
    } catch (error) {
        res.status(500).json({ error: 'Erro ao criar livro' });
    }
});


// Deletar um livro
router.delete('/:id', async (req, res) => {
    try {
        const livro = await Livro.findByPk(req.params.id);
        if (livro) {
            await livro.destroy();
            res.status(204).json({ message: 'Livro deletado com sucesso' });
        } else {
            res.status(404).json({ error: 'Livro não encontrado' });
        }
    } catch (error) {
        res.status(500).json({ error: 'Erro ao deletar livro' });
    }
});

module.exports = router;