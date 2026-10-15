module.exports = (sequelize, DataTypes) => {
  const model = sequelize.define('NotificacaoSubmissao', {
    id: { type: DataTypes.BIGINT, autoIncrement: true, primaryKey: true },
    submissao_id: { type: DataTypes.BIGINT, allowNull: false },
    decisao: { type: DataTypes.STRING, allowNull: false },
    parecer: DataTypes.TEXT,
    ajustes: DataTypes.TEXT,
    estado: { type: DataTypes.STRING, allowNull: false, defaultValue: 'pendente' },
    erro: DataTypes.STRING,
    enviado_em: DataTypes.DATE,
    tentativa_em: DataTypes.DATE,
    tentativa_id: DataTypes.STRING,
    token_hash: { type: DataTypes.STRING(64), unique: true },
    expira_em: DataTypes.DATE,
  }, { tableName: 'notificacoes_submissoes', underscored: true });
  model.associate = models => {
    model.belongsTo(models.Submissao, { foreignKey: 'submissao_id', as: 'submissao' });
    models.Submissao.hasMany(model, { foreignKey: 'submissao_id', as: 'notificacoes' });
  };
  return model;
};
