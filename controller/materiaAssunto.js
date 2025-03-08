const { MateriaAssunto } = require('../models');

module.exports = {
    // Associar uma matéria a um assunto
    async associate(req, res) {
        const { materia_id, assunto_id } = req.params;
        try {
            const associacao = await MateriaAssunto.create({ materia_id, assunto_id });
            res.status(201).json(associacao);
        } catch (error) {
            res.status(500).json({ erro: 'Erro ao associar assunto à matéria', detalhes: error.message });
        }
    },

    // Desassociar uma matéria de um assunto
    async desassociate(req, res) {
        const { materia_id, assunto_id } = req.params;
        try {
            await MateriaAssunto.destroy({ where: { materia_id, assunto_id } });
            res.status(200).json({ mensagem: 'Assunto desassociado da matéria' });
        } catch (error) {
            res.status(500).json({ erro: 'Erro ao desassociar assunto da matéria', detalhes: error.message });
        }
    },

    async seeAssuntos(req, res) {
        const { materia_id } = req.params;
        try {
            const assuntos = await MateriaAssunto.findAll({ where: { materia_id } });
            res.status(200).json(assuntos);
        } catch (error) {
            res.status(500).json({ erro: 'Erro ao buscar assuntos da matéria', detalhes: error.message });
        }
    },

    async seeMaterias(req, res) {
        const { assunto_id } = req.params;
        try {
            const materias = await MateriaAssunto.findAll({ where: { assunto_id } });
            res.status(200).json(materias);
        } catch (error) {
            res.status(500).json({ erro: 'Erro ao buscar matérias do assunto', detalhes: error.message });
        }
    },
};
