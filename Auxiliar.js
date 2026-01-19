/*

function deletarLivro() {
    perguntar("Digite o ID do livros: ", (idStr) => {
        const id = +idStr;

        if (Number.isNaN(id)) {
            console.log("Erro: ID inválido.");
            return menu();
        }

        const pos = acharIndicePorID(id);
        if (pos === -1) {
            console.log("Livro não encontrado.");
            return menu();
        }

        livros.splice(pos, 1);
        console.log("Livros deletado com sucesso.");
        menu();
    });
}*/

/*Emprestimos

function emprestarLivro(){

}

function devolverLivro(){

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

function listarEmprestimosAtivos(){

}
*/