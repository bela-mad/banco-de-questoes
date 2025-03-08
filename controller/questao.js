const { Questao, Assunto, Subassunto, Materia, Arquivo, QuestaoResposta, Resposta } = require('../models');
const { Op } = require('sequelize');

// Filtrar questões por matéria, assunto, subassunto, nível de dificuldade, tipo de questão ou presença de imagens
async function filtrateQuestions({ materia_id, assunto_id, subassunto_id, nivel_dificuldade, tipo_resposta, comImagens }) {
    const filtros = {
        where: {},
        include: [
            {
                model: QuestaoResposta,
                attributes: ['id', 'texto', 'correta'],
                required: false
            }
        ]
    };

    // Filtrar por matéria
    if (materia_id) {
        filtros.include.push({
            model: Materia,
            where: { id: materia_id },
            required: true
        });
    }

    // Filtrar por assunto ou subassunto (mas nunca os dois ao mesmo tempo)
    if (assunto_id && subassunto_id) {
        throw new Error('Uma questão não pode estar associada a um assunto e um subassunto ao mesmo tempo.');
    }
    if (assunto_id) {
        filtros.include.push({
            model: Assunto,
            where: { id: assunto_id },
            required: true
        });
    } else if (subassunto_id) {
        filtros.include.push({
            model: Subassunto,
            where: { id: subassunto_id },
            required: true
        });
    }

    // Filtrar por tipo de questão
    if (tipo_resposta) {
        filtros.where.tipo_resposta = tipo_resposta;
    }

    // Filtrar por nível de dificuldade
    if (nivel_dificuldade) {
        filtros.include.push({
            model: QuestaoResposta,
            where: { nivel_dificuldade: { [Op.eq]: nivel_dificuldade } }, // Usando Op para comparar
            required: true
        });
    }

    // Filtrar por presença de imagens
    if (comImagens === false || comImagens === undefined) {
        filtros.include.push({
            model: Arquivo,
            required: false,
        });
        filtros.where['$Arquivos.id$'] = null;
    }

    // Buscar questões filtradas no banco
    const questoes = await Questao.findAll(filtros);

    return questoes;
}

module.exports = {
    // Criar uma nova questão
    async create(req, res) {
        try {
            const { enunciado, dificuldade, materia_id, assunto_id } = req.body;
            const nova_questao = await Questao.create({ enunciado, dificuldade, materia_id, assunto_id });

            return res.status(201).json(nova_questao);
        } catch (error) {
            return res.status(500).json({ erro: 'Erro ao criar a questão', detalhes: error.message });
        }
    },

    // Deletar uma questão
    async delete(req, res) {
        try {
            const { id } = req.params;
            const questao = await Questao.findByPk(id);

            if (!questao) {
                return res.status(404).json({ erro: 'Questão não encontrada' });
            }

            await questao.destroy();

            return res.status(200).json({ mensagem: 'Questão deletada com sucesso!' });
        } catch (error) {
            return res.status(500).json({ erro: 'Erro ao deletar a questão', detalhes: error.message });
        }
    },

    // Atualizar uma questão
    async update(req, res) {
        try {
            const { id } = req.params;
            const { enunciado, dificuldade, materia_id, assunto_id } = req.body;
            const questao = await Questao.findByPk(id);

            if (!questao) {
                return res.status(404).json({ erro: 'Questão não encontrada' });
            }

            await questao.update({ enunciado, dificuldade, materia_id, assunto_id });

            return res.status(200).json(questao);
        } catch (error) {
            return res.status(500).json({ erro: 'Erro ao atualizar a questão', detalhes: error.message });
        }
    },

    // Buscar questões aleatórias 
    async selectRandomQuestions(questoes, quantidade) {
        if (quantidade >= questoes.length) {
            return questoes; // Se o usuário quer mais do que temos, retorna tudo
        }

        // Embaralha a lista e pega apenas a quantidade desejada
        const questoesAleatorias = questoes
            .sort(() => Math.random() - 0.5)
            .slice(0, quantidade);

        return questoesAleatorias;
    },

    async searchQuestions(req, res) {
        try {
            const { materia_id, assunto_id, subassunto_id, nivel_dificuldade, tipo_resposta, comImagens, quantidade } = req.query;

            // Filtrar questões com os critérios escolhidos
            const questoesFiltradas = await filtrateQuestions({
                materia_id,
                assunto_id,
                subassunto_id,
                nivel_dificuldade,
                tipo_resposta,
                comImagens: comImagens === 'true'
            });

            // Selecionar questões aleatórias
            const questoesSelecionadas = selectRandomQuestions(questoesFiltradas, parseInt(quantidade, 10));

            res.status(200).json(questoesSelecionadas);
        } catch (error) {
            res.status(500).json({ erro: 'Erro ao buscar questões', detalhes: error.message });
        }
    },

    async getQuestionsWithAnswers(req, res) {
        try {
            const questoes = await Questao.findAll({
                include: [{
                    model: Resposta,
                    as: "respostas", // Alias correto, conforme definido no modelo
                    through: { attributes: ["correta", "nivel_dificuldade"] } // Atributos da tabela intermediária
                }]
            });
    
            return res.status(200).json(questoes);
        } catch (error) {
            return res.status(500).json({ erro: "Erro ao buscar questões com respostas", detalhes: error.message });
        }
    },

    // Buscar todas as questões
    async getAll(req, res) {
        try {
            const questoes = await Questao.findAll({
                include: [{
                    model: Resposta,
                    as: "respostas",
                    through: { attributes: ["correta", "nivel_dificuldade"] }
                }]
            });

            return res.status(200).json(questoes);
        } catch (error) {
            return res.status(500).json({ erro: 'Erro ao buscar questões', detalhes: error.message });
        }
    }
};
