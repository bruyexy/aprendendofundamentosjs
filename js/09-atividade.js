function multiplico() {
    let number1 = Number(prompt("Digite o primeiro número:"));
    let number2 = Number(prompt("Digite o segundo número:"));

    let resto = number1 % number2;

    if (resto === 0) {
        alert(number1 + " é múltiplo de " + number2);
    } else {
        alert(number1 + " não é múltiplo de " + number2);
    }
}

multiplico();
