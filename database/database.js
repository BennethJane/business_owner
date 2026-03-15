const {Sequelize} = require('sequelize')

const sequelize = new Sequelize('shop','root', '@@Kuljenny0', {
    host: 'localhost',
    dialect: 'mysql'
})

module.exports = sequelize