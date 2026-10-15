const { Resposta } = require("../models");

module.exports = {
  // Criar uma nova resposta
  async create(req, res) {
    try {
      const { tipo_resposta } = req.body;
      const tiposValidos = [
        "discursiva",
        "objetiva",
        "multipla_escolha",
        "v_ou_f",
      ];

      if (!tiposValidos.includes(tipo_resposta)) {
        return res
          .status(400)
          .json({
            erro: "O tipo de resposta é obrigatório e deve ser válido.",
          });
      }

      const novaResposta = await Resposta.create({
        tipo_resposta,
      });

      return res.status(201).json(novaResposta);
    } catch (error) {
      console.error("Erro no create de Resposta:", error);
      return res
        .status(500)
        .json({ erro: "Erro interno ao criar a resposta." });
    }
  },

  // Deletar uma resposta
  async delete(req, res) {
    try {
      const { id } = req.params;
      const resposta = await Resposta.findOne({ where: { id }, include: [{ model: require('../models').Questao, as: 'questoes', where: { status: 'aprovada', ativo: true }, required: true }] });

      if (!resposta) {
        return res.status(404).json({ erro: "Resposta não encontrada." });
      }

      await resposta.destroy();
      return res
        .status(200)
        .json({ mensagem: "Resposta deletada com sucesso." });
    } catch (error) {
      console.error("Erro no delete de Resposta:", error);
      return res
        .status(500)
        .json({ erro: "Erro interno ao deletar resposta." });
    }
  },

  // Atualizar uma resposta
  async update(req, res) {
    try {
      const { id } = req.params;
      const { tipo_resposta } = req.body;
      const tiposValidos = [
        "discursiva",
        "objetiva",
        "multipla_escolha",
        "v_ou_f",
      ];

      if (
        tipo_resposta !== undefined &&
        !tiposValidos.includes(tipo_resposta)
      ) {
        return res
          .status(400)
          .json({ erro: "O tipo de resposta, se enviado, deve ser válido." });
      }

      const resposta = await Resposta.findOne({ where: { id }, include: [{ model: require('../models').Questao, as: 'questoes', where: { status: 'aprovada', ativo: true }, required: true }] });
      if (!resposta) {
        return res.status(404).json({ erro: "Resposta não encontrada." });
      }

      await resposta.update({
        tipo_resposta: tipo_resposta ?? resposta.tipo_resposta,
      });

      return res.status(200).json(resposta);
    } catch (error) {
      console.error("Erro no update de Resposta:", error);
      return res
        .status(500)
        .json({ erro: "Erro interno ao atualizar a resposta." });
    }
  },

  // Buscar uma resposta específica
  async getById(req, res) {
    try {
      const { id } = req.params;
      const resposta = await Resposta.findOne({ where: { id }, include: [{ model: require('../models').Questao, as: 'questoes', where: { status: 'aprovada', ativo: true }, required: true }] });

      if (!resposta) {
        return res.status(404).json({ erro: "Resposta não encontrada." });
      }

      return res.status(200).json(resposta);
    } catch (error) {
      console.error("Erro no getById de Resposta:", error);
      return res.status(500).json({ erro: "Erro interno ao buscar resposta." });
    }
  },

  // Buscar todas as respostas
  async getAll(req, res) {
    try {
      const respostas = await Resposta.findAll({ include: [{ model: require('../models').Questao, as: 'questoes', where: { status: 'aprovada', ativo: true }, required: true }] });
      return res.status(200).json(respostas);
    } catch (error) {
      console.error("Erro no getAll de Resposta:", error);
      return res
        .status(500)
        .json({ erro: "Erro interno ao buscar respostas." });
    }
  },
};
