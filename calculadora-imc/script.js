function calcularIMC() {
    // Captura dos valores
    let peso = parseFloat(document.getElementById("peso").value);
    let altura = parseFloat(document.getElementById("altura").value);

    // Validação simples
    if (isNaN(peso) || isNaN(altura) || altura <= 0) {
        document.getElementById("resultado").innerText = "Preencha os dados corretamente.";
        document.getElementById("classificacao").innerText = "";
        return;
    }

    // Cálculo do IMC
    let imc = peso / (altura * altura);

    // Exibir resultado
    document.getElementById("resultado").innerText =
        "Seu IMC é: " + imc.toFixed(2);

    // Classificação
    let classificacao = "";

    if (imc < 18.5) {
        classificacao = "Abaixo do peso";
    } else if (imc < 25) {
        classificacao = "Peso normal";
    } else if (imc < 30) {
        classificacao = "Sobrepeso";
    } else if (imc < 35) {
        classificacao = "Obesidade grau I";
    } else if (imc < 40) {
        classificacao = "Obesidade grau II";
    } else {
        classificacao = "Obesidade grau III";
    }

    document.getElementById("classificacao").innerText = classificacao;
}
