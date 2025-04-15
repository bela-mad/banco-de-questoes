const { Assunto, AssuntoSubassunto, Subassunto } = require('../models');

module.exports = {
    // Associa um assunto a um subassunto
    async associate(req, res) {
        const { assunto_id, subassunto_id } = req.params;
    
        try {
            const assunto = await Assunto.findByPk(assunto_id);
            const subassunto = await Subassunto.findByPk(subassunto_id);
    
            if (!assunto || !subassunto) {
                return res.status(404).json({ erro: 'Assunto ou Subassunto não encontrado' });
            }
    
            // Verifica se a associação já existe
            const existente = await AssuntoSubassunto.findOne({
                where: { assunto_id, subassunto_id }
            });
    
            if (existente) {
                return res.status(400).json({ erro: 'Essa associação já existe' });
            }
    
            // Cria a associação
            await assunto.addSubassunto(subassunto);
            res.status(201).json({ mensagem: 'Associação criada com sucesso' });
    
        } catch (error) {
            res.status(500).json({ erro: 'Erro ao associar subassunto ao assunto', detalhes: error.message });
        }
    },

    // Desassocia um assunto de um subassunto
    async dissociate(req, res) {
        const { assunto_id, subassunto_id } = req.params;
    
        try {
            const assunto = await Assunto.findByPk(assunto_id);
            const subassunto = await Subassunto.findByPk(subassunto_id);
    
            if (!assunto || !subassunto) {
                return res.status(404).json({ erro: 'Assunto ou Subassunto não encontrado' });
            }
    
            const existente = await AssuntoSubassunto.findOne({
                where: { assunto_id, subassunto_id }
            });
    
            if (!existente) {
                return res.status(404).json({ erro: 'Associação não encontrada' });
            }
    
            await assunto.removeSubassunto(subassunto);
            res.status(200).json({ mensagem: 'Subassunto desassociado do assunto' });
    
        } catch (error) {
            res.status(500).json({ erro: 'Erro ao desassociar subassunto do assunto', detalhes: error.message });
        }
    },
    
    // Ver todos os subassuntos de um assunto
    async seeSubassuntos(req, res) {
        const { assunto_id } = req.params;
    
        try {
            const assunto = await Assunto.findByPk(assunto_id, {
                include: {
                    model: Subassunto,
                    as: "subassuntos",
                    attributes: ['id', 'nome'],
                    through: { attributes: [] }
                }
            });
    
            if (!assunto) {
                return res.status(404).json({ erro: 'Assunto não encontrado' });
            }
    
            res.status(200).json(assunto.subassuntos);
        } catch (error) {
            res.status(500).json({ erro: 'Erro ao buscar subassuntos do assunto', detalhes: error.message });
        }
    },
    
    // Verificar se associação entre assunto e subassunto existe
    // async checkAssociation(req, res) {
    //     const { assunto_id, subassunto_id } = req.params;
    
    //     try {
    //         const associacao = await AssuntoSubassunto.findOne({
    //             where: { assunto_id, subassunto_id }
    //         });
    
    //         if (!associacao) {
    //             return res.status(404).json({ erro: 'Associação não encontrada' });
    //         }
    
    //         return res.status(200).json(associacao);
    //     } catch (error) {
    //         res.status(500).json({ erro: 'Erro ao verificar associação', detalhes: error.message });
    //     }
    // },
    
    // Lista todas as associações entre assunto e subassunto
    async listAllAssociations(req, res) {
        try {
            const associacoes = await AssuntoSubassunto.findAll();
            return res.status(200).json(associacoes);
        } catch (error) {
            res.status(500).json({ erro: 'Erro ao listar associações', detalhes: error.message });
        }
    }    
};
