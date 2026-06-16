const formPessoa = document.querySelector('#btnEnviar');
const spanErro = document.querySelector('#erro');

formPessoa.addEventListener('click', async e => {

    let pessoa = {
        nome: document.querySelector('#nome').value.trim(),
        altura: Number(document.querySelector('#altura').value),
        peso: Number(document.querySelector('#peso').value) 
    };

    let erroValidacao = validar(pessoa);
    if(erroValidacao){
        spanErro.textContent = erroValidacao;
        setTimeout(
            function(){spanErro.textContent="";}, 
            3000
        )
        return;
    }

    try{
        let resp = await fetch('processaIMC.php',{
            method: "POST",
            body: JSON.stringify(pessoa),
            headers: { "Content-Type":"application/json;charset=UTF-8" }
        });

        let dados = null;
        try{
            dados = await resp.json();
        }catch{
            //Não deu p/ transformar em JSON
        }

        if( !resp.ok ){
            let msg = `URL: ${resp.url} - ${resp.status} - ${resp.statusText}`;
            if(dados?.erro) msg = dados.erro;
            throw new Error( msg );
        }

        if(!dados)
            throw new Error('Informações espradas do servidor ausentes.')
        preencherDados(dados);
    }catch(erro){
        spanErro.textContent = erro.message;
        setTimeout(()=>spanErro.textContent="", 3000)
    }

})

//Criar as funções validar, limparSpans, preencherDados
function limparSpans(){
    let displays = document.querySelectorAll('.info');
    displays.forEach( elemento => elemento.textContent = "");
}

function preencherDados({nome, imc, classificacao}){
    document.querySelector('#dados').textContent = "Dados do aluno";
    document.querySelector('#pessoaNome').textContent = `Nome: ${nome}`;
    document.querySelector('#pessoaIMC').textContent = `IMC: ${imc.toFixed(2)}`;
    document.querySelector('#pessoaClassificacao').textContent = `Classificação: ${classificacao}`;
}

function validar({nome, altura, peso}){
    if(!nome) return "Preencha o nome.";
    if( Number.isNaN(altura) || Number.isNaN(peso) )
        return "Notas precisam conter valores numéricos";
    if(altura<0.30 || altura>2.5)
        return "A altura precisa estar entre 0,30 e 2,50 metros.";
    if(peso<10 || peso>300)
        return "O peso precisa estar entre 10 e 300Kg.";
    return null;
}