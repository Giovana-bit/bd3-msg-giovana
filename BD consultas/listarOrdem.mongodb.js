/* Criação da constante que representa o nome do banco de dados */
const database = 'test';

/* Criação da constante que representa o nome da coleção */
const collection = 'messages';

/* Define BD a ser utilizado */
use(database);

/* Listar menssagens em ordem de envio (crescente) */
db['messages'].find().sort({data_hora: 1});