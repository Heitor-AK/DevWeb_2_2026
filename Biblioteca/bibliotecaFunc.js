function validaLivro({titulo, autor}){
    if(!titulo) return "Título obrigatório";
    if(!autor) return "Autor obrigatório";
}

function limparElementos(classe){
    const elementos = document.querySelectorAll(classe);
    elementos.forEach(el => el.textContent = "");
}

export { validaLivro, limparElementos };