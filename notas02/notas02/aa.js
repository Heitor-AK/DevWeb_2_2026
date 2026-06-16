const formAluno = document.querySelector ('form');
const spanErro = document.querySelector ('#erro');

formAluno.addEventListener ('submit', async (evento) =>{

    evento.preventDefault()

    const aluno = {};
    aluno.nome = document.querySelector('#nome').value.trim();
    aluno.nota1 = Number(document.querySelector('#nota1').value);
    aluno.nota2 = Number(document.querySelector('#nota2').value);

    aluno = {
        nome: document.querySelector('#nome').value.trim(),
        nota1: Number(document.querySelector('#nota1').value),
        nota2: Number(document.querySelector('#nota2').value) 
    };

    let erroValidacao = validar(aluno);
    if(erroValidacao){
        spanErro.textContent = erroValidacao;
        setTimeout(
            function(){spanErro.textContent="";}, 
            3000
        )
        return;
    }

    try{
        let resp = await fetch('processaAluno.php',{
            method: "POST",
            body: JSON.stringify(aluno),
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


    function limpaTudo (){

        document.querySelector ('#dadosAluno').textContent = "";
        document.querySelector ('#alunoMedia').textContent = "";
        document.querySelector ('#alunoGrau').textContent = "";
        document.querySelector ('#alunoNome').textContent = "";
    }

    function preencherDados ({nome, media, grau}){
        document.querySelector ('#dadosAluno').textContent = "Dados do Aluno";
        document.querySelector ('#alunoNome').textContent = `Nome: ${nome}`;
        document.querySelector ('#alunoMedia').textContent = `Média: ${media}`;
        document.querySelector ('#alunoMedia').textContent = `Grau: ${grau}`;
    }

    function validaDados({nome, nota1, nota2}){
        if(!nome) return "Preencha o nome.";
        if( Number.isNaN(nota1) || Number.isNaN(nota2) )
        return "Notas precisam conter valores numéricos";
        if( nota1<0 || nota1>10 || nota2<0 || nota2>10 )
        return "As notas devem estar entre 0 e 10.";
        return null;
    }
});