//Cadastro clientes

const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
});

let clientes = [];
let proximoId = 1;

function mostrarMenu() {
    console.log("\n==============================");
    console.log("CRUD - CADASTRO DE CLIENTES");
    console.log("==============================");
    console.log("1) Cadastrar cliente");
    console.log("2) Listar clientes");
    console.log("3) Visualizar cliente (por ID)");
    console.log("4) Editar cliente");
    console.log("5) Deletar cliente");
    console.log("6) Pesquisar por nome");
    console.log("0) Sair");
    console.log("==============================");
}


function perguntar(texto, callback) {
    rl.question(texto, (resposta) => {
        callback(resposta);
    });
}


function acharIndicePorID(id) {
    for (let i = 0; i < clientes.length; i++) {
        if (clientes[i].id === id) {
            return i;
        }
    }
    return -1;
}


function validarEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}


function validarCPF(cpf) {
    cpf = cpf.replace(/\D/g, "");

    if (cpf.length !== 11) {
        return false;
    }
    return true;
}


function validarTelefone(telefone) {
    telefone = telefone.replace(/\D/g, "");

    if (telefone.length < 8) {
        return false;
    }
    return true;
}


function cadastrarCliente() {
    console.log("\nCadastrar Cliente");

    perguntar("Nome: ", (nome) => {
        perguntar("Email: ", (email) => {
            perguntar("Telefone: ", (telefone) => {
                perguntar("CPF: ", (cpf) => {

                    nome = nome.trim();
                    email = email.trim().toLowerCase();
                    telefone = telefone.trim();
                    cpf = cpf.trim();

                    if (!nome || !email || !telefone || !cpf) {
                        console.log("ERRO: Preencha todos os campos.");
                        return menu();
                    }

                    if (!validarEmail(email)) {
                        console.log("ERRO: Email inválido.");
                        return menu();
                    }

                    if (!validarTelefone(telefone)) {
                        console.log("ERRO: Telefone inválido.");
                        return menu();
                    }

                    if (!validarCPF(cpf)) {
                        console.log("ERRO: CPF deve conter 11 números.");
                        return menu();
                    }

                    telefone = telefone.replace(/\D/g, "");
                    cpf = cpf.replace(/\D/g, "");

                    for (let i = 0; i < clientes.length; i++) {
                        if (clientes[i].cpf === cpf) {
                            console.log("ERRO: CPF já cadastrado.");
                            return menu();
                        }
                    }

                    const cliente = {
                        id: proximoId,
                        nome: nome,
                        email: email,
                        telefone: telefone,
                        cpf: cpf,
                    };

                    clientes.push(cliente);
                    proximoId++;

                    console.log("Cliente cadastrado com sucesso! ID:", cliente.id);
                    menu();
                });
            });
        });
    });
}


function listarClientes() {
    console.log("\nLISTA DE CLIENTES");

    if (clientes.length === 0) {
        console.log("Nenhum cliente cadastrado.");
        return menu();
    }

    for (let i = 0; i < clientes.length; i++) {
        const c = clientes[i];
        console.log(
            `ID: ${c.id} | Nome: ${c.nome} | Email: ${c.email} | Telefone: ${c.telefone} | CPF: ${c.cpf}`
        );
    }
    menu();
}


function visualizarCliente() {
    perguntar("Digite o ID do cliente: ", (idStr) => {
        const id = +idStr;

        if (Number.isNaN(id)) {
            console.log("Erro: ID inválido.");
            return menu();
        }

        const pos = acharIndicePorID(id);
        if (pos === -1) {
            console.log("Cliente não encontrado.");
            return menu();
        }

        const c = clientes[pos];
        console.log(
            `ID: ${c.id} | Nome: ${c.nome} | Email: ${c.email} | Telefone: ${c.telefone} | CPF: ${c.cpf}`
        );
        menu();
    });
}


function editarCliente() {
    perguntar("Informe o ID do cliente: ", (idStr) => {
        const id = +idStr;

        if (Number.isNaN(id)) {
            console.log("Erro: ID inválido.");
            return menu();
        }

        const pos = acharIndicePorID(id);
        if (pos === -1) {
            console.log("Cliente não encontrado.");
            return menu();
        }

        const cliente = clientes[pos];

        perguntar(`Nome [${cliente.nome}]: `, (novoNome) => {
            perguntar(`Email [${cliente.email}]: `, (novoEmail) => {
                perguntar(`Telefone [${cliente.telefone}]: `, (novoTelefone) => {
                    perguntar(`CPF [${cliente.cpf}]: `, (novoCPF) => {

                        novoNome = novoNome.trim();
                        novoEmail = novoEmail.trim().toLowerCase();
                        novoTelefone = novoTelefone.trim();
                        novoCPF = novoCPF.trim();

                        if (novoNome) cliente.nome = novoNome;

                        if (novoEmail) {
                            if (!validarEmail(novoEmail)) {
                                console.log("Erro: Email inválido.");
                                return menu();
                            }
                            cliente.email = novoEmail;
                        }

                        if (novoTelefone) {
                            if (!validarTelefone(novoTelefone)) {
                                console.log("Erro: Telefone inválido.");
                                return menu();
                            }
                            cliente.telefone = novoTelefone.replace(/\D/g, "");
                        }

                        if (novoCPF) {
                            if (!validarCPF(novoCPF)) {
                                console.log("Erro: CPF inválido.");
                                return menu();
                            }
                            cliente.cpf = novoCPF.replace(/\D/g, "");
                        }

                        console.log("Cliente editado com sucesso!");
                        menu();
                    });
                });
            });
        });
    });
}


function deletarCliente() {
    perguntar("Digite o ID do cliente: ", (idStr) => {
        const id = +idStr;

        if (Number.isNaN(id)) {
            console.log("Erro: ID inválido.");
            return menu();
        }

        const pos = acharIndicePorID(id);
        if (pos === -1) {
            console.log("Cliente não encontrado.");
            return menu();
        }

        clientes.splice(pos, 1);
        console.log("Cliente deletado com sucesso.");
        menu();
    });
}


function pesquisarPorNome() {
    perguntar("Digite o nome para pesquisar: ", (termo) => {
        termo = termo.trim().toLowerCase();

        if (!termo) {
            console.log("Pesquisa vazia.");
            return menu();
        }

        let encontrou = false;

        for (let i = 0; i < clientes.length; i++) {
            if (clientes[i].nome.toLowerCase().includes(termo)) {
                const c = clientes[i];
                console.log(`ID: ${c.id} | Nome: ${c.nome} | Email: ${c.email}`);
                encontrou = true;
            }
        }

        if (!encontrou) {
            console.log("Nenhum cliente encontrado.");
        }

        menu();
    });
}


function menu() {
    mostrarMenu();
    perguntar("Escolha uma opção: ", (opcao) => {
        switch (opcao.trim()) {
            case "1":
                cadastrarCliente();
                break;
            case "2":
                listarClientes();
                break;
            case "3":
                visualizarCliente();
                break;
            case "4":
                editarCliente();
                break;
            case "5":
                deletarCliente();
                break;
            case "6":
                pesquisarPorNome();
                break;
            case "0":
                console.log("Saindo...");
                rl.close();
                break;
            default:
                console.log("Opção inválida.");
                menu();
        }
    });
}

menu();
