const { QuestaoAssunto } = require('../models');

module.exports = {
    // Associar uma questão a um assunto
    async associate(req, res) {
        const { questao_id, assunto_id } = req.params;
        try {
            const associacao = await QuestaoAssunto.create({ questao_id, assunto_id });
            res.status(201).json(associacao);
        } catch (error) {
            res.status(500).json({ erro: 'Erro ao associar assunto à questão', detalhes: error.message });
        }
    },

    // Desassociar uma questão de um assunto
    async desassociate(req, res) {
        const { questao_id, assunto_id } = req.params;
        try {
            await QuestaoAssunto.destroy({ where: { questao_id, assunto_id } });
            res.status(200).json({ mensagem: 'Assunto desassociado da questão' });
        } catch (error) {
            res.status(500).json({ erro: 'Erro ao desassociar assunto da questão', detalhes: error.message });
        }
    },

    async seeAssuntos(req, res) {
        const { questao_id } = req.params;
        try {
            const assuntos = await QuestaoAssunto.findAll({ where: { questao_id } });
            res.status(200).json(assuntos);
        } catch (error) {
            res.status(500).json({ erro: 'Erro ao buscar assuntos da questão', detalhes: error.message });
        }
    },

    async seeQuestoes(req, res) {
        const { assunto_id } = req.params;
        try {
            const questoes = await QuestaoAssunto.findAll({ where: { assunto_id } });
            res.status(200).json(questoes);
        } catch (error) {
            res.status(500).json({ erro: 'Erro ao buscar questões do assunto', detalhes: error.message });
        }
    },
};
