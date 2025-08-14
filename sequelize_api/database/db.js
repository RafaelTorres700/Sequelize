const {Sequelize} = require('sequelize');

const sequelize = new Sequelize('api_fullstack', 'root', 'FU640404fu$', {
  host: 'localhost',
  dialect: 'mysql'
});

module.exports = sequelize;