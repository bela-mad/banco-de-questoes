const { Assunto, MateriaAssunto, Materia } = require('../models');

module.exports = {
    // Associa uma matéria a um assunto
    async associate(req, res) {
        const { materia_id, assunto_id } = req.params;

        try {

            const materia = await Materia.findByPk(materia_id);
            const assunto = await Assunto.findByPk(assunto_id);

            if(!materia || !assunto) {
                return res.status(404).json({ erro: 'Matéria ou Assunto não encontrado' });
            }

            // Verifica se a associação já existe
            const existente = await MateriaAssunto.findOne({
                where: { materia_id, assunto_id }
            });

            if (existente) {
                return res.status(400).json({ erro: 'Essa associação já existe' });
            }

            // Cria a associação
            await materia.addAssunto(assunto);
            res.status(201).json({ mensagem: 'Associação criada com sucesso' });

        } catch (error) {
            res.status(500).json({ erro: 'Erro ao associar assunto à matéria', detalhes: error.message });
        }
    },

    // Desassocia uma matéria de um assunto
    async dissociate(req, res) {
        const { materia_id, assunto_id } = req.params;

        try {
            const materia = await Materia.findByPk(materia_id);
            const assunto = await Assunto.findByPk(assunto_id);

            if(!materia || !assunto) {
                return res.status(404).json({ erro: 'Matéria ou Assunto não encontrado' });
            }

            // Verifica se a associação já existe
            const existente = await MateriaAssunto.findOne({
                where: { materia_id, assunto_id }
            });

            if (!existente) {
                return res.status(404).json({ erro: 'Associação não encontrada' });
            }

            await materia.removeAssunto(assunto);
            res.status(200).json({ mensagem: 'Assunto desassociado da matéria' });
        
        } catch (error) {
            res.status(500).json({ erro: 'Erro ao desassociar assunto da matéria', detalhes: error.message });
        }
    },

    // Ver todos os assuntos de uma matéria
    async seeAssuntos(req, res) {
        const { materia_id } = req.params;

        try {
            const materia = await Materia.findByPk(materia_id, {
                include: {
                    model: Assunto,
                    as: "assuntos",
                    attributes: ['id', 'nome'],
                    through: { attributes: [] }
                }
            });

            if (!materia) {
                return res.status(404).json({ erro: 'Matéria não encontrada' });
            }

            res.status(200).json(materia.assuntos);
        } catch (error) {
            res.status(500).json({ erro: 'Erro ao buscar assuntos da matéria', detalhes: error.message });
        }
    },

    // Listar todas as associações entre matéria e assunto
    async listAllAssociations(req, res) {
        try {
            const associacoes = await MateriaAssunto.findAll();
            return res.status(200).json(associacoes);
        } catch (error) {
            res.status(500).json({ erro: 'Erro ao listar associações', detalhes: error.message });
        }
    }
};
