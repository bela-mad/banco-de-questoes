const { Assunto } = require("../models");

module.exports = {
  // Criar um novo assunto
  async create(req, res) {
    try {
      const { nome } = req.body;

      if (typeof nome !== "string" || nome.trim() === "") {
        return res
          .status(400)
          .json({ erro: "O nome do assunto é obrigatório." });
      }

      const novoAssunto = await Assunto.create({ nome: nome.trim() });

      return res.status(201).json(novoAssunto);
    } catch (error) {
      console.error("Erro no create de Assunto:", error);
      return res.status(500).json({
        erro: "Erro interno ao criar o assunto.",
      });
    }
  },

  // Deletar um assunto
  async delete(req, res) {
    try {
      const { id } = req.params;
      const assunto = await Assunto.findByPk(id);

      if (!assunto) {
        return res.status(404).json({ erro: "Assunto não encontrado." });
      }

      await assunto.destroy();

      return res
        .status(200)
        .json({ mensagem: "Assunto deletado com sucesso." });
    } catch (error) {
      console.error("Erro no delete de Assunto:", error);
      return res.status(500).json({
        erro: "Erro interno ao deletar assunto.",
      });
    }
  },

  // Atualizar um assunto
  async update(req, res) {
    try {
      const { id } = req.params;
      const { nome } = req.body;

      if (typeof nome !== "string" || nome.trim() === "") {
        return res
          .status(400)
          .json({ erro: "O novo nome do assunto é obrigatório." });
      }

      const assunto = await Assunto.findByPk(id);

      if (!assunto) {
        return res.status(404).json({ erro: "Assunto não encontrado." });
      }

      await assunto.update({ nome: nome.trim() });

      return res.status(200).json(assunto);
    } catch (error) {
      console.error("Erro no update de Assunto:", error);
      return res.status(500).json({
        erro: "Erro interno ao atualizar o assunto.",
      });
    }
  },

  // Buscar um assunto específico
  async getById(req, res) {
    try {
      const { id } = req.params;
      const assunto = await Assunto.findByPk(id);

      if (!assunto) {
        return res.status(404).json({ erro: "Assunto não encontrado." });
      }

      return res.status(200).json(assunto);
    } catch (error) {
      console.error("Erro no getById de Assunto:", error);
      return res.status(500).json({
        erro: "Erro interno ao buscar assunto.",
      });
    }
  },

  // Ver todos os assuntos
  async getAll(req, res) {
    try {
      const assuntos = await Assunto.findAll({
        order: [["nome", "ASC"]], // organização por ordem alfabética
      });

      return res.status(200).json(assuntos);
    } catch (error) {
      console.error("Erro no getAll de Assunto:", error);
      return res.status(500).json({
        erro: "Erro interno ao buscar assuntos.",
      });
    }
  },
};
