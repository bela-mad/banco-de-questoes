const { AssuntoSubassunto } = require('../models');

module.exports = {
    // Associar um assunto a um subassunto
    async associate(req, res) {
        const { assunto_id, subassunto_id } = req.params;
        try {
            const associacao = await AssuntoSubassunto.create({ assunto_id, subassunto_id });
            res.status(201).json(associacao);
        } catch (error) {
            res.status(500).json({ erro: 'Erro ao associar subassunto ao assunto', detalhes: error.message });
        }
    },

    // Desassociar um assunto de um subassunto
    async desassociate(req, res) {
        const { assunto_id, subassunto_id } = req.params;
        try {
            await AssuntoSubassunto.destroy({
                where: { assunto_id, subassunto_id },
            });
            res.status(200).json({ mensagem: 'Subassunto desassociado do assunto' });
        } catch (error) {
            res.status(500).json({ erro: 'Erro ao desassociar subassunto do assunto', detalhes: error.message });
        }
    },

    async seeSubassuntos(req, res) {
        const { assunto_id } = req.params;

        try {
            const subassuntos = await AssuntoSubassunto.findAll({
                where: { assunto_id },
                include: [{ model: Subassunto, attributes: ['id', 'nome'] }]
            });
            res.status(200).json(subassuntos);
        } catch (error) {
            res.status(500).json({ erro: 'Erro ao buscar subassuntos do assunto', detalhes: error.message });
        }
    },

    async seeAssuntos(req, res) {
        const { subassunto_id } = req.params;
        try {
            const assuntos = await AssuntoSubassunto.findAll({
                where: { subassunto_id },
            });
            res.status(200).json(assuntos);
        } catch (error) {
            res.status(500).json({ erro: 'Erro ao buscar assuntos do subassunto', detalhes: error.message });
        }
    }
};
