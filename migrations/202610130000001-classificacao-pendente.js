'use strict';
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.addColumn('questoes', 'classificacao_pendente', { type: Sequelize.JSON, allowNull: true });
  },
  async down(queryInterface) { await queryInterface.removeColumn('questoes', 'classificacao_pendente'); },
};
