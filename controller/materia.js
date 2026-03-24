const { Materia } = require("../models");

module.exports = {
  // Criar uma nova matéria
  async create(req, res) {
    try {
      const { nome } = req.body;

      if (typeof nome !== "string" || nome.trim() === "") {
        return res
          .status(400)
          .json({ erro: "O nome da matéria é obrigatório." });
      }

      const novaMateria = await Materia.create({ nome: nome.trim() });

      return res.status(201).json(novaMateria);
    } catch (error) {
      console.error("Erro no create de Materia:", error);
      return res.status(500).json({
        erro: "Erro interno ao criar a matéria.",
      });
    }
  },

  // Deletar uma matéria
  async delete(req, res) {
    try {
      const { id } = req.params;
      const materia = await Materia.findByPk(id);

      if (!materia) {
        return res.status(404).json({ erro: "Matéria não encontrada" });
      }
      await materia.destroy();

      return res.status(200).json({ mensagem: "Matéria deletada com sucesso" });
    } catch (error) {
      console.error("Erro no delete de Materia:", error);
      return res.status(500).json({
        erro: "Erro interno ao deletar matéria.",
      });
    }
  },

  // Atualizar uma matéria
  async update(req, res) {
    try {
      const { id } = req.params;
      const { nome } = req.body;

      if (typeof nome !== "string" || nome.trim() === "") {
        return res
          .status(400)
          .json({ erro: "O novo nome da matéria é obrigatório." });
      }

      const materia = await Materia.findByPk(id);

      if (!materia) {
        return res.status(404).json({ erro: "Matéria não encontrada" });
      }
      await materia.update({ nome: nome.trim() });
      return res.status(200).json(materia);
    } catch (error) {
      console.error("Erro no update de Materia:", error);
      return res.status(500).json({
        erro: "Erro interno ao atualizar a matéria.",
      });
    }
  },

  // Buscar uma  matéria específica
  async getById(req, res) {
    try {
      const { id } = req.params;
      const materia = await Materia.findByPk(id);

      if (!materia) {
        return res.status(404).json({ erro: "Matéria não encontrada" });
      }

      return res.status(200).json(materia);
    } catch (error) {
      console.error("Erro no getById de Materia:", error);
      return res.status(500).json({
        erro: "Erro interno ao buscar matéria.",
      });
    }
  },

  // Buscar todas as matérias
  async getAll(req, res) {
    try {
      const materias = await Materia.findAll({
        order: [["nome", "ASC"]], // organização por ordem alfabética
      });

      return res.status(200).json(materias);
    } catch (error) {
      console.error("Erro no getAll de Materia:", error);
      return res.status(500).json({
        erro: "Erro interno ao buscar matérias.",
      });
    }
  },
};
