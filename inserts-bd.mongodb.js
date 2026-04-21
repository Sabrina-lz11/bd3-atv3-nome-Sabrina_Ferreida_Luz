// inserir  os dados na collection:
// seleciona o banco de dados
use('BD3-NoSQL-AtlasMongoDB');

//inserindo vários documentos de dados na collection

db['bd3-nosql-atv3'].insertMany(
[
    {
    "cod_aluno": 1,
    "cod_turma": 101,
    "nome": "Ana Souza",
    "cpf": "12345678901",
    "rg": "123456789",
    "telefone_aluno": "11987654321",
    "telefone_responsavel": "11912345678",
    "email": "ana.souza@email.com",
    "data_nascimento": "15-03-2005 10:00:00"
  },
  {
    "cod_aluno": 2,
    "cod_turma": 101,
    "nome": "Bruno Lima",
    "cpf": "23456789012",
    "rg": "234567890",
    "telefone_aluno": "11976543210",
    "telefone_responsavel": "11923456789",
    "email": "bruno.lima@email.com",
    "data_nascimento": "22-07-2004 18:30:25"
  },
  {
    "cod_aluno": 3,
    "cod_turma": 102,
    "nome": "Carla Mendes",
    "cpf": "34567890123",
    "rg": "345678901",
    "telefone_aluno": "11965432109",
    "telefone_responsavel": "11934567890",
    "email": "carla.mendes@email.com",
    "data_nascimento": "10-01-2006 20:00:00"
  },
  {
    "cod_aluno": 4,
    "cod_turma": 102,
    "nome": "Daniel Rocha",
    "cpf": "45678901234",
    "rg": "456789012",
    "telefone_aluno": "11954321098",
    "telefone_responsavel": "11945678901",
    "email": "daniel.rocha@email.com",
    "data_nascimento": "16-11-1988 14:10:05"
  },
  {
    "cod_aluno": 5,
    "cod_turma": 103,
    "nome": "Eduarda Alves",
    "cpf": "56789012345",
    "rg": "567890123",
    "telefone_aluno": "11943210987",
    "telefone_responsavel": "11956789012",
    "email": "eduarda.alves@email.com",
    "data_nascimento": "18-09-2004 15:55:55"
  },
  {
    "cod_aluno": 6,
    "cod_turma": 103,
    "nome": "Felipe Martins",
    "cpf": "67890123456",
    "rg": "678901234",
    "telefone_aluno": "11932109876",
    "telefone_responsavel": "11967890123",
    "email": "felipe.martins@email.com",
    "data_nascimento": "30-12-1998 11:20:10"
  },
  {
    "cod_aluno": 7,
    "cod_turma": 104,
    "nome": "Gabriela Costa",
    "cpf": "78901234567",
    "rg": "789012345",
    "telefone_aluno": "11921098765",
    "telefone_responsavel": "11978901234",
    "email": "gabriela.costa@email.com",
    "data_nascimento": "10-07-2000 07:40:55"
  },
  {
    "cod_aluno": 8,
    "cod_turma": 104,
    "nome": "Henrique Oliveira",
    "cpf": "89012345678",
    "rg": "890123456",
    "telefone_aluno": "11910987654",
    "telefone_responsavel": "11989012345",
    "email": "henrique.oliveira@email.com",
    "data_nascimento": "23-08-1989 21:30:10"
  },
  {
    "cod_aluno": 9,
    "cod_turma": 105,
    "nome": "Isabela Santos",
    "cpf": "90123456789",
    "rg": "901234567",
    "telefone_aluno": "11999887766",
    "telefone_responsavel": "11990123456",
    "email": "isabela.santos@email.com",
    "data_nascimento": "09-07-2008 09:30:45"
  },
  {
    "cod_aluno": 10,
    "cod_turma": 105,
    "nome": "João Pereira",
    "cpf": "01234567890",
    "rg": "012345678",
    "telefone_aluno": "11988776655",
    "telefone_responsavel": "11901234567",
    "email": "joao.pereira@email.com",
    "data_nascimento": "01-03-2000 08:15:00"
  }
]
);