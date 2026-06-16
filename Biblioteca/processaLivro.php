<?php

header("Content-Type: application/json");

$arquivoTxt = "livros.txt";

//GET
if($_SERVER["REQUEST_METHOD"] === "GET"){

    $livros = [];

    if(file_exists($arquivoTxt)){
        $linhas = file($arquivoTxt);
        $id = 1;

        foreach($linhas as $linha){
            $linha = trim($linha);

            if($linha){
                $partes = explode(" - ", $linha);

                $livros[] = [
                    "id" => $id++,
                    "titulo" => $partes[0],
                    "autor" => $partes[1] ?? "Desconhecido"
                ];
            }
        }
    }

    echo json_encode(["livros"=>$livros]);
    exit;
}

//POST
$dados = json_decode(file_get_contents("php://input"), true);

if(!$dados){
    http_response_code(400);
    echo json_encode(["mensagem"=>"JSON inválido"]);
    exit;
}

$titulo = trim($dados["titulo"] ?? "");
$autor = trim($dados["autor"] ?? "");

if(!$titulo){
    http_response_code(400);
    echo json_encode(["mensagem"=>"Título obrigatório"]);
    exit;
}

if(!$autor){
    http_response_code(400);
    echo json_encode(["mensagem"=>"Autor obrigatório"]);
    exit;
}

//salvar
$linha = $titulo . " - " . $autor . "\n";
file_put_contents($arquivoTxt, $linha, FILE_APPEND);

echo json_encode(["mensagem"=>"Livro cadastrado com sucesso"]);