const { Arquivo } = require('../models');

module.exports = {
    // Criar um novo arquivo
    async create(req, res) {
        try {
            const { nome, hash, tamanho } = req.body;
            const novo_arquivo = await Arquivo.create({ nome, hash, tamanho });

            return res.status(201).json(novo_arquivo);
        } catch (error) {
            return res.status(500).json({ erro: 'Erro ao criar o arquivo', detalhes: error.message });
        }
    },

    // Deletar arquivo
    async delete(req, res) {
        try {
            const { id } = req.params;
            const arquivo = await Arquivo.findByPk(id);

            if (!arquivo) {
                return res.status(404).json({ erro: 'Arquivo não encontrado' });
            }
            await arquivo.destroy();

            return res.status(200).json({ mensagem: 'Arquivo deletado com sucesso' });
        } catch (error) {
            return res.status(500).json({ erro: 'Erro ao deletar arquivo', detalhes: error.message });
        }
    },

    // Atualizar arquivo
    async update(req, res) {
        try {
            const { id } = req.params;
            const { nome, hash, tamanho } = req.body;
            const arquivo = await Arquivo.findByPk(id);

            if (!arquivo) {
                return res.status(404).json({ erro: 'Arquivo não encontrado' });
            }
            await arquivo.update({ nome, hash, tamanho });

            return res.status(200).json(arquivo);
        } catch (error) {
            return res.status(500).json({ erro: 'Erro ao atualizar o arquivo', detalhes: error.message });
        }
    },

    // Ver arquivo específico 
    async getById(req, res) {
        try {
            const { id } = req.params;
            const arquivo = await Arquivo.findByPk(id);

            if (!arquivo) {
                return res.status(404).json({ erro: 'Arquivo não encontrado' });
            }

            return res.status(200).json(arquivo);
        } catch (error) {
            return res.status(500).json({ erro: 'Erro ao buscar arquivo', detalhes: error.message });
        }
    },

    // Ver todos os arquivos
    async getAll(req, res) {
        try {
            const arquivos = await Arquivo.findAll();

            return res.status(200).json(arquivos);
        } catch (error) {
            return res.status(500).json({ erro: 'Erro ao buscar arquivos', detalhes: error.message });
        }
    }
};