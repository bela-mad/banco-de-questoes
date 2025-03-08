const { Materia } = require('../models');

module.exports = {
    // Criar uma nova matéria
    async create(req, res) {
        try {
            const { nome } = req.body;
            const nova_materia = await Materia.create({ nome });

            return res.status(201).json(nova_materia);
        } catch (error) {
            return res.status(500).json({ erro: 'Erro ao criar a matéria', detalhes: error.message });
        }
    },

    // Deletar matéria
    async delete(req, res) {
        try {
            const { id } = req.params;
            const materia = await Materia.findByPk(id);

            if (!materia) {
                return res.status(404).json({ erro: 'Matéria não encontrada' });
            }
            await materia.destroy();

            return res.status(200).json({ mensagem: 'Matéria deletada com sucesso' });
        } catch (error) {
            return res.status(500).json({ erro: 'Erro ao deletar matéria', detalhes: error.message });
        }
    },

    // Atualizar matéria
    async update(req, res) {
        try {
            const { id } = req.params;
            const { nome } = req.body;
            const materia = await Materia.findByPk(id);

            if (!materia) {
                return res.status(404).json({ erro: 'Matéria não encontrada' });
            }
            await materia.update({ nome });

            return res.status(200).json(materia);
        } catch (error) {
            return res.status(500).json({ erro: 'Erro ao atualizar a matéria', detalhes: error.message });
        }
    },

    // Ver matéria específica
    async getById(req, res) {
        try {
            const { id } = req.params;
            const materia = await Materia.findByPk(id);

            if (!materia) {
                return res.status(404).json({ erro: 'Matéria não encontrada' });
            }

            return res.status(200).json(materia);
        } catch (error) {
            return res.status(500).json({ erro: 'Erro ao buscar matéria', detalhes: error.message });
        }
    },

    // Ver todas as matérias
    async getAll(req, res) {
        try {
            const materias = await Materia.findAll();

            return res.status(200).json(materias);
        } catch (error) {
            return res.status(500).json({ erro: 'Erro ao buscar matérias', detalhes: error.message });
        }
    }
};