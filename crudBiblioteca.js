//CRUD Biblioteca

const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
});                                                 //OK

let livros = [];
let emprestimos = [];
let proxIdLivro = 1;
let proxIdEmprestimo = 1;                           //OK

function perguntar(texto, callback) {
    rl.question(texto, (resposta) => {
        callback(resposta);
    });
}                                                   //OK

function acharIndicePorIDLivro(id) {
    for (let i = 0; i < livros.length; i++) {
        if (livros[i].id === id) {
            return i;
        }
    }
    return -1;
}               

function acharIndicePorIDEmprestimo(id) {
    for (let i = 0; i < livros.length; i++) {
        if (emprestimos[i].id === id) {
            return i;
        }
    }
    return -1;
}   //OK

function mostrarMenu() {
    console.log("\n=============================");
    console.log("    CRUD Biblioteca Escolar");
    console.log("==============================");
    console.log("1) Cadastrar livro");
    console.log("2) Listar livros");
    console.log("3) Visualizar livro (por ID)");
    console.log("4) Editar livro");
    console.log("5) Deletar livro");
    console.log("6) Emprestar livro");
    console.log("7) Devolver Livro");
    console.log("8) Listar Empréstimos");
    console.log("9) Listar Empréstimos Ativos");
    console.log("0) Sair");
    console.log("==============================");
}                                                   //OK

function cadastrarLivro() {
    console.log("\nCADASTRAR LIVRO");

    perguntar("Título: ", (titulo) => {
        perguntar("Autor: ", (autor) => {
            perguntar("Ano: ", (anoStr) => {
                    
                    const ano = +anoStr;
                    disponivel = true;

                    if (!titulo || !autor || Number.isNaN(ano)) {
                        console.log("ERRO: Preencha todos os campos corretamente.");
                        return menu();
                    }

                    for (let i = 0; i < livros.length; i++) {
                        if (livros[i].titulo === titulo) {
                            console.log("ERRO: Esse livro já está cadastrado.");
                            return menu();
                        }
                    }

                    const livro = {
                        id: proxIdLivro,
                        titulo: titulo,
                        autor: autor,
                        ano: ano,
                        disponivel: disponivel,
                    };


                    livros.push(livro);
                    proxIdLivro++;

                    console.log("Livros cadastrado com sucesso! ID:", livro.id);
                    menu();
            });
        });
    });
}                                                   //OK

function listarLivros() {
    console.log("\nLISTA DE LIVROS");

    if (livros.length === 0) {
        console.log("Nenhum livros cadastrado.");
        return menu();
    }

    for (let i = 0; i < livros.length; i++) {
        const c = livros[i];
        console.log(
            `ID: ${c.id} | Titulo: ${c.titulo} | Autor: ${c.autor} | Ano: ${c.ano} | Disponível: ${c.disponivel}`
        );
    }
    menu();
}                                                   //OK

function visualizarLivro() {
    perguntar("Digite o ID do livro: ", (idStr) => {
        const id = +idStr;

        if (Number.isNaN(id)) {
            console.log("Erro: ID inválido.");
            return menu();
        }

        const pos = acharIndicePorIDLivro(id);
        if (pos === -1) {
            console.log("Livro não encontrado.");
            return menu();
        }

        const c = livros[pos];
        console.log(
            `ID: ${c.id} | Título: ${c.titulo} | Autor: ${c.autor} | Ano: ${c.ano} | Disponível: ${c.disponivel}`
        );
        menu();
    });
}                                                   //OK

function editarLivro() {
    perguntar("Informe o ID do livro: ", (idStr) => {
        const id = +idStr;

        if (Number.isNaN(id)) {
            console.log("Erro: ID inválido.");
            return menu();
        }

        const pos = acharIndicePorIDLivro(id);
        if (pos === -1) {
            console.log("Livro não encontrado.");
            return menu();
        }

        const livro = livros[pos];

        perguntar(`Título [${livro.titulo}]: `, (novoTitulo) => {
            perguntar(`Autor [${livro.autor}]: `, (novoAutor) => {
                perguntar(`Ano [${livro.ano}]: `, (novoAnoStr) => {

                        if (novoTitulo) {
                            livro.titulo = novoTitulo;
                        }

                        if (novoAutor) {
                            livro.autor = novoAutor;
                        }
                        novoAnoStr = novoAnoStr;       //Number(anoStr)
                        if (novoAnoStr) {
                            const nAno = Number(novoAnoStr)
                            if (Number.isNaN(nAno)) {
                                console.log("Erro, dados incorretos")
                            }
                            livro.ano = novoAnoStr;
                        }

                        for (let i = 0; i < livros.length; i++) {
                                if (livros[i].titulo === novoTitulo) {
                                console.log("ERRO: Livro já cadastrado, vacilão");
                                return menu();
                            }
                        }

                        console.log("Livro editado com sucesso!")
                        menu();    

                        
                });
            });
        });
    });
}                                                           //OK

