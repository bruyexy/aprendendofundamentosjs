function classificarNota() {
    let nota = Number(prompt("Digite sua nota de 0 a 10:"));

    if (nota < 0 || nota > 10 || isNaN(nota)) {
        alert("Nota inválida");
    } else if (nota <= 4) {
        alert("Nota baixa");
    } else if (nota <= 7) {
        alert("Nota média");
    } else {
        alert("Nota alta");
    }
}

classificarNota();
