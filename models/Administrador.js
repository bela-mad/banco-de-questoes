module.exports = (sequelize, DataTypes) => {
  return sequelize.define('Administrador', {
    id: { type: DataTypes.BIGINT, autoIncrement: true, primaryKey: true },
    nome: { type: DataTypes.STRING, allowNull: false },
    email: { type: DataTypes.STRING, allowNull: false, unique: true },
    senha_hash: { type: DataTypes.STRING, allowNull: false },
    ativo: { type: DataTypes.BOOLEAN, allowNull: false, defaultValue: true },
  }, { tableName: 'administradores', timestamps: true, underscored: true });
};
