const { sequelize } = require('../models');
const { Questao, Assunto, Resposta } = require('../models');

// Ver todas as questões SEM incluir outros modelos
exports.verTodasQuestoes = async (req, res) => {
    try {
        const questoes = await Questao.findAll({
            include: [
                { model: Assunto, as: "assuntos" },
                { model: Resposta, as: "respostas" }
            ]
        });
        res.json(questoes);
    } catch (error) {
        res.status(500).json({ erro: 'Erro ao buscar questões', detalhes: error.message });
    }
};
