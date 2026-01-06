
let Num1 = Number(prompt("Digite o primeiro número: "));
let Num2 = Number(prompt("Digite o segundo número: "));

if (isNaN(Num1) || isNaN(Num2)) {
  alert(" digite apenas números.");
} else if (Num1 > Num2) {
  alert("O primeiro número é maior que o segundo.");
} else if (Num1 < Num2) {
  alert("O segundo número é maior que o primeiro.");
} else {
  alert("Os dois números são iguais.");
}
