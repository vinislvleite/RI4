import { Cliente, Telefone, Endereco, Empresa } from './RI4.js'

let endereço1 = new Endereco('SP','São José dos Campos','Rua Santo','999')
let endereço2 = new Endereco('SP','São São Paulo','Rua Perigosa','667')
let endereço3 = new Endereco('SP','Taubate','Rua Santos','522')
let endereço4 = new Endereco('SP','Caçapava','Rua Pereba','789')
let endereço5 = new Endereco('SP','Santos','Rua Tomio','575')

let telefone1 = new Telefone('12','111111111')
let telefone2 = new Telefone('11','222222222')
let telefone3 = new Telefone('12','333333333')
let telefone4 = new Telefone('11','444444444')
let telefone5 = new Telefone('12','555555555')
let telefone6 = new Telefone('11','666666666')
let telefone7 = new Telefone('12','777777777')
let telefone8 = new Telefone('11','888888888')
let telefone9 = new Telefone('12','999999999')
let telefone10 = new Telefone('11','101010101')

let Tomio = new Cliente('Tomio da Silva Leite', '55555555', endereço1);
Tomio.adicionarTelefone(telefone1);
Tomio.adicionarTelefone(telefone3);

let Elias = new Cliente('Elias da Silva Leite', '6666666', endereço2);
Elias.adicionarTelefone(telefone2);
Elias.adicionarTelefone(telefone6);

let Diva = new Cliente('Diva da Silva Leite', '777777777', endereço3);
Diva.adicionarTelefone(telefone7);
Diva.adicionarTelefone(telefone8);

let Leticia = new Cliente('Leticia da Silva Leite', '888888888', endereço4);
Leticia.adicionarTelefone(telefone4);
Leticia.adicionarTelefone(telefone5);

let Paula = new Cliente('Paula da Silva Leite', '101010101', endereço5);
Paula.adicionarTelefone(telefone9);
Paula.adicionarTelefone(telefone10);

let telefoneEmpresa1 = new Telefone('11','343457577')
let telefoneEmpresa2 = new Telefone('12','898989779')

const enderecoEmpresa = new Endereco("SP", "São Paulo", "Avenida Paulista", "100")

const coca = new Empresa("Coca Cola LTDA", "Coca Cola", "999999999", enderecoEmpresa)
coca.adicionarCliente(Tomio);
coca.adicionarCliente(Elias);
coca.adicionarCliente(Diva);
coca.adicionarCliente(Leticia);
coca.adicionarCliente(Paula);

coca.adicionarTelefone(telefoneEmpresa1);
coca.adicionarTelefone(telefoneEmpresa2);

coca.mostrarDetalhes()