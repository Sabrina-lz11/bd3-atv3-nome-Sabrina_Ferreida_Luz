//Update e Delete

// seleciona o banco de dados
use('BD3-NoSQL-AtlasMongoDB');

// Lista de todos os alunos

db['bd3-nosql-atv3'].find(
{},
);

// Listar um aluno pelo CPF sem o campo de “cod_aluno”

// db['bd3-nosql-atv3'].find(
// { cpf: "12345678901"},
// {cod_aluno: 0 }
// );

// Alterar o nome de um aluno usando o cpf como critério;

// db['bd3-nosql-atv3'].updateOne(
//     {cpf: "12345678901"}, //clausula where (parametro) quero alterar o titulo
//     {$set: {nome: "Sabrina"}}  // valor que será alterado, segundo paramentro
// )

// Alterar o telefone de um aluno o rg como critério; 

// db['bd3-nosql-atv3'].updateOne(
//     {rg: "123456789"}, //clausula where (parametro) quero alterar o titulo
//     {$set: {telefone_aluno: "11999999999"}}  // valor que será alterado, segundo paramentro
// )

// Excluir um aluno usando o rg como critério; 

// db['bd3-nosql-atv3'].deleteOne({rg: "123456789"});

// Excluir um aluno usando o cpf como critério; 

// db['bd3-nosql-atv3'].deleteOne({cpf: "23456789012"});