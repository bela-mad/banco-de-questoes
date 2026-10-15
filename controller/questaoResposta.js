const { Questao, QuestaoResposta, Resposta } = require("../models");

module.exports = {
  // Associa uma questão a uma resposta
  async associate(req, res) {
    const { questao_id, resposta_id } = req.params;

    try {
      const questao = await Questao.findByPk(questao_id);
      const resposta = await Resposta.findByPk(resposta_id);

      if (!questao || !resposta) {
        return res
          .status(404)
          .json({ erro: "Questão ou Resposta não encontrado" });
      }

      // Verifica se a associação já existe
      const existente = await QuestaoResposta.findOne({
        where: { questao_id, resposta_id },
      });

      if (existente) {
        return res.status(400).json({ erro: "Essa associação já existe" });
      }

      // Cria a associação
      await QuestaoResposta.create({
        questao_id,
        resposta_id,
      });

      res.status(201).json({ mensagem: "Associação criada com sucesso" });
    } catch (error) {
      res
        .status(500)
        .json({
          erro: "Erro ao associar resposta à questão",
          detalhes: error.message,
        });
    }
  },

  // Desassocia uma questão de uma resposta
  async dissociate(req, res) {
    const { questao_id, resposta_id } = req.params;

    try {
      const questao = await Questao.findByPk(questao_id);
      const resposta = await Resposta.findByPk(resposta_id);

      if (!questao || !resposta) {
        return res
          .status(404)
          .json({ erro: "Questão ou Resposta não encontrado" });
      }

      const existente = await QuestaoResposta.findOne({
        where: { questao_id, resposta_id },
      });

      if (!existente) {
        return res.status(404).json({ erro: "Associação não encontrada" });
      }

      await questao.removeResposta(resposta);
      res.status(200).json({ mensagem: "Resposta desassociada da questão" });
    } catch (error) {
      res
        .status(500)
        .json({
          erro: "Erro ao desassociar resposta da questão",
          detalhes: error.message,
        });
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
          attributes: ["id", "tipo_resposta"],
        },
      });

      if (!questao || questao.status !== 'aprovada' || !questao.ativo) {
        return res.status(404).json({ erro: "Questão não encontrada" });
      }

      const questaoFormatada = {
        id: questao.id,
        tipo_resposta: questao.tipo_resposta,
        nivel_dificuldade: questao.nivel_dificuldade,
        respostas: questao.respostas.map((resp) => ({
          id: resp.id,
          tipo_resposta: resp.tipo_resposta,
        })),
      };

      return res.status(200).json(questaoFormatada);
    } catch (error) {
      return res
        .status(500)
        .json({
          erro: "Erro ao buscar respostas da questão",
          detalhes: error.message,
        });
    }
  },

  // Lista todas as associações entre questão e resposta
  async listAllAssociations(req, res) {
    try {
      const publicas = await Questao.findAll({ attributes: ['id'], where: { status: 'aprovada', ativo: true } });
      const associacoes = await QuestaoResposta.findAll({ where: { questao_id: { [require('sequelize').Op.in]: publicas.map(q => q.id) } } });
      return res.status(200).json(associacoes);
    } catch (error) {
      res
        .status(500)
        .json({ erro: "Erro ao listar associações", detalhes: error.message });
    }
  },
};
