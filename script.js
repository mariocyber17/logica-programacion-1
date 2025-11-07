const prompt = require("prompt-sync")();

let num1 = parseInt(prompt("Ingresa el número 1: "));
let num2 = parseInt(prompt("Ingresa el número 2: "));
let num3 = parseInt(prompt("Ingresa el número 3: "));


let menor = num1;
let medio = num2;
let mayor = num3;


if (menor > medio) {
  let temp = menor;
  menor = medio;
  medio = temp;
}


if (medio > mayor) {
  let temp = medio;
  medio = mayor;
  mayor = temp;
}

if (menor > medio) {
  let temp = menor;
  menor = medio;
  medio = temp;
}


console.log("De mayor a menor: " + mayor + ", " + medio + ", " + menor);
console.log("De menor a mayor: " + menor + ", " + medio + ", " + mayor);


if (num1 === num2 && num2 === num3) {
  console.log("Los tres números son iguales.");
} else if (num1 === num2 || num1 === num3 || num2 === num3) {
  console.log("Hay dos números iguales.");
} else {
  console.log("Todos los números son diferentes.");
}
