let cardContainer = document.querySelector(".card-container");
let inputBusca = document.querySelector("#input-busca");
let dados = [];

 // Função para carregar os dados do JSON apenas uma vez
 async function carregarDados() {
    let resposta = await fetch("data.json");
    dados = await resposta.json();
    redenrizarCards(dados);
 }

 function iniciarBusca() {
    let termoBusca = inputBusca.value.toLowerCase();

    if (termoBusca.trim() === "") {
        // Se a busca estiver vazia, mostra todos os cards
        redenrizarCards(dados);
        return;
    }

    let dadosFiltrados = dados.filter(dado => {
        return dado.nome.toLowerCase().includes(termoBusca) || 
               dado.descricao.toLowerCase().includes(termoBusca);
    });

    redenrizarCards(dadosFiltrados);
    
 }

 function redenrizarCards(dadosParaRenderizar) {
    // Limpa o container antes de adicionar novos cards
    cardContainer.innerHTML = "";

    for (let dado of dadosParaRenderizar){
        let article = document.createElement("article");
        article.classList.add("card");
        article.innerHTML = `
        <h2>${dado.nome}</h2>
        <p>${dado.descricao}</p>
        <p>Ano de criação: ${dado.data_criacao}</p>
        <a href="${dado.link}"target="_blank">Saiba Mais</a>
        `
        cardContainer.appendChild(article);
    }
}

// Chama a função para carregar os dados assim que a página carregar
carregarDados();
