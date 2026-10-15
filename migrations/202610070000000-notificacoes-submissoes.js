'use strict';
module.exports = {
  async up(q, D) {
    await q.createTable('notificacoes_submissoes', {
      id: { type: D.BIGINT, autoIncrement: true, primaryKey: true },
      submissao_id: { type: D.BIGINT, allowNull: false, references: { model: 'submissoes', key: 'id' }, onDelete: 'CASCADE' },
      decisao: { type: D.STRING, allowNull: false }, parecer: D.TEXT, ajustes: D.TEXT,
      estado: { type: D.STRING, allowNull: false, defaultValue: 'pendente' }, erro: D.STRING,
      enviado_em: D.DATE, tentativa_em: D.DATE, tentativa_id: D.STRING,
      token_hash: { type: D.STRING(64), unique: true }, expira_em: D.DATE,
      created_at: { type: D.DATE, allowNull: false }, updated_at: { type: D.DATE, allowNull: false },
    });
    await q.addIndex('notificacoes_submissoes', ['submissao_id', 'id']);
  },
  async down(q) { await q.dropTable('notificacoes_submissoes'); },
};
