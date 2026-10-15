const { prepararClassificacao } = require('../services/classificacaoSubmissao');
const fs = require('fs/promises');
const path = require('path');
const { randomUUID } = require('crypto');
const sharp = require('sharp');
const { Materia, Assunto, Subassunto, Questao, Submissao, sequelize } = require('../models');
const { IMAGENS_DIR } = require('../services/caminhoImagem');
const service = require('../services/adminQuestaoService');

module.exports = {
  async catalogo(req, res, next) {
    try {
      const materias = await Materia.findAll({ attributes: ['id', 'nome'], order: [['nome', 'ASC']] });
      const assuntos = await Assunto.findAll({ include: [{ model: Materia, as: 'materias' }], order: [['nome', 'ASC']] });
      const subassuntos = await Subassunto.findAll({ include: [{ model: Assunto, as: 'assuntos' }], order: [['nome', 'ASC']] });
      const fontes = await Questao.findAll({ attributes: ['fonte'], where: { status: 'aprovada', ativo: true }, group: ['fonte'], order: [['fonte', 'ASC']] });
      res.json({
        materias, assuntos: assuntos.flatMap((item) => item.materias.map((materia) => ({ id: item.id, nome: item.nome, materiaId: materia.id }))),
        subassuntos: subassuntos.flatMap((item) => item.assuntos.map((assunto) => ({ id: item.id, nome: item.nome, assuntoId: assunto.id }))),
        fontes: fontes.map((item) => item.fonte)
      });
    } catch (error) { next(error); }
  },

  async imagem(req, res, next) {
    try {
      if (!req.file) throw service.erro('Envie uma imagem no campo imagem.');
      let arquivo;
      try {
        const imagem = sharp(req.file.buffer, { limitInputPixels: 20000000, failOn: 'warning' });
        const metadados = await imagem.metadata();
        const formatos = { png: 'image/png', jpeg: 'image/jpeg', webp: 'image/webp' };
        if (!formatos[metadados.format] || req.file.mimetype !== formatos[metadados.format] || (metadados.pages || 1) !== 1) {
          throw new Error('Formato inválido.');
        }
        // Decodifica o arquivo inteiro e remove metadados antes de publicar.
        arquivo = await imagem.rotate().png().toBuffer();
      } catch { throw service.erro('Envie uma imagem PNG, JPEG ou WebP válida, sem animação e com até 20 megapixels.'); }
      if (arquivo.length > 5 * 1024 * 1024) throw service.erro('Imagem convertida excede 5 MB.');
      const nome = `${randomUUID()}.png`;
      await fs.mkdir(IMAGENS_DIR, { recursive: true });
      await fs.writeFile(path.join(IMAGENS_DIR, nome), arquivo, { flag: 'wx' });
      res.status(201).json({ url: service.urlImagem(`imagens/questoes/${nome}`) });
    } catch (error) { next(error); }
  },

  async create(req, res, next) {
    try {
      const nome = service.texto(req.body?.nome, 'Nome');
      const email = service.texto(req.body?.email, 'Email').toLowerCase();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) throw service.erro('Email inválido.');
      const observacoes = service.texto(req.body.observacoes, 'Observações', false, 10000);
      const submissao = await sequelize.transaction(async (transaction) => {
        const formulario = await prepararClassificacao(req.body, transaction);
        const dados = await service.validarFormulario(formulario, null, transaction, true);
        const questao = await service.salvarQuestao(dados, null, transaction);
        return Submissao.create({ questao_id: questao.id, nome, email, observacoes }, { transaction });
      });
      res.status(201).json({ id: submissao.id, status: 'pendente' });
    } catch (error) { next(error); }
  },
};
