const { Sequelize } = require('sequelize');

const sequelize = new Sequelize('api_fullstack', 'root', 'FU640404fu$', {
    host: 'localhost',
    dialect: 'mysql'
});

// Teste de conexão
sequelize.authenticate()
    .then(() => {
        console.log('Conexão estabelecida com sucesso.');
    })
    .catch(err => {
        console.error('Não foi possível conectar ao banco:', err);
    });

module.exports = sequelize;