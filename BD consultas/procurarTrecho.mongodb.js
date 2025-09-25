/* Criação da constante que representa o nome do banco de dados */
const database = 'test';

/* Criação da constante que representa o nome da coleção */
const collection = 'messages';

/* Define BD a ser utilizado */
use(database);

/* Procurar por um trecho de uma conversa */
db['messages'].find({mensagem: /bem/i});

/* Segundo exemplo */
db['messages'].find({mensagem: /Vai estudar hoje?/i});