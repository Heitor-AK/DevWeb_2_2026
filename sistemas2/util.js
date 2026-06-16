function limparElementos(nomeDaClasse){
    let displays = document.querySelectorAll(nomeDaClasse);
    for (const elemento of displays) {
        elemento.textContent = "";
    }
}

function exibirErro (elementoDOM, msg, tempoDeExibicao){
    elementoDOM.textContent = msg;
    setTimeout(() => elementoDOM.textContent = '', tempoDeExibicao);
}

export {limparElementos, exibirErro};