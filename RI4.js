export class Cliente {
    #cpf
    constructor(nome,cpf,endereco) {
        this.nome = nome
        this.endereco = endereco
        this.telefones = new Set()
        this.#cpf = cpf
    }

    getCpf () {
        return this.#cpf
    }

    getUpperNome() {
        return this.nome.toUpperCase();
    }

    getLowerNome() {
        return this.nome.toLowerCase();
    }

    getUpperEndereco() {
        return this.endereco.getCompleto().toUpperCase();
    }

    getLowerEndereco() {
        return this.endereco.getCompleto().toLowerCase();
    }

    getUpperCpf() {
        return this.#cpf.toUpperCase();
    }

    getLowerCpf() {
        return this.#cpf.toLowerCase();
    }

    adicionarTelefone(telefone) {
        this.telefones.add(telefone);
    }
}

export class Telefone {
    constructor(ddd,numeroCelular){
        this.ddd = ddd
        this.numeroCelular = numeroCelular
    }

    getUpperDdd() {
        return this.ddd.toUpperCase();
    }

    getLowerDdd() {
        return this.ddd.toLowerCase();
    }

    getUppernumeroCelular() {
        return this.numero.toUpperCase();
    }

    getLowernumeroCelular() {
        return this.numero.toLowerCase();
    }

    getTudo() {
        return `(${this.ddd}) ${this.numeroCelular}`;
    }
    
}

export class Endereco {
    constructor(estado,cidade,rua,numero){
        this.estado = estado
        this.cidade = cidade
        this.rua = rua
        this.numero = numero
    }

    getTudo() {
        return `${this.rua}, ${this.numero}, ${this.cidade} - ${this.estado}`;
    }

    getUpperNumero() {
        return this.numero.toUpperCase();
    }

    getLowerNumero() {
        return this.numero.toLowerCase();
    }

    getUpperEstado() {
        return this.estado.toUpperCase();
    }

    getLowerEstado() {
        return this.estado.toLowerCase();
    }

    getUpperCidade() {
        return this.cidade.toUpperCase();
    }

    getLowerCidade() {
        return this.cidade.toLowerCase();
    }

    getUpperRua() {
        return this.rua.toUpperCase();
    }

    getLowerRua() {
        return this.rua.toLowerCase();
    }
}

export class Empresa {
    #cnpj
    constructor(razaoSocial,nomeFantasia,cnpj,endereco){
        this.endereco
        this.nomeFantasia = nomeFantasia
        this.razaoSocial = razaoSocial
        this.#cnpj = cnpj
        this.clientes = new Set()
        this.telefones = new Set()
    }

    getCnpj () {
        return this.#cnpj;
    }

    getCnpj() {
        return this.#cnpj;
    }

    getUpperRazaoSocial() {
        return this.razaoSocial.toUpperCase();
    }

    getLowerRazaoSocial() {
        return this.razaoSocial.toLowerCase();
    }

    getUpperNomeFantasia() {
        return this.nomeFantasia.toUpperCase();
    }

    getLowerNomeFantasia() {
        return this.nomeFantasia.toLowerCase();
    }

    adicionarCliente(cliente) {
        this.clientes.add(cliente);
    }

    adicionarTelefone(telefone) {
        this.telefones.add(telefone);
    }

    mostrarDetalhes() {
        console.log(`Razão Social: ${this.razaoSocial}`);
        console.log(`Nome fantasia: ${this.nomeFantasia}`);
        console.log('-------------------');
        this.clientes.forEach(cliente => {
            console.log(`\nNome: ${cliente.nome}`);
            console.log(`Estado: ${cliente.endereco.estado} Cidade: ${cliente.endereco.cidade} Rua: ${cliente.endereco.rua} Número: ${cliente.endereco.numero}`);
            cliente.telefones.forEach(tel => {
                console.log(`DDD: ${tel.ddd} Número: ${tel.numeroCelular}`);
            });
        });
    }
}