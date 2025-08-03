// 1.	Pide al usuario un número y determina si es par o impar y si es positivo o negativo.
let numero = parseInt(prompt("Introduce un número:"));
if (isNaN(numero)) {
    document.write("Por favor, introduce un número válido.");
}else{
    if (numero % 2 === 0) {
        document.write("El número " + numero + " es par.");
    } else {
        document.write("El número " + numero + " es impar.");
    }

    if (numero > 0) {
        document.write(" Además, es positivo.");
    } else if (numero < 0) {
        document.write(" Además, es negativo.");
    } else {
        document.write(" El número es cero, que no es ni positivo ni negativo.");
    }
}

//2.	Pide al usuario dos números y determina cual es el número mayor y cual es el menor.
let numero1 = parseInt(prompt("Introduce el primer número:"));
let numero2 = parseInt(prompt("Introduce el segundo número:"));
if (isNaN(numero1) || isNaN(numero2)) {
    document.write("Por favor, introduce números válidos.");
}
else {
    if (numero1 > numero2) {
        document.write("El número mayor es " + numero1 + " y el menor es " + numero2 + ".");
    } else if (numero1 < numero2) {
        document.write("El número mayor es " + numero2 + " y el menor es " + numero1 + ".");
    } else {
        document.write("Ambos números son iguales.");
    }
}

// 3.	Pide al usuario que digite un numero del 1 al 7 y Realiza el código correspondiente para saber cuál es el dia de la semana correspondiente al número digitado;
let dia = parseInt(prompt("Introduce un número del 1 al 7 para saber el día de la semana:"));
switch (dia) {
    case 1:
        document.write("El día correspondiente es Lunes.");
        break;
    case 2:
        document.write("El día correspondiente es Martes.");
        break;
    case 3:
        document.write("El día correspondiente es Miércoles.");
        break;
    case 4:
        document.write("El día correspondiente es Jueves.");
        break;
    case 5:
        document.write("El día correspondiente es Viernes.");
        break;
    case 6:
        document.write("El día correspondiente es Sábado.");
        break;
    case 7:
        document.write("El día correspondiente es Domingo.");
        break;
    default:
        document.write("Por favor, introduce un número válido del 1 al 7.");
}

// 4.	 Se necesita clasificar la etapa de una persona solo pidiéndole como dato su edad. (Si la edad es menor de 18 es adolente), (si la edad está en el rango de 18 a 28 es adulto adolecente), (si la edad está entre 29 a 49 es adulto), (si la edad está entre 50 en adelante es adulto mayor).
let edad = parseInt(prompt("Introduce tu edad:"));
if (isNaN(edad)) {
    document.write("Por favor, introduce una edad válida.");
}
else {
    if (edad < 18) {
        document.write("Eres un adolescente.");
    } else if (edad >= 18 && edad <= 28) {
        document.write("Eres un adulto adolescente.");
    } else if (edad >= 29 && edad <= 49) {
        document.write("Eres un adulto.");
    } else if (edad >= 50) {
        document.write("Eres un adulto mayor.");
    } else {
        document.write("Edad no válida.");
    }
}

// Realice una factura de venta, ingrese el valor de 3 productos y calcule lo siguiente:
// si paga en efectivo paga el valor total.
// si paga con cupón realice un 3% de descuento
// si paga a crédito aumente el 5% al total.
let producto1 = parseFloat(prompt("Introduce el valor del primer producto:"));
let producto2 = parseFloat(prompt("Introduce el valor del segundo producto:"));
let producto3 = parseFloat(prompt("Introduce el valor del tercer producto:"));
if (isNaN(producto1) || isNaN(producto2) || isNaN(producto3)) {
    document.write("Por favor, introduce valores válidos para los productos.");
}
else {
    let total = producto1 + producto2 + producto3;
    let metodoPago = prompt("¿Cómo deseas pagar? (efectivo, cupón, crédito)").toLowerCase();

    switch (metodoPago) {
        case "efectivo":
            document.write("El total a pagar es: $" + total.toFixed(2));
            break;
        case "cupón":
            let descuento = total * 0.03;
            let totalConDescuento = total - descuento;
            document.write("El total a pagar con el cupón es: $" + totalConDescuento.toFixed(2));
            break;
        case "crédito":
            let aumento = total * 0.05;
            let totalConAumento = total + aumento;
            document.write("El total a pagar a crédito es: $" + totalConAumento.toFixed(2));
            break;
        default:
            document.write("Método de pago no válido.");
    }
}

