const { QuestaoArquivo } = require('../models');

module.exports = {
    // Associar uma questão a um arquivo
    async associate(req, res) {
        const { questao_id, arquivo_id } = req.params;
        try {
            const associacao = await QuestaoArquivo.create({ questao_id, arquivo_id });
            res.status(201).json(associacao);
        } catch (error) {
            res.status(500).json({ erro: 'Erro ao associar arquivo à questão', detalhes: error.message });
        }
    },

    // Desassociar uma questão de um arquivo
    async desassociate(req, res) {
        const { questao_id, arquivo_id } = req.params;
        try {
            await QuestaoArquivo.destroy({ where: { questao_id, arquivo_id } });
            res.status(200).json({ mensagem: 'Arquivo desassociado da questão' });
        } catch (error) {
            res.status(500).json({ erro: 'Erro ao desassociar arquivo da questão', detalhes: error.message });
        }
    },

    // Ver todos os arquivos de uma questão
    async seeArquivos(req, res) {
        const { questao_id } = req.params;
        try {
            const arquivos = await QuestaoArquivo.findAll({ where: { questao_id } });
            res.status(200).json(arquivos);
        } catch (error) {
            res.status(500).json({ erro: 'Erro ao buscar arquivos da questão', detalhes: error.message });
        }
    },

    // Ver todas as questões de um arquivo
    async seeQuestoes(req, res) {
        const { arquivo_id } = req.params;
        try {
            const questoes = await QuestaoArquivo.findAll({ where: { arquivo_id } });
            res.status(200).json(questoes);
        } catch (error) {
            res.status(500).json({ erro: 'Erro ao buscar questões do arquivo', detalhes: error.message });
        }
    },
};
