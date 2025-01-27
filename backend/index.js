const express = require('express');
const routes = require('./routes');
const app = express();
const database = require('./database');
const { Questao, Arquivo, QuestaoArquivo } = require('./database/models');

// require('./database');

app.use(express.json());
app.use(routes);

app.listen(3030);


(async () => {

    let questao = await Questao.findAll()
    console.log(questao)
    let questao1 = await Questao.create({
        enunciado: "Qual a cor do céu?",
        tipo_resposta: "discursiva"
    })
    console.log(questao1);


    let arquivo = await Arquivo.findAll()
    console.log(arquivo)
    let arquivo1 = await Arquivo.create({
        nome: "123",
        hash: "123",
        tamanho: 1
    })
    console.log(arquivo1);


    let questaoArquivo = await QuestaoArquivo.findAll()
    console.log(questaoArquivo)
    let questaoArquivo1 = await QuestaoArquivo.create({
        questaoId: questao1.id,
        arquivoId: arquivo1.id,
        ordem: 0
    })
    console.log(questaoArquivo1);


})();