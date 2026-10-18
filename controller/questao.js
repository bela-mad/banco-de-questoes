const { Questao, QuestaoResposta, ConteudoQuestao, ConteudoResposta, Resposta, sequelize } = require('../models');
const questaoService = require('../services/questaoService');

module.exports = {
  // Cria uma nova questão
  async create(req, res) {
    const {
      tipo_resposta,
      nivel_dificuldade,
      fonte,
      conteudos,
      assuntos,
      subassuntos,
      respostas,
    } = req.body;

    try {
      if (typeof fonte !== "string" || !fonte.trim()) {
        return res.status(400).json({ erro: "A fonte é obrigatória." });
      }

      const novaQuestao = await sequelize.transaction(async (t) => {
        const questao = await Questao.create(
          {
            tipo_resposta,
            nivel_dificuldade,
            fonte: fonte.trim(),
          },
          { transaction: t },
        );

        // Cria os conteúdos da questão (texto e imagens)
        if (conteudos && Array.isArray(conteudos)) {
          for (const c of conteudos) {
            await ConteudoQuestao.create(
              {
                questao_id: questao.id,
                tipo_conteudo: c.tipo_conteudo,
                texto: c.texto ? c.texto.trim() : null,
                descricao: c.descricao || null,
                caminho: c.caminho || null,
                hash: c.hash || null,
                tamanho: c.tamanho || null,
                ordem: c.ordem,
              },
              { transaction: t },
            );
          }
        }

        // Associa assuntos (se existirem)
        if (assuntos && Array.isArray(assuntos) && assuntos.length > 0) {
          await questao.setAssuntos(assuntos, { transaction: t });
        }

        // Associa subassuntos (se existirem)
        if (
          subassuntos &&
          Array.isArray(subassuntos) &&
          subassuntos.length > 0
        ) {
          await questao.setSubassuntos(subassuntos, { transaction: t });
        }

        // Cria respostas e associa via QuestaoResposta e ConteudoResposta (se existirem)
        if (respostas && Array.isArray(respostas)) {
          for (const r of respostas) {
            const resposta = await Resposta.create(
              {
                tipo_resposta: r.tipo_resposta,
              },
              { transaction: t },
            );

            await QuestaoResposta.create(
              {
                questao_id: questao.id,
                resposta_id: resposta.id,
              },
              { transaction: t },
            );

            if (r.conteudos && Array.isArray(r.conteudos)) {
              for (const cr of r.conteudos) {
                await ConteudoResposta.create(
                  {
                    resposta_id: resposta.id,
                    tipo_conteudo: cr.tipo_conteudo,
                    texto: cr.texto ? cr.texto.trim() : null,
                    descricao: cr.descricao || null,
                    caminho: cr.caminho || null,
                    hash: cr.hash || null,
                    tamanho: cr.tamanho || null,
                    ordem: cr.ordem,
                  },
                  { transaction: t },
                );
              }
            }
          }
        }
        return questao;
      });

      res
        .status(201)
        .json({ mensagem: "Questão criada com sucesso", questao: novaQuestao });
    } catch (error) {
      console.error("Erro no create de Questao:", error.message);
      return res.status(500).json({ erro: "Erro interno ao criar questão." });
    }
  },

  // Deleta uma questão
  async delete(req, res) {
    try {
      const { id } = req.params;
      const questao = await Questao.findByPk(id);

      if (!questao)
        return res.status(404).json({ erro: "Questão não encontrada" });

      await sequelize.transaction(async (t) => {
        // Remove conteúdos e associações
        await ConteudoQuestao.destroy({
          where: { questao_id: id },
          transaction: t,
        });
        await questao.setAssuntos([], { transaction: t });
        await questao.setSubassuntos([], { transaction: t });

        // Busca e limpa respostas vinculadas
        const questaoRespostas = await QuestaoResposta.findAll({
          where: { questao_id: id },
          transaction: t,
        });
        for (const qr of questaoRespostas) {
          await ConteudoResposta.destroy({
            where: { resposta_id: qr.resposta_id },
            transaction: t,
          });
          await Resposta.destroy({
            where: { id: qr.resposta_id },
            transaction: t,
          });
        }

        await QuestaoResposta.destroy({
          where: { questao_id: id },
          transaction: t,
        });
        await questao.destroy({ transaction: t });
      });

      return res
        .status(200)
        .json({ mensagem: "Questão deletada com sucesso!" });
    } catch (error) {
      console.error("Erro no delete de Questao:", error);
      return res.status(500).json({ erro: "Erro interno ao deletar questão" });
    }
  },

  // Atualiza uma questão
  async update(req, res) {
    const { id } = req.params;
    const {
      tipo_resposta,
      nivel_dificuldade,
      fonte,
      conteudos,
      assuntos,
      subassuntos,
      respostas,
    } = req.body;

    try {
      if (typeof fonte !== "string" || !fonte.trim()) {
        return res.status(400).json({ erro: "A fonte é obrigatória." });
      }

      const questao = await Questao.findByPk(id);

      if (!questao) {
        return res.status(404).json({ erro: "Questão não encontrada" });
      }

      await sequelize.transaction(async (t) => {
        await questao.update(
          {
            tipo_resposta,
            nivel_dificuldade,
            fonte: fonte.trim(),
          },
          { transaction: t },
        );

        // Atualiza conteúdos da questão
        if (conteudos && Array.isArray(conteudos)) {
          // Remove conteúdos antigos
          await ConteudoQuestao.destroy({
            where: { questao_id: id },
            transaction: t,
          });

          // Cria novos conteúdos
          for (const c of conteudos) {
            await ConteudoQuestao.create(
              {
                questao_id: id,
                tipo_conteudo: c.tipo_conteudo,
                texto: c.texto || null,
                descricao: c.descricao || null,
                caminho: c.caminho || null,
                hash: c.hash || null,
                tamanho: c.tamanho || null,
                ordem: c.ordem,
              },
              { transaction: t },
            );
          }
        }

        // Atualiza os assuntos
        if (assuntos && Array.isArray(assuntos)) {
          await questao.setAssuntos(assuntos, { transaction: t });
        }

        // Atualiza os subassuntos
        if (subassuntos && Array.isArray(subassuntos)) {
          await questao.setSubassuntos(subassuntos, { transaction: t });
        }

        // Atualiza as respostas
        if (respostas && Array.isArray(respostas)) {
          // Remove respostas antigas
          const questaoRespostas = await QuestaoResposta.findAll({
            where: { questao_id: id },
            transaction: t,
          });

          for (const qr of questaoRespostas) {
            await ConteudoResposta.destroy({
              where: { resposta_id: qr.resposta_id },
              transaction: t,
            });

            await Resposta.destroy({
              where: { id: qr.resposta_id },
              transaction: t,
            });
          }

          await QuestaoResposta.destroy({
            where: { questao_id: id },
            transaction: t,
          });

          // Cria novas respostas
          for (const r of respostas) {
            const novaResposta = await Resposta.create(
              {
                tipo_resposta: r.tipo_resposta,
              },
              { transaction: t },
            );

            if (r.conteudos && Array.isArray(r.conteudos)) {
              for (const cr of r.conteudos) {
                await ConteudoResposta.create(
                  {
                    resposta_id: novaResposta.id,
                    tipo_conteudo: cr.tipo_conteudo,
                    texto: cr.texto || null,
                    descricao: cr.descricao || null,
                    caminho: cr.caminho || null,
                    hash: cr.hash || null,
                    tamanho: cr.tamanho || null,
                    ordem: cr.ordem,
                  },
                  { transaction: t },
                );
              }
            }

            await QuestaoResposta.create(
              {
                questao_id: id,
                resposta_id: novaResposta.id,
              },
              { transaction: t },
            );
          }
        }
      });

      return res
        .status(200)
        .json({ mensagem: "Questão atualizada com sucesso!" });
    } catch (error) {
      return res
        .status(500)
        .json({ erro: "Erro ao atualizar a questão", detalhes: error.message });
    }
  },

  // Busca questões aleatórias
  async selectRandom(req, res) {
    try {
      const filtros = req.body;
      const questoes = await questaoService.selectRandomQuestions(filtros);

      res.status(200).json(questoes);
    } catch (error) {
      console.error("Erro ao selecionar questões aleatórias:", error);
      res.status(error.status || 500).json({ erro: error.status === 400 ? error.message : "Erro ao buscar questões aleatórias" });
    }
  },

  // Busca todas as questões sem respostas
  async getAll(req, res) {
    try {
      const questoes = await Questao.findAll({
        where: { status: 'aprovada', ativo: true },
        attributes: ["id", "tipo_resposta", "nivel_dificuldade", "fonte"],
        include: [
          {
            model: ConteudoQuestao,
            as: "conteudos_questoes",
            attributes: [
              "id",
              "tipo_conteudo",
              "texto",
              "descricao",
              "caminho",
              "hash",
              "tamanho",
              "ordem",
            ],
            separate: true,
            order: [["ordem", "ASC"]],
          },
        ],
      });

      return res.status(200).json(questoes);
    } catch (error) {
      console.error(error.message);
      return res
        .status(500)
        .json({ erro: "Erro ao buscar questões", detalhes: error.message });
    }
  },

  // Busca todas as questões com respostas
  async getAllWithAnswers(req, res) {
    try {
      const questoes = await Questao.findAll({
        where: { status: 'aprovada', ativo: true },
        attributes: ["id", "tipo_resposta", "nivel_dificuldade", "fonte"],
        include: [
          {
            model: ConteudoQuestao,
            as: "conteudos_questoes",
            attributes: [
              "id",
              "tipo_conteudo",
              "texto",
              "descricao",
              "caminho",
              "hash",
              "tamanho",
              "ordem",
            ],
            separate: true,
            order: [["ordem", "ASC"]],
          },
          {
            model: Resposta,
            as: "respostas",
            attributes: ["id", "tipo_resposta"],
            // through: {
            //     attributes: ['correta']
            // },
            include: [
              {
                model: ConteudoResposta,
                as: "conteudos_respostas",
                attributes: [
                  "id",
                  "tipo_conteudo",
                  "texto",
                  "descricao",
                  "caminho",
                  "hash",
                  "tamanho",
                  "ordem",
                ],
                separate: true,
                order: [["ordem", "ASC"]],
              },
            ],
          },
        ],
      });

      return res.status(200).json(questoes);
    } catch (error) {
      console.error(error.message);
      return res
        .status(500)
        .json({
          erro: "Erro ao buscar questões com respostas",
          detalhes: error.message,
        });
    }
  },

  // Busca todas as respostas de uma questão
  async getByIdWithAnswers(req, res) {
    const questao_id = req.params.id;

    try {
      const questao = await Questao.findByPk(questao_id, {
        attributes: ["id", "tipo_resposta", "nivel_dificuldade", "fonte", "status", "ativo"],
        include: [
          {
            model: ConteudoQuestao,
            as: "conteudos_questoes",
            attributes: [
              "id",
              "tipo_conteudo",
              "texto",
              "descricao",
              "caminho",
              "hash",
              "tamanho",
              "ordem",
            ],
            separate: true,
            order: [["ordem", "ASC"]],
          },
          {
            model: Resposta,
            as: "respostas",
            attributes: ["id", "tipo_resposta"],
            // through: {
            //     attributes: ['correta']
            // },
            include: [
              {
                model: ConteudoResposta,
                as: "conteudos_respostas",
                attributes: [
                  "id",
                  "tipo_conteudo",
                  "texto",
                  "descricao",
                  "caminho",
                  "hash",
                  "tamanho",
                  "ordem",
                ],
                separate: true,
                order: [["ordem", "ASC"]],
              },
            ],
          },
        ],
      });

      if (!questao || questao.status !== 'aprovada' || !questao.ativo) {
        return res.status(404).json({ mensagem: "Questão não encontrada" });
      }

      res.json({
        questao_id: questao.id,
        tipo_resposta: questao.tipo_resposta,
        nivel_dificuldade: questao.nivel_dificuldade,
        fonte: questao.fonte,
        conteudos: questao.conteudos_questoes.map((conteudo) => ({
          id: conteudo.id,
          tipo_conteudo: conteudo.tipo_conteudo,
          texto: conteudo.texto,
          descricao: conteudo.descricao,
          caminho: conteudo.caminho,
          hash: conteudo.hash,
          tamanho: conteudo.tamanho,
          ordem: conteudo.ordem,
        })),
        respostas: questao.respostas.map((resposta) => ({
          id: resposta.id,
          tipo_resposta: resposta.tipo_resposta,
          conteudos: resposta.conteudos_respostas.map((conteudo) => ({
            id: conteudo.id,
            tipo_conteudo: conteudo.tipo_conteudo,
            texto: conteudo.texto,
            descricao: conteudo.descricao,
            caminho: conteudo.caminho,
            hash: conteudo.hash,
            tamanho: conteudo.tamanho,
            ordem: conteudo.ordem,
          })),
        })),
      });
    } catch (error) {
      console.error(error.message);
      res.status(500).json({ erro: "Erro ao buscar questões com respostas" });
    }
  },

  async getQuestoesCount(req, res) {
    try {
      const total = await questaoService.countQuestions(req.body);
      res.json({ total });
    } catch (error) {
      console.error("Erro ao contar questões:", error);
      res.status(500).json({
        error: "Erro ao contar questões",
        details: error.message,
      });
    }
  },
};
