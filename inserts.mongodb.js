// criação da constante do banco de dados

const dataBase = 'BD3-NoSQL-AtlasMongoDB';

// criação da constante da coleção de arquivos

const collection = 'bd3-nosql-atv3';

//cria o banco de dados caso não existe, se existir seleciona o banco de dados

use (dataBase);

// cria uma coleção de dados

db.createCollection(collection)