const { Sequelize, DataTypes, Model } = require('sequelize');
const sequelize = require('../database/database');
const businessOwner = require('./businessowner');

class storeOwner extends Model {}

storeOwner.init(
  {
    id: {
        allowNull: false,
        primaryKey: true,
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4
      },
      storeId: {
        allowNull: false,
        type: DataTypes.UUID,
         references: {
          model: 'businessOwner',
          key: 'id'
        },
        onDelete: 'CASCADE'
      },
      storeName: {
        type: DataTypes.STRING
      },
      storeCategory: {
        type: DataTypes.STRING
      },
      location: {
        type: DataTypes.STRING
      },
      phoneNumber: {
        type: DataTypes.STRING
      },
      createdAt: {
        allowNull: false,
        type: DataTypes.DATE
      },
      updatedAt: {
        allowNull: false,
        type: DataTypes.DATE
      }
  },
  {
    // Other model options go here
    sequelize, // We need to pass the connection instance
    modelName: 'storeOwner', // We need to choose the model name
  },
);

businessOwner.hasMany(storeOwner, 
  {foreignKey: 'storeId', as: 'store'})

storeOwner.belongsTo(businessOwner,
   {foreignKey: 'storeId', as: 'owner'})


module.exports = storeOwner