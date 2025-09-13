// Elimina o array 'const livros' que você possuía anteriormente.
// A função seguinte irá buscar os dados do localStorage
function obterLivros() {
    const dadosLivros = localStorage.getItem('livros');
    return dadosLivros ? JSON.parse(dadosLivros) : [];
}

const containerCatalogo = document.querySelector('.catalog-grid');

function exibirLivros() {
    // Atualmente, a função busca os livros do localStorage
    const colecaoLivros = obterLivros();

    // Limpa o conteúdo presente da grade para prevenir duplicações
    containerCatalogo.innerHTML = '';

    // Caso não existam livros, mostra uma mensagem
    if (colecaoLivros.length === 0) {
        containerCatalogo.innerHTML = '<p style="text-align: center;">Sem livros.</p>';
        return;
    }

    // Percorre cada livro e constrói o HTML do cartão
    colecaoLivros.forEach(obra => {
        const cartaoHTML = `
            <div class="book-card">
                <img class="book-image" src="${obra.imagem}" alt="Capa da Obra: ${obra.titulo}">
                <div class="book-info">
                    <h3 class="book-title">${obra.titulo}</h3>
                    <p class="book-author">por ${obra.autor}</p>
                    <p class="book-price">R$ ${obra.preco.toFixed(2).replace('.', ',')}</p>
                </div>
            </div>
        `;
        containerCatalogo.innerHTML += cartaoHTML;
    });
}

// Executa a função para exibir a coleção quando a página carregar
exibirLivros();