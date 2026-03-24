const { Assunto, AssuntoSubassunto, Subassunto } = require("../models");

module.exports = {
  // Associa um assunto a um subassunto
  async associate(req, res) {
    try {
      const { assunto_id, subassunto_id } = req.params;

      const assunto = await Assunto.findByPk(assunto_id);
      const subassunto = await Subassunto.findByPk(subassunto_id);

      if (!assunto || !subassunto) {
        return res
          .status(404)
          .json({ erro: "Assunto ou Subassunto não encontrado" });
      }

      // Verifica se a associação já existe, para evitar duplicatas
      const existente = await AssuntoSubassunto.findOne({
        where: { assunto_id, subassunto_id },
      });

      if (existente) {
        return res.status(400).json({ erro: "Essa associação já existe" });
      }

      await assunto.addSubassunto(subassunto);
      return res
        .status(201)
        .json({ mensagem: "Associação criada com sucesso" });
    } catch (error) {
      console.error("Erro ao associar Assunto-Subassunto:", error);
      return res
        .status(500)
        .json({ erro: "Erro interno ao realizar associação" });
    }
  },

  // Desfaz uma associação entre um assunto e um subassunto
  async dissociate(req, res) {
    try {
      const { assunto_id, subassunto_id } = req.params;

      const assunto = await Assunto.findByPk(assunto_id);
      const subassunto = await Subassunto.findByPk(subassunto_id);

      if (!assunto || !subassunto) {
        return res
          .status(404)
          .json({ erro: "Assunto ou Subassunto não encontrado" });
      }

      const existente = await AssuntoSubassunto.findOne({
        where: { assunto_id, subassunto_id },
      });

      if (!existente) {
        return res.status(404).json({ erro: "Associação não encontrada" });
      }

      await assunto.removeSubassunto(subassunto);
      return res
        .status(200)
        .json({ mensagem: "Subassunto desassociado do assunto" });
    } catch (error) {
      console.error("Erro ao desassociar Assunto-Subassunto:", error);
      return res
        .status(500)
        .json({ erro: "Erro interno ao remover associação" });
    }
  },

  // Ver todos os subassuntos de um assunto específico
  async seeSubassuntos(req, res) {
    try {
      const { assunto_id } = req.params;

      const assunto = await Assunto.findByPk(assunto_id, {
        include: {
          model: Subassunto,
          as: "subassuntos",
          attributes: ["id", "nome"],
          through: { attributes: [] },
        },
      });

      if (!assunto) {
        return res.status(404).json({ erro: "Assunto não encontrado" });
      }

      return res.status(200).json(assunto.subassuntos);
    } catch (error) {
      console.error("Erro ao buscar subassuntos do assunto:", error);
      return res
        .status(500)
        .json({ erro: "Erro interno ao buscar subassuntos vinculados" });
    }
  },

  // Lista todas as associações entre assunto e subassunto
  async listAllAssociations(req, res) {
    try {
      const associacoes = await AssuntoSubassunto.findAll();
      return res.status(200).json(associacoes);
    } catch (error) {
      console.error("Erro ao listar associações:", error);
      return res
        .status(500)
        .json({ erro: "Erro interno ao listar associações" });
    }
  },
};
