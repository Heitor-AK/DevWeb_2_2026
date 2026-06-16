'use strict';

import { validaLivro, limparElementos } from "./bibliotecaFunc.js";

const form = document.querySelector('#formLivro');
const spanErro = document.querySelector('#erro');
const resposta = document.querySelector('#resposta');
const divLivros = document.querySelector('#divLivros');

//carregar ao abrir
(()=>{
    carregarLivros();
})();

//evento submit
form.addEventListener('submit', async function(e){
    e.preventDefault();

    limparElementos('#resposta');

    let livro = {
        titulo: document.querySelector('#titulo').value.trim(),
        autor: document.querySelector('#autor').value.trim()
    };

    let erro = validaLivro(livro);
    if(erro){
        spanErro.textContent = erro;
        setTimeout(()=> spanErro.textContent="",3000);
        return;
    }

    try{
        const resp = await fetch('processaLivro.php', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(livro)
        });

        if(!resp.ok)
            throw new Error(`Erro: ${resp.status}`);

        const dados = await resp.json();

        resposta.textContent = dados.mensagem;

        carregarLivros();

    }catch(err){
        spanErro.textContent = err.message;
        setTimeout(()=> spanErro.textContent="",3000);
    }
});

//buscar livros
async function carregarLivros(){
    try{
        const resp = await fetch('processaLivro.php');

        if(!resp.ok)
            throw new Error(`Erro: ${resp.status}`);

        const dados = await resp.json();

        montarLista(dados.livros);

    }catch(erro){
        spanErro.textContent = erro.message;
        setTimeout(()=> spanErro.textContent="",3000);
    }
}

//montar lista
function montarLista(livros){

    while(divLivros.firstChild)
        divLivros.removeChild(divLivros.firstChild);

    livros.forEach(livro => {

        const {id, titulo, autor} = livro;

        const ul = document.createElement('ul');

        const liId = document.createElement('li');
        const liTitulo = document.createElement('li');
        const liAutor = document.createElement('li');

        liId.innerHTML = `<strong>Id:</strong> ${id}`;
        liTitulo.innerHTML = `<strong>Título:</strong> ${titulo}`;
        liAutor.innerHTML = `<strong>Autor:</strong> ${autor}`;

        const linha = document.createElement('hr');

        ul.append(liId, liTitulo, liAutor, linha);
        divLivros.appendChild(ul);
    });
}