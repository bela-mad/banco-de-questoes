const { Arquivo, QuestaoArquivo, Questao } = require('../models');

module.exports = {
    // Associar uma questão a um arquivo
    async associate(req, res) {
        const { questao_id, arquivo_id } = req.params;
        const { ordem } = req.body;

        try {
            const questao = await Questao.findByPk(questao_id);
            const arquivo = await Arquivo.findByPk(arquivo_id);

            if (!questao || !arquivo) {
                return res.status(404).json({ erro: 'Questão ou Arquivo não encontrado' });
            }

            // Verifica se a associação já existe
            const existente = await QuestaoArquivo.findOne({
                where: { questao_id, arquivo_id }
            });

            if (existente) {
                return res.status(400).json({ erro: 'Essa associação já existe' });
            }
            
            await QuestaoArquivo.create({
                questao_id,
                arquivo_id,
                ordem: ordem || 1
            });

            res.status(201).json({ mensagem: 'Associação criada com sucesso' });

        } catch (error) {
            res.status(500).json({ erro: 'Erro ao associar arquivo à questão', detalhes: error.message });
        }
    },

    // Desassocia uma questão de um arquivo
    async dissociate(req, res) {
        const { questao_id, arquivo_id } = req.params;

        try {
            const questao = await Questao.findByPk(questao_id);
            const arquivo = await Arquivo.findByPk(arquivo_id);

            if (!questao || !arquivo) {
                return res.status(404).json({ erro: 'Questão ou Arquivo não encontrado' });
            }

            const existente = await QuestaoArquivo.findOne({
                where: { questao_id, arquivo_id }
            });

            if (!existente) {
                return res.status(404).json({ erro: 'Associação não encontrada' });
            }

            await questao.removeArquivo(arquivo);
            res.status(200).json({ mensagem: 'Arquivo desassociado da questão' });

        } catch (error) {
            res.status(500).json({ erro: 'Erro ao desassociar arquivo da questão', detalhes: error.message });
        }
    },

    // Ver todos os arquivos de uma questão
    async seeArquivos(req, res) {
        const { questao_id } = req.params;

        try {
            const questao = await Questao.findByPk(questao_id, {
                include: {
                    model: Arquivo,
                    as: "arquivos",
                    attributes: ['id', 'nome', 'hash', 'tamanho'],
                    through: { attributes: [] }
                }
            });

            if (!questao) {
                return res.status(404).json({ erro: 'Questão não encontrada' });
            }

            res.status(200).json(questao.arquivos);
        } catch (error) {
            res.status(500).json({ erro: 'Erro ao buscar arquivos da questão', detalhes: error.message });
        }
    },

    // Lista todas as associações entre questão e arquivo
    async listAllAssociations(req, res) {
        try {
            const associacoes = await QuestaoArquivo.findAll();
            return res.status(200).json(associacoes);
        } catch (error) {
            res.status(500).json({ erro: 'Erro ao listar associações', detalhes: error.message });
        }
    }
};
