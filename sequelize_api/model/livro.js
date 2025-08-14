const {DataTypes} = require('sequelize');
const sequelize = require('../database/db');

const Livro = sequelize.define('livro', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    nome: {
        type: DataTypes.STRING,
        allowNull: false
    },
    imagem: {
        type: DataTypes.STRING,
        allowNull: false
    },
    descricao: {
        type: DataTypes.TEXT,
        allowNull: false
    },
    preco: {
        type: DataTypes.FLOAT,
        allowNull: false
    }
    }, {
    timestamps: false,
    tableName: 'livros'
});

module.exports = Livro;