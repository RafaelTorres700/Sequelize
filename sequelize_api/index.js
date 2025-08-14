const Express = require('express');
const sequelize = require('./database/db');
const cors = require('cors');
const livrocontrollers = require('./controller/livroControllers');

const app = Express();
const PORT = 3001;

app.use(Express.json());
app.use(cors());

app.use('/livros', livrocontrollers);

async function startServer() {
    try {
        await sequelize.authenticate();
        console.log('Conexão com o banco de dados estabelecida com sucesso.');

        await sequelize.sync();

        app.listen(PORT, () => {
            console.log(`Servidor rodando na porta ${PORT}`);
        });

    } catch (error) {
        console.error('Não foi possível conectar ao banco de dados:', error);
    }
}


    startServer();
    
