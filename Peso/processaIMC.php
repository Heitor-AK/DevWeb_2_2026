<?php
declare(strict_types=1);
require_once 'imcFunc.php';
header("Content-Type:application/json;charset=UTF-8");
$info = file_get_contents('php://input');
$pessoa = json_decode( $info, true);

if( !$pessoa)
    responder(400, [ "erro" => "Problemas de conversão com JSON."]);

if( ! isset($pessoa['nome'], $pessoa['altura'], $pessoa['peso']) )
    responder(400, [ "erro" => "Nem todos os valores vieram."]);

if( $pessoa['nome'] === "")
    responder(400, [ "erro" => "O nome precisa ser preenchido."]);

if( ! ( is_numeric($pessoa['altura']) && is_numeric($pessoa['peso']) ) )
    responder(400, [ "erro" => "Altura e peso precisam conter valores numéricos."]);

$altura = (float) $pessoa['altura'];
$peso = (int) $pessoa['peso'];

if($altura<0.30 || $altura>2.5)
    responder(400, ["erro" => "A altura precisa estar entre 0,30 e 2,50 metros."]);

if($peso<10 || $peso>300)
    responder(400, ["erro" => "O peso precisa estar entre 10 e 300Kg."]);

$nome = $pessoa['nome'];
$imc = obterimc( $peso, $altura );
obterClassificacao( $imc );

$pessoa['imc'] = $imc;
$pessoa['classificacao'] = obterClassificacao( $imc );

responder( 200, $pessoa);