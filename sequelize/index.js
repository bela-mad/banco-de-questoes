(async () => {

    const database = require('./db');
    const Arquivo = require('./models/Arquivo');
    const Categoria = require('./models/Categoria');
    const Lista = require('./models/Lista');
    const Questao = require('./models/Questao');
    const Resposta = require('./models/Resposta');
    
    await database.sync()

})();