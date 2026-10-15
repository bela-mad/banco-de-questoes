const {
  Questao,
  QuestaoSubassunto,
  Subassunto,
  QuestaoAssunto,
} = require("../models");

module.exports = {
  // Associa uma questão a um subassunto
  async associate(req, res) {
    const { questao_id, subassunto_id } = req.params;

    try {
      const questao = await Questao.findByPk(questao_id);
      const subassunto = await Subassunto.findByPk(subassunto_id);

      if (!questao || !subassunto) {
        return res
          .status(404)
          .json({ erro: "Questão ou Subassunto não encontrado" });
      }

      // Verifica se a associação já existe
      const existente = await QuestaoSubassunto.findOne({
        where: { questao_id, subassunto_id },
      });

      if (existente) {
        return res.status(400).json({ erro: "Essa associação já existe" });
      }

      // Cria a associação
      await questao.addSubassunto(subassunto);
      res.status(201).json({ mensagem: "Associação criada com sucesso" });
    } catch (error) {
      res
        .status(500)
        .json({
          erro: "Erro ao associar subassunto à questão",
          detalhes: error.message,
        });
    }
  },

  // Desassocia uma questão de um subassunto
  async dissociate(req, res) {
    const { questao_id, subassunto_id } = req.params;

    try {
      const questao = await Questao.findByPk(questao_id);
      const subassunto = await Subassunto.findByPk(subassunto_id);

      if (!questao || !subassunto) {
        return res
          .status(404)
          .json({ erro: "Questão ou Subassunto não encontrado" });
      }

      const existente = await QuestaoSubassunto.findOne({
        where: { questao_id, subassunto_id },
      });

      if (!existente) {
        return res.status(404).json({ erro: "Associação não encontrada" });
      }

      await questao.removeSubassunto(subassunto);
      res.status(200).json({ mensagem: "Subassunto desassociado da questão" });
    } catch (error) {
      res
        .status(500)
        .json({
          erro: "Erro ao desassociar subassunto de questão",
          detalhes: error.message,
        });
    }
  },

  // Ver todos os subassuntos de uma questão
  async seeSubassuntos(req, res) {
    const { questao_id } = req.params;

    try {
      const questao = await Questao.findByPk(questao_id, {
        include: {
          model: Subassunto,
          as: "subassuntos",
          attributes: ["id", "nome"],
          through: { attributes: [] },
        },
      });

      if (!questao || questao.status !== 'aprovada' || !questao.ativo) {
        return res.status(404).json({ erro: "Questão não encontrada" });
      }

      res.status(200).json(questao.subassuntos);
    } catch (error) {
      res
        .status(500)
        .json({
          erro: "Erro ao buscar subassuntos da questão",
          detalhes: error.message,
        });
    }
  },

  // Lista todas as associações entre questão e subassunto
  async listAllAssociations(req, res) {
    try {
      const publicas = await Questao.findAll({ attributes: ['id'], where: { status: 'aprovada', ativo: true } });
      const associacoes = await QuestaoSubassunto.findAll({ where: { questao_id: { [require('sequelize').Op.in]: publicas.map(q => q.id) } } });
      return res.status(200).json(associacoes);
    } catch (error) {
      res
        .status(500)
        .json({ erro: "Erro ao listar associações", detalhes: error.message });
    }
  },
};
