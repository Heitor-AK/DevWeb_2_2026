'use strict';
import { exibirErro } from "../util.js";
const divFilmes = document.querySelector('#divFilmes');
const spanErro = document.querySelector('#erro');

//IIFE (funções auto invocáveis) + defer
(()=>{ //declaração
    fetch('filmes.json')
    .then (resp => {
        console.log (resp)
        if(!resp.ok)
            throw new Error (`Erro: ${resp.status} - ${resp.statusText}`)
        return resp.json()
    })
    .then( dados => {
        console.log (dados)
        montarListaDeFilmes (dados.filmes)
    })
    .catch (erro => exibirErro(spanErro, erro.message, 3000))
})();

function montarListaDeFilmes (filmes){
    
    while(divFilmes.firstChild)
        divFilmes.removeChild(divFilmes.firstChild);

    filmes.forEach(filme => {
        const {id, titulo, resumo, generos, elenco, lancamento} = filme;
        const ulFilme = document.createElement ('ul');

        const [liId, liTitulo, liResumo, liGeneros, liElenco, liLancamento] =
        ['li','li','li','li','li','li'].map(li => document.createElement(li));

        /*
        const liId = document.createElement ('li');
        const liTitulo = document.createElement ('li');
        const liResumo = document.createElement ('li');
        const liGeneros = document.createElement ('li');
        const liElenco = document.createElement ('li');
        const liLancamento = document.createElement ('li');
        */

        liId.innerHTML = `<strong>Id: </strong>${id}`;
        liTitulo.innerHTML = `<strong>Título: </strong>${titulo}`;
        liResumo.innerHTML = `<strong>Resumo: </strong>${resumo}`;
        liLancamento.innerHTML = `<strong>Lançamento: </strong>${lancamento.dia} (${lancamento.pais})`;

        liGeneros.innerHTML = `<strong>Genêros: </strong>`;
        const ulGeneros = document.createElement('ul'); //Criei uma sublista de generos
        liGeneros.appendChild(ulGeneros); //Pendurei a sublista em liGeneros
        generos.forEach(genero=>{ //Percorri os generos e preenchi a sublista
            const li = document.createElement('li');
            li.textContent = genero;
            ulGeneros.appendChild(li);
        }) 

        liElenco.innerHTML = `<strong>Elenco: </strong>`;
        const ulElenco = document.createElement('ul'); //Criei uma sublista de elenco
        liElenco.appendChild(ulElenco); //Pendurei a sublista em liGeneros
        elenco.forEach(pessoa =>{
            const li = document.createElement('li');
            li.textContent = pessoa.ator;
            ulElenco.appendChild(li);
        })

        const linha = document.createElement('hr');

        ulFilme.append(liId, liTitulo, liResumo, liGeneros, liElenco, liLancamento, linha);
        divFilmes.appendChild(ulFilme);
    });
}