// 6.	 Se pide ingresar 3 notas y calcular el promedio de un alumno, mostrar el nivel del alumnos según su promedio:
// *  menos 2,0 = Malo
// *  menos 2,9 = Debe recuperar
// * entre 3 – 3,9 = Regular.
// * entre 4 – 4,4 = Bueno.
// * entre 4,5 – 5 = Muy bueno.
let nota1 = parseFloat(prompt("Introduce la primera nota:"));
let nota2 = parseFloat(prompt("Introduce la segunda nota:"));
let nota3 = parseFloat(prompt("Introduce la tercera nota:"));
if (isNaN(nota1) || isNaN(nota2) || isNaN(nota3)) {
    document.write("Por favor, introduce notas válidas.");
}
else {
    let promedio = (nota1 + nota2 + nota3) / 3;
    document.write("El promedio del alumno es: " + promedio.toFixed(2) + ". ");

    if (promedio < 2.0) {
        document.write("Nivel: Malo.");
    } else if (promedio < 2.9) {
        document.write("Nivel: Debe recuperar.");
    } else if (promedio >= 3 && promedio < 3.9) {
        document.write("Nivel: Regular.");
    } else if (promedio >= 4 && promedio < 4.5) {
        document.write("Nivel: Bueno.");
    } else if (promedio >= 4.5 && promedio <= 5) {
        document.write("Nivel: Muy bueno.");
    } else {
        document.write("Promedio no válido.");
    }
}

// 7.	 Calcula la edad actual de una persona a partir de su fecha de nacimiento.
// Los datos a pedir son: día, mes y año de nacimiento.
let diaNacimiento = parseInt(prompt("Introduce el día de tu nacimiento:"));
let mesNacimiento = parseInt(prompt("Introduce el mes de tu nacimiento (1-12):"));
let anioNacimiento = parseInt(prompt("Introduce el año de tu nacimiento:"));
if (isNaN(diaNacimiento) || isNaN(mesNacimiento) || isNaN(anioNacimiento)) {
    document.write("Por favor, introduce una fecha de nacimiento válida.");
}
else {
    let fechaNacimiento = new Date(anioNacimiento, mesNacimiento - 1, diaNacimiento);
    let fechaActual = new Date();
    let edad = fechaActual.getFullYear() - fechaNacimiento.getFullYear();
    let mes = fechaActual.getMonth() - fechaNacimiento.getMonth();

    if (mes < 0 || (mes === 0 && fechaActual.getDate() < fechaNacimiento.getDate())) {
        edad--;
    }

    document.write("Tu edad actual es: " + edad + " años.");
}

// 8.	 Calcula cuánto se debe pagar por costos de hospitalización en la clínica Me Muero según los siguientes datos:
// * Mostrar en pantalla días de hospitalización del paciente
// *Valor dia según su edad
// *Valor del recargo y total a pagar
let diasHospitalizacion = parseInt(prompt("Introduce el número de días de hospitalización:"));
let edadPaciente = parseInt(prompt("Introduce la edad del paciente:"));
let totalHospitalizacion;
if (isNaN(diasHospitalizacion) || isNaN(edadPaciente) || diasHospitalizacion < 0 || edadPaciente < 0) {
    document.write("Por favor, introduce valores válidos.");
}
else {
    let valorDia;
    if ((edadPaciente >= 0) && (edadPaciente <= 10)) {
        if (diasHospitalizacion <= 1){
            valorDia = 20000; // Valor por día para menores de 10 años
        }else if (diasHospitalizacion >= 2 && diasHospitalizacion <= 4){
            valorDia = 30000;
        }else if (diasHospitalizacion >= 5 && diasHospitalizacion <= 7){
            valorDia = 25000/0.95; // Valor por día para menores de 10 años con recargo del 5% si son más de 4 días
        }else if (diasHospitalizacion >= 8){
            valorDia = 15000/0.9; // Valor por día para menores de 10 años con recargo del 10% si son más de 7 días
        }
    } else if ((edadPaciente >= 11) && (edadPaciente <= 17)) {
        if (diasHospitalizacion <= 1){
            valorDia = 20000;
        }else if (diasHospitalizacion >= 2 && diasHospitalizacion <= 4){
            valorDia = 30000;
        }else if (diasHospitalizacion >= 5 && diasHospitalizacion <= 7){
            valorDia = 25000;
        }else if (diasHospitalizacion >= 8){
            valorDia = 15000/0.9;
        }
    }else if ((edadPaciente >= 18) && (edadPaciente <= 49)) {
        if (diasHospitalizacion <= 1){
            valorDia = 20000; // Valor por día para menores de 10 años
        }else if (diasHospitalizacion >= 2 && diasHospitalizacion <= 4){
            valorDia = 30000;
        }else if (diasHospitalizacion >= 5 && diasHospitalizacion <= 7){
            valorDia = 25000;
        }else if (diasHospitalizacion >= 8){
            valorDia = 15000/0.85;
        }
    }else if ((edadPaciente >= 50)) {
        if (diasHospitalizacion <= 1){
            valorDia = 20000; // Valor por día para menores de 10 años
        }else if (diasHospitalizacion >= 2 && diasHospitalizacion <= 4){
            valorDia = 30000;
        }else if (diasHospitalizacion >= 5 && diasHospitalizacion <= 7){
            valorDia = 25000/0.85;
        }else if (diasHospitalizacion >= 8){
            valorDia = 15000/0.8;
        }
    }
    totalHospitalizacion = diasHospitalizacion * valorDia;
    document.write("Días de hospitalización: " + diasHospitalizacion + "<br>");
    document.write("Valor por día: $" + valorDia + "<br>");
    document.write("Total a pagar: $" + totalHospitalizacion.toFixed(2));
}