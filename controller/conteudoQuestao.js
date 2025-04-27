const { ConteudoQuestao, Questao } = require("../models");

module.exports = {
    // Cria um conteúdo para uma questão
    async create(req, res) {
        const {
            questao_id,
            tipo_conteudo,
            texto,
            descricao,
            caminho,
            hash,
            tamanho,
            ordem
        } = req.body;

        try {
            const questao = await Questao.findByPk(questao_id);

            if (!questao) {
                return res.status(404).json({ erro: 'Questão não encontrada' });
            }

            const conteudo = await ConteudoQuestao.create({
                questao_id,
                tipo_conteudo,
                texto,
                descricao,
                caminho,
                hash,
                tamanho,
                ordem
            });

            return res.status(201).json({ mensagem: "Conteúdo criado com sucesso", conteudo });
        } catch (error) {
            console.error(error);
            return res.status(500).json({ error: "Erro ao criar conteúdo." });
        }
    },

    // Deleta um conteúdo
    async delete(req, res) {
        const { id } = req.params;

        try {
            const conteudo = await ConteudoQuestao.findByPk(id);

            if (!conteudo) {
                return res.status(404).json({ error: "Conteúdo não encontrado." });
            }

            await conteudo.destroy();

            return res.json({ message: "Conteúdo excluído com sucesso." });
        } catch (error) {
            console.error(error);
            return res.status(500).json({ error: "Erro ao deletar conteúdo." });
        }
    },
    
    // Atualiza um conteúdo específico
    async update(req, res) {
        const { id } = req.params;
        const {
            tipo_conteudo,
            texto,
            descricao,
            caminho,
            hash,
            tamanho,
            ordem
        } = req.body;

        try {
            const conteudo = await ConteudoQuestao.findByPk(id);

            if (!conteudo) {
                return res.status(404).json({ error: "Conteúdo não encontrado." });
            }

            await conteudo.update({
                tipo_conteudo,
                texto,
                descricao,
                caminho,
                hash,
                tamanho,
                ordem
            });

            return res.json(conteudo);
        } catch (error) {
            console.error(error);
            return res.status(500).json({ error: "Erro ao atualizar conteúdo." });
        }
    },


    // Busca todos os conteúdos de uma questão
    async getByQuestaoId(req, res) {
        try {
            const { questao_id } = req.params;

            const conteudos = await ConteudoQuestao.findAll({
                where: { questao_id },
                order: [['ordem', 'ASC']]
            });

            return res.json(conteudos);
        } catch (error) {
            console.error(error);
            return res.status(500).json({ error: "Erro ao buscar conteúdos da questão." });
        }
    }

};
