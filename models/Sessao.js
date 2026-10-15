module.exports = (sequelize, DataTypes) => {
  return sequelize.define('Sessao', {
    sid: { type: DataTypes.STRING(36), primaryKey: true },
    expires: { type: DataTypes.DATE, allowNull: false },
    data: { type: DataTypes.TEXT, allowNull: false },
  }, { tableName: 'sessoes', timestamps: true, underscored: true });
};
