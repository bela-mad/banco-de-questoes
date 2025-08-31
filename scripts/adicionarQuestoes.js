const xlsx = require('xlsx');
const { Questao, ConteudoQuestao, Resposta, QuestaoResposta, ConteudoResposta } = require('../models');
const sequelize = require('../models').sequelize;

async function importarQuestoes() {
    try {
        const workbook = xlsx.readFile('./scripts/data/questoes_simulacomp.xlsx');
        const planilha = workbook.Sheets[workbook.SheetNames[0]];
        const dados = xlsx.utils.sheet_to_json(planilha);

        for (const [index, linha] of dados.entries()) {
            const transaction = await sequelize.transaction();
            try {
                // Validação dos dados obrigatórios
                if (!linha.nivel_dificuldade || !linha.tipo_resposta || !linha.conteudos_questao) {
                    throw new Error('Dados obrigatórios faltando');
                }

                // Questão
                const questao = await Questao.create({
                    nivel_dificuldade: linha.nivel_dificuldade,
                    tipo_resposta: linha.tipo_resposta
                }, { transaction });

                // Conteúdos da questão
                let conteudos;
                try {
                    conteudos = typeof linha.conteudos_questao === 'string' 
                        ? JSON.parse(linha.conteudos_questao) 
                        : linha.conteudos_questao;
                } catch (e) {
                    throw new Error(`Erro ao processar conteúdos da questão: ${e.message}`);
                }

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
                    }, { transaction });
                }

                // Assuntos e subassuntos
                if (linha.assunto_ids) {
                    const assuntos = String(linha.assunto_ids).split(',').map(id => parseInt(id.trim()));
                    await questao.setAssuntos(assuntos, { transaction });
                }

                if (linha.subassunto_ids) {
                    const subassuntos = String(linha.subassunto_ids).split(',').map(id => parseInt(id.trim()));
                    await questao.setSubassuntos(subassuntos, { transaction });
                }

                // Respostas
                let respostaData;
                try {
                    respostaData = typeof linha.respostas === 'string' 
                        ? JSON.parse(linha.respostas) 
                        : linha.respostas;

                    // Se não for array, converte para array com um item
                    if (!Array.isArray(respostaData)) {
                        respostaData = [respostaData];
                    }
                } catch (e) {
                    throw new Error(`Erro ao processar respostas: ${e.message}`);
                }

                for (const respostaJSON of respostaData) {
                    const resposta = await Resposta.create({
                        tipo_resposta: linha.tipo_resposta
                    }, { transaction });

                    await QuestaoResposta.create({
                        questao_id: questao.id,
                        resposta_id: resposta.id,
                        correta: true // Assume que é o gabarito
                    }, { transaction });

                    // Garante que conteudos seja um array
                    const conteudosResposta = Array.isArray(respostaJSON.conteudos) 
                        ? respostaJSON.conteudos 
                        : [respostaJSON.conteudos];

                    for (const conteudoResp of conteudosResposta) {
                        await ConteudoResposta.create({
                            resposta_id: resposta.id,
                            tipo_conteudo: conteudoResp.tipo_conteudo,
                            texto: conteudoResp.texto || null,
                            descricao: conteudoResp.descricao || null,
                            caminho: conteudoResp.caminho || null,
                            hash: conteudoResp.hash || null,
                            tamanho: conteudoResp.tamanho || null,
                            ordem: conteudoResp.ordem
                        }, { transaction });
                    }
                }

                await transaction.commit();
                console.log(`Questão ${index + 1} inserida com sucesso`);
            } catch (err) {
                await transaction.rollback();
                console.error(`Erro ao inserir questão ${index + 1}:`, err.message);
                console.error('Dados da linha:', JSON.stringify(linha, null, 2));
            }
        }
        console.log('Importação finalizada!');
    } catch (err) {
        console.error('Erro fatal:', err);
        process.exit(1);
    }
}

importarQuestoes().catch(err => {
    console.error('Erro na execução:', err);
    process.exit(1);
});