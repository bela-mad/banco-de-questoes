'use strict';

module.exports = {
  async up(queryInterface, DataTypes) {
    await queryInterface.addColumn('questoes', 'status', {
      type: DataTypes.ENUM('pendente', 'ajustes_solicitados', 'aprovada', 'rejeitada'),
      allowNull: false, defaultValue: 'aprovada',
    });
    await queryInterface.addColumn('questoes', 'ativo', {
      type: DataTypes.BOOLEAN, allowNull: false, defaultValue: true,
    });
    await queryInterface.addColumn('questoes', 'materia_id', {
      type: DataTypes.BIGINT, allowNull: true,
      references: { model: 'materias', key: 'id' }, onDelete: 'SET NULL',
    });
    await queryInterface.addColumn('questoes_respostas', 'correta', {
      type: DataTypes.BOOLEAN, allowNull: false, defaultValue: true,
    });
    await queryInterface.addColumn('questoes_respostas', 'alternativa', {
      type: DataTypes.BOOLEAN, allowNull: false, defaultValue: false,
    });
    await queryInterface.addColumn('questoes_respostas', 'ordem', {
      type: DataTypes.INTEGER, allowNull: false, defaultValue: 0,
    });
    await queryInterface.createTable('administradores', {
      id: { type: DataTypes.BIGINT, autoIncrement: true, primaryKey: true },
      nome: { type: DataTypes.STRING, allowNull: false },
      email: { type: DataTypes.STRING, allowNull: false, unique: true },
      senha_hash: { type: DataTypes.STRING, allowNull: false },
      ativo: { type: DataTypes.BOOLEAN, allowNull: false, defaultValue: true },
      created_at: { type: DataTypes.DATE, allowNull: false },
      updated_at: { type: DataTypes.DATE, allowNull: false },
    });
    await queryInterface.createTable('sessoes', {
      sid: { type: DataTypes.STRING(36), primaryKey: true },
      expires: { type: DataTypes.DATE, allowNull: false },
      data: { type: DataTypes.TEXT, allowNull: false },
      created_at: { type: DataTypes.DATE, allowNull: false },
      updated_at: { type: DataTypes.DATE, allowNull: false },
    });
    await queryInterface.addIndex('sessoes', ['expires']);
    await queryInterface.createTable('submissoes', {
      id: { type: DataTypes.BIGINT, autoIncrement: true, primaryKey: true },
      questao_id: {
        type: DataTypes.BIGINT, allowNull: false, unique: true,
        references: { model: 'questoes', key: 'id' }, onDelete: 'CASCADE'
      },
      nome: { type: DataTypes.STRING, allowNull: false },
      email: { type: DataTypes.STRING, allowNull: false },
      observacoes: { type: DataTypes.TEXT, allowNull: true },
      parecer: { type: DataTypes.TEXT, allowNull: true },
      ajustes: { type: DataTypes.JSON, allowNull: true },
      created_at: { type: DataTypes.DATE, allowNull: false },
      updated_at: { type: DataTypes.DATE, allowNull: false },
    });
    await queryInterface.addIndex('questoes', ['status', 'ativo']);
  },

  async down(queryInterface) {
    await queryInterface.dropTable('submissoes');
    await queryInterface.dropTable('sessoes');
    await queryInterface.dropTable('administradores');
    await queryInterface.removeIndex('questoes', ['status', 'ativo']);
    const referencias = await queryInterface.getForeignKeyReferencesForTable('questoes');
    for (const referencia of referencias.filter((item) => item.columnName === 'materia_id')) {
      await queryInterface.removeConstraint('questoes', referencia.constraintName);
    }
    for (const coluna of ['ordem', 'alternativa', 'correta']) {
      await queryInterface.sequelize.query(`ALTER TABLE questoes_respostas DROP COLUMN ${coluna}`);
    }
    for (const coluna of ['materia_id', 'ativo', 'status']) {
      await queryInterface.sequelize.query(`ALTER TABLE questoes DROP COLUMN ${coluna}`);
    }
  },
};
