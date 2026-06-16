//Função para obter media
function obterMedia (nota1, nota2){
    let media=(nota1+nota2)/2;
    return media;
};
//Função para obter Grau
function obterGrau (media){
    if(media>=8)
        return "A";
    else if (media>=6)
        return "B";
    else if (media>=4)
        return "C";
    else if (media>=2)
        return "D";
    else
        return "E";
}
//Função para validar um aluno
function validaAluno ({nome, nota1, nota2}){
    if (!nome) return "Nome precisa ser preenchido";
    if (Number.isNaN (nota1) || Number.isNaN (nota2))
        return "Notas tem que ser um valor numérico";
    if (nota1<0 || nota1>10 || nota2<0 || nota2>10 )
        return "Notas tem que estar entre 0 e 10";
}

//função (limparElementos) para limpar o textContent de elementos a partir de uma classe
function limparElementos(nomeDaClasse){   
    const elementos = document.querySelectorAll(nomeDaClasse);
    elementos.forEach(elemento => {
        elemento.textContent="";
    });
}
//exportar as funções
export {obterMedia, obterGrau, validaAluno, limparElementos};