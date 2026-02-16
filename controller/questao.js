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
            respostas
        } = req.body;

        try {
            const novaQuestao = await sequelize.transaction(async (t) => {
                const questao = await Questao.create({
                    tipo_resposta,
                    nivel_dificuldade,
                    fonte: fonte || null,
                }, { transaction: t });

                // Cria os conteúdos da questão (texto e imagens)
                if (conteudos && Array.isArray(conteudos)) {
                    for (const conteudo of conteudos) {
                        await ConteudoQuestao.create({
                            questao_id: questao.id,
                            tipo_conteudo: conteudo.tipo_conteudo,
                            texto: conteudo.texto || null,
                            descricao: conteudo.descricao || null,
                            caminho: conteudo.caminho || null,
                            hash: conteudo.hash || null,
                            tamanho: conteudo.tamanho || null,
                            ordem: conteudo.ordem
                        }, { transaction: t });
                    }
                }

                // Associa assuntos (se existirem)
                if (assuntos && Array.isArray(assuntos) && assuntos.length > 0) {
                    await questao.setAssuntos(assuntos, { transaction: t });
                }

                // Associa subassuntos (se existirem)
                if (subassuntos && Array.isArray(subassuntos) && subassuntos.length > 0) {
                    await questao.setSubassuntos(subassuntos, { transaction: t });
                }

                // Cria respostas e associa via QuestaoResposta e ConteudoResposta (se existirem) 
                if (respostas && Array.isArray(respostas)) {
                    for (const r of respostas) {
                        const resposta = await Resposta.create({
                            tipo_resposta: r.tipo_resposta
                        }, { transaction: t });

                        await QuestaoResposta.create({
                            questao_id: questao.id,
                            resposta_id: resposta.id
                        }, { transaction: t });

                        if (r.conteudos && Array.isArray(r.conteudos)) {
                            for (const conteudo of r.conteudos) {
                                await ConteudoResposta.create({
                                    resposta_id: resposta.id,
                                    tipo_conteudo: conteudo.tipo_conteudo,
                                    texto: conteudo.texto || null,
                                    descricao: conteudo.descricao || null,
                                    caminho: conteudo.caminho || null,
                                    hash: conteudo.hash || null,
                                    tamanho: conteudo.tamanho || null,
                                    ordem: conteudo.ordem
                                }, { transaction: t });
                            }
                        }
                    }
                }

                return questao;
            });

            res.status(201).json({ mensagem: "Questão criada com sucesso", questao: novaQuestao });

        } catch (error) {
            console.error(error.message);
            res.status(500).json({ erro: "Erro ao criar questão" });
        }
    },

    // Deleta uma questão
    async delete(req, res) {
        const { id } = req.params;

        try {
            const questao = await Questao.findByPk(id);

            if (!questao) {
                return res.status(404).json({ erro: 'Questão não encontrada' });
            }

            await sequelize.transaction(async (t) => {

                // Remove conteúdos da questão
                await ConteudoQuestao.destroy({
                    where: { questao_id: id },
                    transaction: t
                });

                // Remove associações de assuntos
                await questao.setAssuntos([], { transaction: t });

                // Remove associações de subassuntos
                await questao.setSubassuntos([], { transaction: t });

                // Remove respostas vinculadas
                const questaoRespostas = await QuestaoResposta.findAll({
                    where: { questao_id: id },
                    transaction: t
                });

                for (const qr of questaoRespostas) {
                    await ConteudoResposta.destroy({
                        where: { resposta_id: qr.resposta_id },
                        transaction: t
                    });

                    await Resposta.destroy({
                        where: { id: qr.resposta_id },
                        transaction: t
                    });
                }

                // Remove as associações de respostas
                await QuestaoResposta.destroy({
                    where: { questao_id: id },
                    transaction: t
                });

                // Por fim, remove a questão
                await questao.destroy({ transaction: t });
            });

            return res.status(200).json({ mensagem: 'Questão deletada com sucesso!' });
        } catch (error) {
            return res.status(500).json({ erro: 'Erro ao deletar a questão', detalhes: error.message });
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
            respostas
        } = req.body;

        try {
            const questao = await Questao.findByPk(id);

            if (!questao) {
                return res.status(404).json({ erro: 'Questão não encontrada' });
            }

            await sequelize.transaction(async (t) => {
                await questao.update({
                    tipo_resposta,
                    nivel_dificuldade,
                    fonte: fonte || null
                }, { transaction: t });

                // Atualiza conteúdos da questão
                if (conteudos && Array.isArray(conteudos)) {
                    // Remove conteúdos antigos
                    await ConteudoQuestao.destroy({
                        where: { questao_id: id },
                        transaction: t
                    });

                    // Cria novos conteúdos
                    for (const c of conteudos) {
                        await ConteudoQuestao.create({
                            questao_id: id,
                            tipo_conteudo: c.tipo_conteudo,
                            texto: c.texto || null,
                            descricao: c.descricao || null,
                            caminho: c.caminho || null,
                            hash: c.hash || null,
                            tamanho: c.tamanho || null,
                            ordem: c.ordem
                        }, { transaction: t });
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
                        transaction: t
                    });

                    for (const qr of questaoRespostas) {
                        await ConteudoResposta.destroy({
                            where: { resposta_id: qr.resposta_id },
                            transaction: t
                        });

                        await Resposta.destroy({
                            where: { id: qr.resposta_id },
                            transaction: t
                        });
                    }

                    await QuestaoResposta.destroy({
                        where: { questao_id: id },
                        transaction: t
                    });

                    // Cria novas respostas
                    for (const r of respostas) {
                        const novaResposta = await Resposta.create({
                            tipo_resposta: r.tipo_resposta
                        }, { transaction: t });

                        if (r.conteudos && Array.isArray(r.conteudos)) {
                            for (const cr of r.conteudos) {
                                await ConteudoResposta.create({
                                    resposta_id: novaResposta.id,
                                    tipo_conteudo: cr.tipo_conteudo,
                                    texto: cr.texto || null,
                                    descricao: cr.descricao || null,
                                    caminho: cr.caminho || null,
                                    hash: cr.hash || null,
                                    tamanho: cr.tamanho || null,
                                    ordem: cr.ordem
                                }, { transaction: t });
                            }
                        }

                        await QuestaoResposta.create({
                            questao_id: id,
                            resposta_id: novaResposta.id
                        }, { transaction: t });
                    }
                }
            });

            return res.status(200).json({ mensagem: "Questão atualizada com sucesso!", questao });
        } catch (error) {
            return res.status(500).json({ erro: 'Erro ao atualizar a questão', detalhes: error.message });
        }
    },

    // Busca questões aleatórias 
    async selectRandom(req, res) {
        try {
            const filtros = req.body;
            const questoes = await questaoService.selectRandomQuestions(filtros);
            // console.log(JSON.stringify(questoes, null, 2));

            res.status(200).json(questoes);
        } catch (error) {
            console.error("Erro ao selecionar questões aleatórias:", error);
            res.status(500).json({ erro: "Erro ao buscar questões aleatórias" });
        }
    },

    // Busca todas as questões sem respostas
    async getAll(req, res) {
        try {
            const questoes = await Questao.findAll({
                attributes: ['id', 'tipo_resposta', 'nivel_dificuldade', 'fonte'],
                include: [
                    {
                        model: ConteudoQuestao,
                        as: "conteudos_questoes",
                        attributes: ['id', 'tipo_conteudo', 'texto', 'descricao', 'caminho', 'hash', 'tamanho', 'ordem'],
                        separate: true,
                        order: [['ordem', 'ASC']]
                    }
                ]
            });

            return res.status(200).json(questoes);
        } catch (error) {
            console.error(error.message);
            return res.status(500).json({ erro: "Erro ao buscar questões", detalhes: error.message });
        }
    },

    // Busca todas as questões com respostas
    async getAllWithAnswers(req, res) {
        try {
            const questoes = await Questao.findAll({
                attributes: ['id', 'tipo_resposta', 'nivel_dificuldade', 'fonte'],
                include: [
                    {
                        model: ConteudoQuestao,
                        as: "conteudos_questoes",
                        attributes: ['id', 'tipo_conteudo', 'texto', 'descricao', 'caminho', 'hash', 'tamanho', 'ordem'],
                        separate: true,
                        order: [['ordem', 'ASC']]
                    },
                    {
                        model: Resposta,
                        as: "respostas",
                        attributes: ['id', 'tipo_resposta'],
                        // through: {
                        //     attributes: ['correta']
                        // },
                        include: [
                            {
                                model: ConteudoResposta,
                                as: "conteudos_respostas",
                                attributes: ['id', 'tipo_conteudo', 'texto', 'descricao', 'caminho', 'hash', 'tamanho', 'ordem'],
                                separate: true,
                                order: [['ordem', 'ASC']]
                            }
                        ]
                    }
                ]
            });

            return res.status(200).json(questoes);
        } catch (error) {
            console.error(error.message);
            return res.status(500).json({ erro: "Erro ao buscar questões com respostas", detalhes: error.message });
        }
    },

    // Busca todas as respostas de uma questão
    async getByIdWithAnswers(req, res) {
        const questao_id = req.params.id;

        try {
            const questao = await Questao.findByPk(questao_id, {
                attributes: ['id', 'tipo_resposta', 'nivel_dificuldade', 'fonte'],
                include: [
                    {
                        model: ConteudoQuestao,
                        as: "conteudos_questoes",
                        attributes: ['id', 'tipo_conteudo', 'texto', 'descricao', 'caminho', 'hash', 'tamanho', 'ordem'],
                        separate: true,
                        order: [['ordem', 'ASC']]
                    },
                    {
                        model: Resposta,
                        as: "respostas",
                        attributes: ['id', 'tipo_resposta'],
                        // through: {
                        //     attributes: ['correta']
                        // },
                        include: [
                            {
                                model: ConteudoResposta,
                                as: "conteudos_respostas",
                                attributes: ['id', 'tipo_conteudo', 'texto', 'descricao', 'caminho', 'hash', 'tamanho', 'ordem'],
                                separate: true,
                                order: [['ordem', 'ASC']]
                            }
                        ]
                    }]
            });

            if (!questao) {
                return res.status(404).json({ mensagem: 'Questão não encontrada' });
            }

            res.json({
                questao_id: questao.id,
                tipo_resposta: questao.tipo_resposta,
                nivel_dificuldade: questao.nivel_dificuldade,
                fonte: questao.fonte,
                conteudos: questao.conteudos_questoes.map(conteudo => ({
                    id: conteudo.id,
                    tipo_conteudo: conteudo.tipo_conteudo,
                    texto: conteudo.texto,
                    descricao: conteudo.descricao,
                    caminho: conteudo.caminho,
                    hash: conteudo.hash,
                    tamanho: conteudo.tamanho,
                    ordem: conteudo.ordem
                })),
                respostas: questao.respostas.map(resposta => ({
                    id: resposta.id,
                    tipo_resposta: resposta.tipo_resposta,
                    conteudos: resposta.conteudos_respostas.map(conteudo => ({
                        id: conteudo.id,
                        tipo_conteudo: conteudo.tipo_conteudo,
                        texto: conteudo.texto,
                        descricao: conteudo.descricao,
                        caminho: conteudo.caminho,
                        hash: conteudo.hash,
                        tamanho: conteudo.tamanho,
                        ordem: conteudo.ordem
                    }))
                }))
            });

        } catch (error) {
            console.error(error.message);
            res.status(500).json({ erro: 'Erro ao buscar questões com respostas' });
        }
    },

    async getQuestoesCount(req, res) {
        try {
            const total = await questaoService.countQuestions(req.body);
            res.json({ total });
        } catch (error) {
            console.error('Erro ao contar questões:', error);
            res.status(500).json({
                error: 'Erro ao contar questões',
                details: error.message
            });
        }
    }
};
