const Arquivo = require("./Arquivo");
const Assunto = require("./Assunto");
const Questao = require("./Questao");
const Resposta = require("./Resposta");
const QuestaoArquivo = require("./QuestaoArquivo");
const QuestaoAssunto = require("./QuestaoAssunto");
const QuestaoResposta = require("./QuestaoResposta");

Questao.belongsToMany(Assunto, {
    as: "Assuntos",
    through: "QuestaoAssunto",
    foreignKey: "questaoId"
});
Assunto.belongsToMany(Questao, {
    through: "QuestaoAssunto",
});


module.exports = {
    Arquivo,
    QuestaoArquivo,
    Questao,
    Resposta,
    Assunto,
    QuestaoAssunto,
    QuestaoResposta,
};