const { Questao, QuestaoResposta, Resposta } = require('../models');

module.exports = {
    // Associa uma questão a uma resposta
    async associate(req, res) {
        const { questao_id, resposta_id } = req.params;
        const { correta } = req.body;
    
        try {
            const questao = await Questao.findByPk(questao_id);
            const resposta = await Resposta.findByPk(resposta_id);
    
            if (!questao || !resposta) {
                return res.status(404).json({ erro: 'Questão ou Resposta não encontrado' });
            }
    
            // Verifica se a associação já existe
            const existente = await QuestaoResposta.findOne({
                where: { questao_id, resposta_id }
            });
    
            if (existente) {
                return res.status(400).json({ erro: 'Essa associação já existe' });
            }
    
            // Cria a associação
            await QuestaoResposta.create({
                questao_id,
                resposta_id,
                correta: correta || false
            });

            res.status(201).json({ mensagem: 'Associação criada com sucesso' });
    
        } catch (error) {
            res.status(500).json({ erro: 'Erro ao associar resposta à questão', detalhes: error.message });
        }
    },

    // Desassocia uma questão de uma resposta
    async dissociate(req, res) {
        const { questao_id, resposta_id } = req.params;
    
        try {
            const questao = await Questao.findByPk(questao_id);
            const resposta = await Resposta.findByPk(resposta_id);
    
            if (!questao || !resposta) {
                return res.status(404).json({ erro: 'Questão ou Resposta não encontrado' });
            }
    
            const existente = await QuestaoResposta.findOne({
                where: { questao_id, resposta_id }
            });
    
            if (!existente) {
                return res.status(404).json({ erro: 'Associação não encontrada' });
            }
    
            await questao.removeResposta(resposta);
            res.status(200).json({ mensagem: 'Resposta desassociada da questão' });
    
        } catch (error) {
            res.status(500).json({ erro: 'Erro ao desassociar resposta da questão', detalhes: error.message });
        }
    },

    // Ver todas as respostas de uma questão
    async seeRespostas(req, res) {
        const { questao_id } = req.params;

        try {
            const questao = await Questao.findByPk(questao_id, {
                include: {
                    model: Resposta,
                    as: "respostas",
                    attributes: ['id', 'texto', 'tipo_resposta'],
                    through: { attributes: ['correta'] }
                }
            });

            const questaoFormatada = {
                id: questao.id,
                enunciado: questao.enunciado,
                tipo_resposta: questao.tipo_resposta,
                nivel_dificuldade: questao.nivel_dificuldade,
                respostas: questao.respostas.map(resp => ({
                    id: resp.id,
                    texto: resp.texto,
                    tipo_resposta: resp.tipo_resposta,
                    correta: resp.QuestaoResposta.correta
                }))
            };

            if (!questao) {
                return res.status(404).json({ erro: 'Questão não encontrada' })
            }

            res.status(200).json(questaoFormatada);
        } catch (error) {
            res.status(500).json({ erro: 'Erro ao buscar respostas da questão', detalhes: error.message });
        }
    },

    // Lista todas as associações entre questão e resposta
    async listAllAssociations(req, res) {
        try {
            const associacoes = await QuestaoResposta.findAll();
            return res.status(200).json(associacoes);
        } catch (error) {
            res.status(500).json({ erro: 'Erro ao listar associações', detalhes: error.message });
        }
    }  
};
