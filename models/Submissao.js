module.exports = (sequelize, DataTypes) => {
  const Submissao = sequelize.define('Submissao', {
    id: { type: DataTypes.BIGINT, autoIncrement: true, primaryKey: true },
    questao_id: { type: DataTypes.BIGINT, allowNull: false, unique: true },
    nome: { type: DataTypes.STRING, allowNull: false },
    email: { type: DataTypes.STRING, allowNull: false },
    observacoes: { type: DataTypes.TEXT, allowNull: true },
    parecer: { type: DataTypes.TEXT, allowNull: true },
    ajustes: { type: DataTypes.JSON, allowNull: true },
  }, { tableName: 'submissoes', timestamps: true, underscored: true });

  Submissao.associate = (models) => {
    Submissao.belongsTo(models.Questao, { foreignKey: 'questao_id', as: 'questao' });
    models.Questao.hasOne(Submissao, { foreignKey: 'questao_id', as: 'submissao' });
  };
  return Submissao;
};
