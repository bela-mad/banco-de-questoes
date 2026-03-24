const { Subassunto } = require("../models");

module.exports = {
  // Criar um novo subassunto
  async create(req, res) {
    try {
      const { nome } = req.body;

      if (typeof nome !== "string" || nome.trim() === "") {
        return res
          .status(400)
          .json({ erro: "O nome do subassunto é obrigatório." });
      }

      const novoSubassunto = await Subassunto.create({ nome: nome.trim() });

      return res.status(201).json(novoSubassunto);
    } catch (error) {
      console.error("Erro no create de Subassunto:", error);
      return res
        .status(500)
        .json({ erro: "Erro interno ao criar o subassunto" });
    }
  },

  // Deletar um subassunto
  async delete(req, res) {
    try {
      const { id } = req.params;
      const subassunto = await Subassunto.findByPk(id);

      if (!subassunto) {
        return res.status(404).json({ erro: "Subassunto não encontrado" });
      }
      await subassunto.destroy();

      return res
        .status(200)
        .json({ mensagem: "Subassunto deletado com sucesso" });
    } catch (error) {
      console.error("Erro no delete de Subassunto:", error);
      return res
        .status(500)
        .json({ erro: "Erro interno ao deletar subassunto" });
    }
  },

  // Atualizar um subassunto
  async update(req, res) {
    try {
      const { id } = req.params;
      const { nome } = req.body;

      if (typeof nome !== "string" || nome.trim() === "") {
        return res
          .status(400)
          .json({ erro: "O novo nome do subassunto é obrigatório." });
      }

      const subassunto = await Subassunto.findByPk(id);

      if (!subassunto) {
        return res.status(404).json({ erro: "Subassunto não encontrado" });
      }
      await subassunto.update({ nome: nome.trim() });

      return res.status(200).json(subassunto);
    } catch (error) {
      console.error("Erro no update de Subassunto:", error);
      return res
        .status(500)
        .json({ erro: "Erro interno ao atualizar o subassunto" });
    }
  },

  // Buscar um subassunto específico
  async getById(req, res) {
    try {
      const { id } = req.params;
      const subassunto = await Subassunto.findByPk(id);

      if (!subassunto) {
        return res.status(404).json({ erro: "Subassunto não encontrado" });
      }

      return res.status(200).json(subassunto);
    } catch (error) {
      console.error("Erro no getById de Subassunto:", error);
      return res
        .status(500)
        .json({ erro: "Erro interno ao buscar subassunto" });
    }
  },

  // Buscar todos os subassuntos
  async getAll(req, res) {
    try {
      const subassuntos = await Subassunto.findAll({
        order: [["nome", "ASC"]], // organização por ordem alfabética
      });
      return res.status(200).json(subassuntos);
    } catch (error) {
      console.error("Erro no getAll de Subassunto:", error);
      return res
        .status(500)
        .json({ erro: "Erro interno ao buscar subassuntos" });
    }
  },
};
