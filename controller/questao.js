const { Questao, Arquivo, QuestaoResposta, QuestaoArquivo, Resposta, sequelize } = require('../models');
const questaoService = require('../services/questaoService');

module.exports = {
    // Cria uma nova questão
    async create(req, res) {
        const {
            enunciado,
            tipo_resposta,
            nivel_dificuldade,
            arquivos,
            assuntos,
            subassuntos,
            respostas
        } = req.body;

        try {
            const novaQuestao = await sequelize.transaction(async (t) => {
                const questao = await Questao.create({
                    enunciado,
                    tipo_resposta,
                    nivel_dificuldade,
                }, { transaction: t });

                // Verifica e associa arquivo (se existir)
                if (arquivos && Array.isArray(arquivos)) {
                    for (const arq of arquivos) {
                        const novoArquivo = await Arquivo.create({
                            nome: arq.nome || '',
                            hash: arq.hash,
                            tamanho: arq.tamanho
                        }, { transaction: t });

                        await QuestaoArquivo.create({
                            ordem: arq.ordem || 1,
                            questao_id: questao.id,
                            arquivo_id: novoArquivo.id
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

                // Cria respostas e associa via QuestaoResposta (se existirem)
                if (respostas && Array.isArray(respostas)) {
                    for (const r of respostas) {
                        const resposta = await Resposta.create({
                            texto: r.texto,
                            tipo_resposta: r.tipo_resposta
                        }, { transaction: t });

                        await QuestaoResposta.create({
                            correta: r.correta || false,
                            questao_id: questao.id,
                            resposta_id: resposta.id
                        }, { transaction: t });
                    }
                }

                return questao;
            });

            res.status(201).json({ mensagem: "Questão criada com sucesso", questao: novaQuestao });

        } catch (error) {
            console.error("Erro ao criar questão:", error.message);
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
                // remove arquivos que estão associados
                await QuestaoArquivo.destroy({
                    where: { questao_id: id }, transaction: t
                });

                // remove associações de assuntos
                await questao.setAssuntos([], { transaction: t });

                // remove associações de subassuntos
                await questao.setSubassuntos([], { transaction: t });

                // remove respostas vinculadas
                const questaoRespostas = await QuestaoResposta.findAll({
                    where: { questao_id: id }, transaction: t
                });
                for (const qr of questaoRespostas) {
                    await Resposta.destroy({ where: { id: qr.resposta_id }, transaction: t });
                }

                // remove as associações de respostas
                await QuestaoResposta.destroy({
                    where: { questao_id: id }, transaction: t
                });

                // remove a questão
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
            enunciado,
            tipo_resposta,
            nivel_dificuldade,
            arquivos,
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
                    enunciado,
                    tipo_resposta,
                    nivel_dificuldade
                }, { transaction: t });

                // atualiza os arquivos
                if (arquivos && Array.isArray(arquivos)) {
                    await QuestaoArquivo.destroy({ where: { questao_id: id }, transaction: t });
                    for (const arq of arquivos) {
                        const novoArquivo = await Arquivo.create({
                            nome: arq.nome || '',
                            hash: arq.hash,
                            tamanho: arq.tamanho
                        }, { transaction: t });

                        await QuestaoArquivo.create({
                            ordem: arq.ordem || 1,
                            questao_id: id,
                            arquivo_id: novoArquivo.id
                        }, { transaction: t });
                    }
                }

                // atualiza os assuntos
                if (assuntos && Array.isArray(assuntos)) {
                    await questao.setAssuntos(assuntos, { transaction: t });
                }

                // atualiza os subassuntos
                if (subassuntos && Array.isArray(subassuntos)) {
                    await questao.setSubassuntos(subassuntos, { transaction: t });
                }

                // atualiza as respostas
                if (respostas && Array.isArray(respostas)) {
                    // remove as respostas antigas
                    const questaoRespostas = await QuestaoResposta.findAll({ where: { questao_id: id }, transaction: t });
                    for (const qr of questaoRespostas) {
                        await Resposta.destroy({ where: { id: qr.resposta_id }, transaction: t });
                    }
                    await QuestaoResposta.destroy({ where: { questao_id: id }, transaction: t });

                    // adiciona as novas
                    for (const r of respostas) {
                        // cria novas respostas
                        const novaResposta = await Resposta.create({
                            texto: r.texto,
                            tipo_resposta: r.tipo_resposta
                        }, { transaction: t });

                        // cria relação com a questão
                        await QuestaoResposta.create({
                            correta: r.correta || false,
                            nivel_dificuldade: r.nivel_dificuldade || nivel_dificuldade,
                            questao_id: id,
                            resposta_id: novaResposta.id
                        }, { transaction: t });
                    }
                }
            });

            return res.status(200).json({ mensagem: "Questão atualizada com sucesso", questao });
        } catch (error) {
            return res.status(500).json({ erro: 'Erro ao atualizar a questão', detalhes: error.message });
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
            res.status(500).json({ erro: "Erro ao buscar questões aleatórias" });
        }
    },

    // Busca todas as questões sem respostas
    async getAll(req, res) {
        try {
            const questoes = await Questao.findAll();

            return res.status(200).json(questoes);
        } catch (error) {
            return res.status(500).json({ erro: 'Erro ao buscar questões', detalhes: error.message });
        }
    },

    // Busca todas as questões com respostas
    async getAllWithAnswers(req, res) {
        try {
            const questoes = await Questao.findAll({
                attributes: ['id', 'enunciado', 'tipo_resposta', 'nivel_dificuldade'], 
                include: [{
                    model: Resposta,
                    as: "respostas",
                    attributes: ['id', 'texto', 'tipo_resposta'], 
                    through: {
                        attributes: ['correta']
                    }
                }]
            });            

            return res.status(200).json(questoes);
        } catch (error) {
            return res.status(500).json({ erro: "Erro ao buscar questões com respostas", detalhes: error.message });
        }
    },

    // Busca todas as respostas de uma questão
    async getByIdWithAnswers(req, res) {
        const questao_id = req.params.id;

        try {
            const questao = await Questao.findByPk(questao_id, {
                attributes: ['id', 'enunciado', 'tipo_resposta', 'nivel_dificuldade'], 
                include: [{
                    model: Resposta,
                    as: "respostas",
                    attributes: ['id', 'texto', 'tipo_resposta'], 
                    through: {
                        attributes: ['correta']
                    }
                }]
            });

            if (!questao) {
                return res.status(404).json({ mensagem: 'Questão não encontrada' });
            }

            res.json({
                questao_id: questao.id,
                enunciado: questao.enunciado,
                tipo_resposta: questao.tipo_resposta,
                nivel_dificuldade: questao.nivel_dificuldade,
                respostas: questao.respostas.map(resposta => ({
                    id: resposta.id,
                    texto: resposta.texto,
                    correta: resposta.QuestaoResposta.correta,
                }))
            });

        } catch (error) {
            console.error("Erro ao buscar respostas da questão:", error);
            res.status(500).json({ erro: 'Erro ao buscar respostas' });
        }
    }
};
