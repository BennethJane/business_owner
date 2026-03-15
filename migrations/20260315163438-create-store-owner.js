'use strict';

const businessOwner = require('../models/businessowner');

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('storeOwner', {
      id: {
        allowNull: false,
        primaryKey: true,
        type: Sequelize.UUID
      },
      storeId: {
        allowNull: false,
        type: Sequelize.UUID,
      },
      storeName: {
        type: Sequelize.STRING,
        allowNull: false
      },
      storeCategory: {
        type: Sequelize.STRING,
        allowNull: false
      },
      location: {
        type: Sequelize.STRING,
        allowNull: false
      },
      phoneNumber: {
        type: Sequelize.STRING,
        allowNull: false
      },
      createdAt: {
        allowNull: false,
        type: Sequelize.DATE
      },
      updatedAt: {
        allowNull: false,
        type: Sequelize.DATE
      }
    });
  },
  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('storeOwner');
  }
};