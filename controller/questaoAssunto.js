const { Questao, QuestaoAssunto, Assunto, QuestaoSubassunto } = require('../models');

module.exports = {
    // Associa uma questão a um assunto
    async associate(req, res) {
        const { questao_id, assunto_id } = req.params;
    
        try {
            const questao = await Questao.findByPk(questao_id);
            const assunto = await Assunto.findByPk(assunto_id);
    
            if (!questao || !assunto) {
                return res.status(404).json({ erro: 'Questão ou Assunto não encontrado' });
            }
    
            // Verifica se a associação já existe
            const existente = await QuestaoAssunto.findOne({
                where: { questao_id, assunto_id }
            });
    
            if (existente) {
                return res.status(400).json({ erro: 'Essa associação já existe' });
            }

            // // Verifica se a questão já está associada a um subassunto
            // const associado = await QuestaoSubassunto.findOne({
            //     where: { questao_id }
            // });

            // if (associado) {
            //     return res.status(400).json({ erro: 'Essa questão já está associada a um subassunto' });
            // }
    
            // Cria a associação
            await questao.addAssunto(assunto);
            res.status(201).json({ mensagem: 'Associação criada com sucesso' });
    
        } catch (error) {
            res.status(500).json({ erro: 'Erro ao associar assunto à questão', detalhes: error.message });
        }
    },

    // Desassocia uma questão de um assunto
    async dissociate(req, res) {
        const { questao_id, assunto_id } = req.params;
    
        try {
            const questao = await Questao.findByPk(questao_id);
            const assunto = await Assunto.findByPk(assunto_id);
    
            if (!questao || !assunto) {
                return res.status(404).json({ erro: 'Questão ou Assunto não encontrado' });
            }
    
            const existente = await QuestaoAssunto.findOne({
                where: { questao_id, assunto_id }
            });
    
            if (!existente) {
                return res.status(404).json({ erro: 'Associação não encontrada' });
            }
    
            await questao.removeAssunto(assunto);
            res.status(200).json({ mensagem: 'Assunto desassociado da questão' });
    
        } catch (error) {
            res.status(500).json({ erro: 'Erro ao desassociar assunto de questão', detalhes: error.message });
        }
    },

    // Ver todos os assuntos de uma questão
    async seeAssuntos(req, res) {
        const { questao_id } = req.params;
    
        try {
            const questao = await Questao.findByPk(questao_id, {
                include: {
                    model: Assunto,
                    as: "assuntos",
                    attributes: ['id', 'nome'],
                    through: { attributes: [] }
                }
            });
    
            if (!questao) {
                return res.status(404).json({ erro: 'Questão não encontrada' });
            }
    
            res.status(200).json(questao.assuntos);
        } catch (error) {
            res.status(500).json({ erro: 'Erro ao buscar assuntos da questão', detalhes: error.message });
        }
    },
    
    // Lista todas as associações entre questão e assunto
    async listAllAssociations(req, res) {
        try {
            const associacoes = await QuestaoAssunto.findAll();
            return res.status(200).json(associacoes);
        } catch (error) {
            res.status(500).json({ erro: 'Erro ao listar associações', detalhes: error.message });
        }
    }
};
