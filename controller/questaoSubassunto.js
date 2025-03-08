const { QuestaoSubassunto } = require('../models');

module.exports = {
    // Associar uma questão a um subassunto
    async associate(req, res) {
        const { questao_id, subassunto_id } = req.params;

        try {
            const associacao = await QuestaoSubassunto.create({ questao_id, subassunto_id });
            res.status(201).json(associacao);
        } catch (error) {
            res.status(500).json({ erro: 'Erro ao associar subassunto à questão', detalhes: error.message });
        }
    },

    // Desassociar uma questão de um subassunto
    async desassociate(req, res) {
        const { questao_id, subassunto_id } = req.params;

        try {
            await QuestaoSubassunto.destroy({
                where: { questao_id, subassunto_id },
            });
            res.status(200).json({ mensagem: 'Subassunto desassociado da questão' });
        } catch (error) {
            res.status(500).json({ erro: 'Erro ao desassociar subassunto da questão', detalhes: error.message });
        }
    },

    // Ver todos os subassuntos de uma questão
    async seeSubassuntos(req, res) {
        const { questao_id } = req.params;

        try {
            const subassuntos = await QuestaoSubassunto.findAll({
                where: { questao_id },
                include: [{ model: Subassunto, attributes: ['id', 'nome'] }] 
            });
            res.status(200).json(subassuntos);
        } catch (error) {
            res.status(500).json({ erro: 'Erro ao buscar subassuntos da questão', detalhes: error.message });
        }
    },

    async seeQuestoes(req, res) {
        const { subassunto_id } = req.params;
    
        try {
            const questoes = await QuestaoSubassunto.findAll({
                where: { subassunto_id },
                include: [{ model: Questao, attributes: ['id', 'enunciado', 'dificuldade'] }] // Inclui os detalhes da questão
            });
            res.status(200).json(questoes);
        } catch (error) {
            res.status(500).json({ erro: 'Erro ao buscar questões do subassunto', detalhes: error.message });
        }
    }
};
