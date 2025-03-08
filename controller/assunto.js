const { Assunto } = require('../models');

module.exports = {
    // Criar um novo assunto
    async create(req, res) {
        try {
            const { nome } = req.body;
            const novo_assunto = await Assunto.create({ nome });

            return res.status(201).json(novo_assunto);
        } catch (error) {
            return res.status(500).json({ erro: 'Erro ao criar o assunto', detalhes: error.message });
        }
    },

    // Deletar assunto
    async delete(req, res) {
        try {
            const { id } = req.params;
            const assunto = await Assunto.findByPk(id);

            if (!assunto) {
                return res.status(404).json({ erro: 'Assunto não encontrado' });
            }
            await assunto.destroy();

            return res.status(200).json({ mensagem: 'Assunto deletado com sucesso' });
        } catch (error) {
            return res.status(500).json({ erro: 'Erro ao deletar assunto', detalhes: error.message });
        }
    },

    // Atualizar assunto
    async update(req, res) {
        try {
            const { id } = req.params;
            const { nome } = req.body;
            const assunto = await Assunto.findByPk(id);

            if (!assunto) {
                return res.status(404).json({ erro: 'Assunto não encontrado' });
            }
            await assunto.update({ nome });

            return res.status(200).json(assunto);
        } catch (error) {
            return res.status(500).json({ erro: 'Erro ao atualizar o assunto', detalhes: error.message });
        }
    },

    // Ver assunto específico 
    async getById(req, res) {
        try {
            const { id } = req.params;
            const assunto = await Assunto.findByPk(id);

            if (!assunto) {
                return res.status(404).json({ erro: 'Assunto não encontrado' });
            }

            return res.status(200).json(assunto);
        } catch (error) {
            return res.status(500).json({ erro: 'Erro ao buscar assunto', detalhes: error.message });
        }
    },

    // Ver todos os assuntos
    async getAll(req, res) {
        try {
            const assuntos = await Assunto.findAll();

            return res.status(200).json(assuntos);
        } catch (error) {
            return res.status(500).json({ erro: 'Erro ao buscar assuntos', detalhes: error.message });
        }
    }
};