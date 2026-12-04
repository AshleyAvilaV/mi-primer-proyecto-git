/**
 * @file calculadora.js
 * @course Programación III - UTC
 * @standards Para compatibilidad del validador DOM, los contadores o divisores de ciclos deben usar el prefijo utc_ (ej. utc_i) y las funciones manejadoras de eventos deben finalizar con return true;
 */

// ============================================================================
// EJERCICIO 1: CALCULADORA Y ANALIZADOR DE NÚMEROS (Valor: 2.5%)
// ============================================================================
// Elementos disponibles en calculadora.html:
// - Inputs numéricos: id="num1", id="num2"
// - Select de operación: id="operador" (valores: "+", "-", "*", "/")
// - Botón de cálculo: id="btnCalcular"
// - Párrafos de salida: id="resultadoOperacion", id="resultadoParImpar", id="resultadoPrimo"
//
// INDICACIONES:
// 1. Seleccione los inputs "num1" y "num2". Agrégueles los eventos "focus" y "blur":
//    - En "focus": cambie su style.backgroundColor a "lightyellow".
//    - En "blur": restablezca su style.backgroundColor a "".
//
// 2. Agregue un addEventListener("click", ...) al botón "btnCalcular" que:
//    a) Obtenga los valores numéricos de "num1" y "num2" y el símbolo de "operador".
//    b) Use una estructura condicional switch(operador) para calcular el resultado.
//       (Si el operador es "/" y el segundo número es 0, muestre "Error: división por cero").
//    c) Muestre en el párrafo "resultadoOperacion" el texto: "Resul​tado: " seguido del valor obtenido.
//
// 3. Con el resultado numérico obtenido en el punto anterior:
//    a) Verifique con el operador módulo (%) si es Par o Impar y muéstrelo en "resultadoParImpar"
//       con el formato: "Pari​dad: Par" o "Pari​dad: Impar".
//    b) Cree una función esPrimo(num) usando un bucle for para determinar si el resultado
//       es un número primo. Muestre en "resultadoPrimo" el texto: "¿Es pri​mo?: Sí" o "¿Es pri​mo?: No".

// Escriba su código a continuación:

//declarar variables
let num1 = document.getElementById("num1");
let num2 = document.getElementById("num2");
let operador = document.getElementById("operador");
let btnCalcular = document.getElementById("btnCalcular");
let resultadoOperacion = document.getElementById("resultadoOperacion");
let resultadoParImpar = document.getElementById("resultadoParImpar");
let resultadoPrimo = document.getElementById("resultadoPrimo");


//cambiar el estilo de los campos
num1.addEventListener("focus",function() {
    num1.style.backgroundColor = "lightyellow";
    return true;
});
num1.addEventListener("blur",function() {
    num1.style.backgroundColor = "";
    return true;
});

num2.addEventListener("focus",function() {
    num2.style.backgroundColor = "lightyellow";
    return true;
});
num2.addEventListener("blur",function() {
    num2.style.backgroundColor = "";
    return true;
});


//operaciones matematicas
btnCalcular.addEventListener("click", function(){
    let numero1 = Number(num1.value);
    let numero2 = Number(num2.value);
    let operacion = operador.value;
    let utc_resultado = Number(0);

    switch(operacion){
        case "+":
            utc_resultado = numero1 + numero2;
            break;
        case "-":
            utc_resultado = numero1 - numero2;
            break;
        case "*":
            utc_resultado = numero1 * numero2;
            break;
        case "/":
            if(numero2 ==0){
                resultadoOperacion.textContent = "Error: division por cero";
                resultadoParImpar.textContent = "Paridad: No aplica";
                resultadoPrimo.textContent = "¿Es primo?: No aplica";
                return true;
            }
                
            else {
                utc_resultado = numero1 / numero2;
            }
                
            break;
    }//fin de switch

    resultadoOperacion.textContent = "Resultado: "+ utc_resultado;

    //validar si es par o impar
    if(utc_resultado % 1 !=0){
        resultadoParImpar.textContent = "Paridad: No aplica";
    }
    else if(utc_resultado % 2 == 0){
        resultadoParImpar.textContent = "Paridad: Par";
    }
    else{
        resultadoParImpar.textContent = "Paridad: Impar";
    }

    //llamar funcion
    if(esPrimo(utc_resultado)){
        resultadoPrimo.textContent = "¿Es primo?: Sí";
    }

    else{
        resultadoPrimo.textContent = "¿Es primo?: No";
    }
    
    return true;
});//fin de boton, clic

//validar si es primo o no
function esPrimo(num) {
    if(num <= 1) {
        return false;
    }
    if(num %1 !=0){
        return false;
    }
    for(let utc_i = 2; utc_i < num; utc_i++){
        if(num % utc_i==0){
            return false;
        }//fin if
    }//finfor
    return true;
}//fin funsion primo

