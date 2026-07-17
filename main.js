let numero1 = Number(prompt("Ingrese su primer número:"));
let numero2 = Number(prompt("Ingrese su segundo número:"));
let numero3 = Number(prompt("Ingrese su tercer número:"));

if (isNaN(numero1) || isNaN(numero2) || isNaN(numero3)) {
    console.log("Error: Debe ingresar únicamente números.");
} else {
    if (numero1 === numero2 && numero2 === numero3) {
        console.log("Los tres números son iguales.");
    } else {
        let numeros = [numero1, numero2, numero3];
        numeros.sort(function (a, b) {
            return a - b;
        });

        console.log("De menor a mayor:");
        console.log(numeros.join(", "));

        console.log("De mayor a menor:");
        console.log([...numeros].reverse().join(", "));
    }
}
