module.exports = (sequelize, DataTypes) => {
  const AssuntoSubassunto = sequelize.define(
    "AssuntoSubassunto",
    {
      id: {
        type: DataTypes.BIGINT,
        autoIncrement: true,
        allowNull: false,
        primaryKey: true,
      },
      assunto_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
          model: "assuntos",
          key: "id",
        },
        onUpdate: "CASCADE",
        onDelete: "CASCADE",
      },
      subassunto_id: {
        type: DataTypes.INTEGER,
        allowNull: true,
        references: {
          model: "subassuntos",
          key: "id",
        },
        onUpdate: "CASCADE",
        onDelete: "CASCADE",
      },
    },
    {
      tableName: "assuntos_subassuntos",
      timestamps: true,
      underscored: true,
    }
  );

  return AssuntoSubassunto;
};
