//Importar métodos de imcFunc

//Recuperar o botão enviar e o span de erro

//Registrar (addEventListener) o evento click do botão 

    //*******Dentro de addEventListener */
    //Limpar os elementos de exibição
    
    //Montar um objeto pessoa a partir dos inputs
    
    //validar pessoa e exibir mensagem de erro por 3 segundos e sair se tiver erro
    
    //obter pessoa.imc e pessoa.classificacao
    
    //exibir dados da pessoa com o resultado
    
    //*******Dentro de addEventListener */

//Fim do addEventListener

//Função já pronta exibirDados
function exibirDados({nome, imc, classificacao}){
    document.querySelector('#dados').textContent = "Dados do pessoa";
    document.querySelector('#pessoaNome').textContent = `Nome: ${nome}`;
    document.querySelector('#pessoaImc').textContent = `Grau: ${imc}`;
    document.querySelector('#pessoaClassificacao').textContent = `Classificação: ${classificacao}`;
}