function deletarLivro() {
    perguntar("Digite o ID do livro: ", (idStr) => {
        const id = +idStr;

        if (Number.isNaN(id)) {
            console.log("Erro: ID inválido.");
            return menu();
        }

        const pos = acharIndicePorIDLivro(id);
        if (pos === -1) {
            console.log("Livro não encontrado.");
            return menu();
        }

        livros.splice(pos, 1);
        console.log("Livro deletado com sucesso.");
        menu();
    });
}                                                       //OK

function emprestarLivro() { 
    console.log("\n EMPRESTAR LIVRO\n LISTA DE LIVROS:\n");
    perguntar("Livro ID: ", (livroId) => {
        perguntar("Nome do aluno: ", (aluno) => {
            perguntar("Data do empréstimo: ", (dataStr) => {    //19.01
                    
                    const data = +dataStr;
                    statu = "ATIVO";

                    if (!livroId || !aluno || Number.isNaN(data)) {
                        console.log("ERRO: Preencha todos os campos.");
                        return menu();
                    }

                    for (let i = 0; i < livros.length; i++) {
                        if (livros[i].disponivel === false) {
                            console.log("ERRO: Esse livro esta emprestado.");
                            return menu();
                        }
                    }

                    const emprestimo = {
                        id: proxIdEmprestimo,
                        livroId: livroId,
                        aluno: aluno,
                        data: data,
                        dias: 0,
                        statu: statu
                    };

                    
                    emprestimos.push(emprestimo);
                    proxIdEmprestimo++;
                    livros[livroId-1].disponivel = false;
                    console.log("Empréstimos realizado com sucesso! ID:", emprestimo.id);
                    menu();
            });
        });
    });
}                                                                   //OK    

function devolverLivro() {
    perguntar("Digite o ID do empréstimo: ", (idStr) => {
        const id = +idStr;
        const pos = acharIndicePorIDEmprestimo(id);
        if (pos === -1) {
            console.log("Livro não encontrado.");
            return menu();
        }
        emprestimos[pos].statu = "FINALIZADO"
        perguntar("Quantos dias ele ficou com o livro?", (diasStr) =>{
            const dias = Number(diasStr);
                 if (Number.isNaN(id)) {
            console.log("Erro: ID inválido.");
            return menu();
        }
            emprestimos[pos].dias = dias;
            emprestimos[pos].statu = "FINALIZADO "

            const idxLivro = acharIndicePorIDLivro(emprestimos[pos].livroId)
            if(idxLivro !== -1){
                livros[idxLivro].disponivel = true;
            }
            let multa = 0;
            if(dias < 7){
                console.log("Sem multa")
            }
            multa = 10;
        })
        
        
    });
    menu();
}    

function listarEmprestimos() {
    console.log("\nLISTA DE EMPRÉSTIMOS");

    if (emprestimos.length === 0) {
        console.log("Nenhum empréstimo ativo.");
        return menu();
    }

    for (let i = 0; i < emprestimos.length; i++) {
        const c = emprestimos[i];
        console.log(
            `ID: ${c.id} | Livro ID: ${c.livroId} | Nome do aluno: ${c.aluno} | Dias: ${c.dias} | Statu: ${c.statu} |Dias: ${c.dias}`
        );
    }
    menu();
}   

function menu() {
    mostrarMenu();
    perguntar("Escolha uma opção: ", (opcao) => {
        switch (opcao.trim()) {
            case "1":
                cadastrarLivro();
                break;
            case "2":
                listarLivros();
                break;
            case "3":
                visualizarLivro();
                break;
            case "4":
                editarLivro();
                break;
            case "5":
                deletarLivro();
                break;
            case "6":
                emprestarLivro();
                break;
            case "7":
                devolverLivro();
                break;
            case "8":
                listarEmprestimos();
                break;
            case "9":
                listarEmprestimosAtivos();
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

