const { QuestaoResposta } = require('../models');

module.exports = {
    // Associar uma questão a uma resposta
    async associate(req, res) {
        const { questao_id, resposta_id } = req.params;

        try {
            const associacao = await QuestaoResposta.create({ questao_id, resposta_id });
            res.status(201).json(associacao);
        } catch (error) {
            res.status(500).json({ erro: 'Erro ao associar resposta à questão', detalhes: error.message });
        }
    },

    // Desassociar uma questão de uma resposta
    async desassociate(req, res) {
        const { questao_id, resposta_id } = req.params;

        try {
            await QuestaoResposta.destroy({
                where: { questao_id, resposta_id },
            });
            res.status(200).json({ mensagem: 'Resposta desassociada da questão' });
        } catch (error) {
            res.status(500).json({ erro: 'Erro ao desassociar resposta da questão', detalhes: error.message });
        }
    },

    async seeRespostas(req, res) {
        const { questao_id } = req.params;

        try {
            const respostas = await QuestaoResposta.findAll({
                where: { questao_id },
            });
            res.status(200).json(respostas);
        } catch (error) {
            res.status(500).json({ erro: 'Erro ao buscar respostas da questão', detalhes: error.message });
        }
    },

    async seeQuestoes(req, res) {
        const { resposta_id } = req.params;

        try {
            const questoes = await QuestaoResposta.findAll({
                where: { resposta_id },
            });
            res.status(200).json(questoes);
        } catch (error) {
            res.status(500).json({ erro: 'Erro ao buscar questões da resposta', detalhes: error.message });
        }
    },
};
