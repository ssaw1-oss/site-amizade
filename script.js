// Lista de mensagens carinhosas. 
// ADICIONE SUAS PRÓPRIAS MENSAGENS DENTRO DAS ASPAS!
const mensagens = [
    "Sua risada melhora qualquer dia ruim.",
    "Obrigado por estar comigo nos momentos difíceis.",
    "Nossas memórias são meu tesouro favorito.",
    "Você é o irmão que a vida me deu.",
    "Admiro muito sua força e dedicação.",
    "O mundo precisa de mais pessoas como você."
];

function gerarMensagem() {
    // Pega o elemento do parágrafo no HTML
    const textoElemento = document.getElementById("mensagem-do-dia");
    
    // Escolhe um número aleatório baseado no tamanho da lista
    const indiceAleatorio = Math.floor(Math.random() * mensagens.length);
    
    // Muda o texto do site
    textoElemento.innerText = mensagens[indiceAleatorio];
    
    // Efeito visual simples (piscar)
    textoElemento.style.opacity = 0;
    setTimeout(() => {
        textoElemento.style.opacity = 1;
    }, 200);
}