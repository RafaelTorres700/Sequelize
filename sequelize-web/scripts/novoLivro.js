
const url = "http://localhost:3001/livros";

const nome = document.getElementById("nome");
const imagem = document.getElementById("imagem");
const descricao = document.getElementById("descricao");
const preco = document.getElementById("preco");
const btnCriar = document.getElementById("btnCriar");

btnCriar.addEventListener("click", (event) => {
    event.preventDefault();

    const data = {
        nome: nome.value,
        imagem: imagem.value,
        descricao: descricao.value,        
        preco: preco.value
    };

    fetch(url, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(data)
    })
    .then(response => response.json())
    .then(response => alert(`Livro '${response.nome}' adicionado com sucesso!`));
    })
    
