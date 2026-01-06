function operador() {

    let operador1 = Number(prompt("Digite o primeiro número"));
    let operador2 = Number(prompt("Digite o segundo número"));
    let operacao = prompt("Escolha um operador aritmético: + , - , * , /");
    let resultado;

    switch (operacao) {
        case "+":
            resultado = operador1 + operador2;
            alert("Resultado: " + resultado);
            break;

        case "-":
            resultado = operador1 - operador2;
            alert("Resultado: " + resultado);
            break;

        case "*":
            resultado = operador1 * operador2;
            alert("Resultado: " + resultado);
            break;

        case "/":
            if (operador2 === 0) {
                alert("Não é possível dividir por zero");
            } else {
                resultado = operador1 / operador2;
                alert("Resultado: " + resultado);
            }
            break;

        default:
            alert("Operador inválido!");
    }
}

operador();
