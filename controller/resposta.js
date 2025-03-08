const { Resposta } = require('../models');

module.exports = {
    // Criar uma nova resposta
    async criar(req, res) {
        try {
            const { texto, tipo_resposta } = req.body;
            const nova_resposta = await Resposta.create({ texto, tipo_resposta });

            return res.status(201).json(nova_resposta);
        } catch (error) {
            return res.status(500).json({ erro: 'Erro ao criar a resposta', detalhes: error.message });
        }
    },

    // Deletar resposta
    async deletar(req, res) {
        try {
            const { id } = req.params;
            const resposta = await Resposta.findByPk(id);

            if (!resposta) {
                return res.status(404).json({ erro: 'Resposta não encontrada' });
            }
            await resposta.destroy();

            return res.status(200).json({ mensagem: 'Resposta deletada com sucesso' });
        } catch (error) {
            return res.status(500).json({ erro: 'Erro ao deletar resposta', detalhes: error.message });
        }
    },

    // Atualizar resposta
    async atualizar(req, res) {
        try {
            const { id } = req.params;
            const { texto, tipo_resposta } = req.body;
            const resposta = await Resposta.findByPk(id);

            if (!resposta) {
                return res.status(404).json({ erro: 'Resposta não encontrada' });
            }
            await resposta.update({ texto, tipo_resposta });

            return res.status(200).json(resposta);
        } catch (error) {
            return res.status(500).json({ erro: 'Erro ao atualizar a resposta', detalhes: error.message });
        }
    },

    // Ver resposta específica
    async getById(req, res) {
        try {
            const { id } = req.params;
            const resposta = await Resposta.findByPk(id);

            if (!resposta) {
                return res.status(404).json({ erro: 'Resposta não encontrada' });
            }

            return res.status(200).json(resposta);
        } catch (error) {
            return res.status(500).json({ erro: 'Erro ao buscar resposta', detalhes: error.message });
        }
    },

    // Ver todas as respostas
    async getAll(req, res) {
        try {
            const respostas = await Resposta.findAll();

            return res.status(200).json(respostas);
        } catch (error) {
            return res.status(500).json({ erro: 'Erro ao buscar respostas', detalhes: error.message });
        }
    }
};