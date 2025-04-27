const { ConteudoResposta, Resposta } = require("../models");

module.exports = {
    // Cria um conteúdo para uma resposta
    async create(req, res) {
        const {
            resposta_id,
            tipo_conteudo,
            texto,
            descricao,
            caminho,
            hash,
            tamanho,
            ordem
        } = req.body;

        try {

            const resposta = await Resposta.findByPk(resposta_id);

            if (!resposta) {
                return res.status(404).json({ erro: 'Resposta não encontrada' });
            }

            const conteudo = await ConteudoResposta.create({
                resposta_id,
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
            const conteudo = await ConteudoResposta.findByPk(id);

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
            const conteudo = await ConteudoResposta.findByPk(id);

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


    // Busca todos os conteúdos de uma resposta
    async getByRespostaId(req, res) {
        try {
            const { resposta_id } = req.params;

            const conteudos = await ConteudoResposta.findAll({
                where: { resposta_id },
                order: [['ordem', 'ASC']]
            });

            return res.json(conteudos);
        } catch (error) {
            console.error(error);
            return res.status(500).json({ error: "Erro ao buscar conteúdos da resposta." });
        }
    }

};
