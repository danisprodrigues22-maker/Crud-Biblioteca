/*C - CREATE
R - READ
U - UPDATE
D - DELETE 
*/

//CADASTRO DE CARRO  LOCADORA

const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
})

let carros = [];
let proximoId = 1;

function mostrarMenu() {
    console.log("\n=============================");
    console.log("CRUD - LOCADORA DE CARROS");
    console.log("==============================");
    console.log("1) Cadastar carro");
    console.log("2) Listar carros");
    console.log("3) Vizualizar carro (por ID)");
    console.log("4) Editar um carro");
    console.log("5) Deletar um carro");
    console.log("0 Sair");
    console.log("==============================");
}

function perguntar(texto, callback) {
    rl.question(texto, (resposta) => {
        callback(resposta);
    })

}

function acharIndicePorID(id) {
    for (let i = 0; i < carros.length; i++) {                      //usar no vizualizar
        if (carros[i].id === id) {
            return i;
        }
    }
    return -1;
}

function cadastrarCarro() {
    console.log("\n Cadastrar Carro")
    perguntar("Marca: ", (marca) => {
        perguntar("Modelo: ", (modelo) => {
            perguntar("Ano: ", (anoStr) => {
                perguntar("Placa: ", (placa) => {
                    marca = marca.trim();
                    modelo = modelo.trim();
                    const ano = +anoStr;       //Number(anoStr)             
                    placa = placa.trim().toUpperCase();

                    if (!marca || !modelo || !placa || Number.isNaN(ano)) {
                        console.log("ERRO: Dados errados, Vacilão");
                        return menu();

                    }

                    for (let i = 0; i < carros.length; i++) {
                        if (carros[i].placa === placa) {
                            console.log("ERRO: Placa já cadastrada, vacilão");
                            return menu();
                        }
                    }

                    const carro = {
                        id: proximoId,
                        marca: marca,
                        modelo: modelo,
                        ano: ano,
                        placa: placa,

                    }

                    carros.push(carro);
                    proximoId++;

                    console.log("Carro cadastrado com sucesso!!!! ID: ", carro.id);

                    menu();

                })
            })
        })
    })
}

function listarCarros() {
    console.log("LISTAR CARROS");

    if (carros.length === 0) {
        console.log("Nenhum Carro cadastrado.");
        return menu()
    }

    for (let i = 0; i < carros.length; i++) {
        const c = carros[i];
        console.log(
            "ID: ", c.id,
            "| Marca: ", c.marca,
            "| Modelo: ", c.modelo,
            "| Ano: ", c.ano,
            "| Placa:", c.placa
        )
    }
    menu()
}

function vizualizarCarro() {
    perguntar("Informe o ID do carro que deseja vizualizar: ", (idStr) => {
        //id = id.trim();
        const id = +idStr;
        if (Number.isNaN(id)) {
            console.log("Erro: ID inválido, Vacilão");
            return menu();
        }

        const posicao = acharIndicePorID(id)
        if (posicao === -1) {
            console.log("Carro não encontrado");
            return menu();
        }
        const c = carros[posicao];
        console.log(
            "ID: ", c.id,
            "| Marca: ", c.marca,
            "| Modelo: ", c.modelo,
            "| Ano: ", c.ano,
            "| Placa:", c.placa
        )
        menu();
    })

}

function editarCarro() {
    perguntar("Informe o ID do carro que deseja editar: ", (idStr) => {
        //id = id.trim();
        const id = +idStr;
        if (Number.isNaN(id)) {
            console.log("Erro: ID inválido, Vacilão");
            return menu();
        }

        const posicao = acharIndicePorID(id)
        if (posicao === -1) {
            console.log("Carro não encontrado");
            return menu();
        }


        const carro = carros[posicao];

        perguntar("Marca: ", (novaMarca) => {
            perguntar("Modelo: ", (novoModelo) => {
                perguntar("Ano: ", (novoAnoStr) => {
                    perguntar("Placa: ", (novaPlaca) => {



                        novaMarca = novaMarca.trim();
                        if (novaMarca) {
                            carro.marca = novaMarca;
                        }

                        novoModelo = novoModelo.trim();
                        if (novoModelo) {
                            carro.modelo = novoModelo;
                        }
                        novoAnoStr = novoAnoStr;       //Number(anoStr)
                        if (novoAnoStr) {
                            const nAno = Number(novoAnoStr)
                            if (Number.isNaN(nAno)) {
                                console.log("Erro: valor errado, vacilão")
                            }
                            carro.ano = novoAnoStr;
                        }

                        for (let i = 0; i < carros.length; i++) {
                                if (carros[i].placa === novaPlaca) {
                                console.log("ERRO: Placa já cadastrada, vacilão");
                                return menu();
                            }
                        }

                        novaPlaca = novaPlaca.trim().toUpperCase();
                        if (novaPlaca) {
                            

                            carro.placa = novaPlaca;
                        }

                        console.log("Carro editado com sucesso!")
                        menu();

                    })
                })
            })
        })
    })


}

function deletarCarro() {
    console.log("Deletar Carro");
    perguntar("Digite o ID: ", (idStr) => {
        const id = +idStr;
        if (Number.isNaN(id)) {
            console.log("Erro: ID inválido, Vacilão");
            return menu()

        }

        const posicao = acharIndicePorID(id)
        if (posicao === -1) {
            console.log("Carro não encontrado");
            return menu();
        }
        carros.splice(posicao, 1)
        console.log("Deletado com sucesso");
        menu();
    })
}

/*function sair(){
    console.log("Saindo do Menu...")
    //esperar 2 segundos
    //return 0
}
*/

function menu() {
    mostrarMenu();

    perguntar("Escolha uma opção: ", (opcao) => {
        opcao = opcao.trim();
        switch (opcao) {
            case "1":
                cadastrarCarro();
                break;
            case "2":
                listarCarros();
                break;
            case "3":
                vizualizarCarro();
                break;
            case "4":
                editarCarro();
                break;
            case "5":
                deletarCarro();
                break
            case "0":
                console.log("Saindo ..");
                rl.close();
                break;
            default:
                console.log("Opção Inválida");
                menu()
        }

    });
}

menu();