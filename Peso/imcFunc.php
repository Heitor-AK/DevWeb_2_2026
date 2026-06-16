<?php
declare (strict_types=1);

function obterimc(int $peso, float $altura) {
$imc = $peso/($altura*$altura);
return $imc;
}

function obterClassificacao($imc) {
if ($imc<18.5) return "Magrão";
elseif ($imc<24.9) return "Ta bão demazi";
elseif ($imc<29.9) return "Ta cheinho em";
elseif ($imc<34.9) return "Gordo";
elseif ($imc<39.9) return "Muito Gordo";
else return "Marques";
}

function responder( int $codStatus, array|null $info):void{
    http_response_code( $codStatus );
    die( json_encode( $info, JSON_UNESCAPED_UNICODE, JSON_UNESCAPED_SLASHES ));
}