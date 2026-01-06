function IMC() {
    let peso = Number(prompt("Digite seu peso:"));
    let altura = Number(prompt("Digite sua altura em metros (ex: 1.70):"));
    let imc = peso / (altura * altura);

    if (imc < 18.5) {
        alert("Você está abaixo do peso");
    } else if (imc >= 18.5 && imc <= 24.9) {
        alert("Seu peso está normal");
    } else {
        alert("Você está acima do peso");
    }
}

IMC();
