const { Subassunto } = require('../models');

module.exports = {
    // Criar um novo subassunto
    async criar(req, res) {
        try {
            const { nome } = req.body;
            const novo_subassunto = await Subassunto.create({ nome });

            return res.status(201).json(novo_subassunto);
        } catch (error) {
            return res.status(500).json({ erro: 'Erro ao criar o subassunto', detalhes: error.message });
        }
    },

    // Deletar subassunto
    async deletar(req, res) {
        try {
            const { id } = req.params;
            const subassunto = await Subassunto.findByPk(id);

            if (!subassunto) {
                return res.status(404).json({ erro: 'Subassunto não encontrado' });
            }
            await subassunto.destroy();

            return res.status(200).json({ mensagem: 'Subassunto deletado com sucesso' });
        } catch (error) {
            return res.status(500).json({ erro: 'Erro ao deletar subassunto', detalhes: error.message });
        }
    },

    // Atualizar subassunto
    async atualizar(req, res) {
        try {
            const { id } = req.params;
            const { nome } = req.body;
            const subassunto = await Subassunto.findByPk(id);

            if (!subassunto) {
                return res.status(404).json({ erro: 'Subassunto não encontrado' });
            }
            await subassunto.update({ nome });

            return res.status(200).json(subassunto);
        } catch (error) {
            return res.status(500).json({ erro: 'Erro ao atualizar o subassunto', detalhes: error.message });
        }
    },

    // Ver subassunto específico 
    async getById(req, res) {
        try {
            const { id } = req.params;
            const subassunto = await Subassunto.findByPk(id);

            if (!subassunto) {
                return res.status(404).json({ erro: 'Subassunto não encontrado' });
            }

            return res.status(200).json(subassunto);
        } catch (error) {
            return res.status(500).json({ erro: 'Erro ao buscar subassunto', detalhes: error.message });
        }
    },

    // Ver todos os subassuntos
    async getAll(req, res) {
        try {
            const subassuntos = await Subassunto.findAll();

            return res.status(200).json(subassuntos);
        } catch (error) {
            return res.status(500).json({ erro: 'Erro ao buscar subassuntos', detalhes: error.message });
        }
    }
};