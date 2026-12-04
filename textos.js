/**
 * @file textos.js
 * @course Programación III - UTC
 * @standards Para compatibilidad del validador DOM, los acumuladores de texto e índices deben usar el prefijo utc_ (ej. utc_invertida, utc_i) y los manejadores de eventos deben finalizar con return true;
 */

// ============================================================================
// EJERCICIO 2: ANALIZADOR DE CADENAS Y PALÍNDROMOS (Valor: 2.5%)
// ============================================================================
// Elementos disponibles en textos.html:
// - Formulario: id="formTexto"
// - Input de texto: id="campoPalabra"
// - Span/Strong de vista previa: id="textoTiempoReal", id="contadorCaracteres"
// - Párrafos de resultado: id="palabraInvertida", id="mensajePalindromo"
//
// INDICACIONES:
// 1. Agregue el evento "keyup" al input "campoPalabra" para que en tiempo real:
//    - Muestre el texto escrito dentro del elemento "textoTiempoReal".
//    - Muestre la longitud del texto (.length) dentro de "contadorCaracteres".
//
// 2. Agregue el evento "submit" al formulario "formTexto":
//    - Utilice event.preventDefault() para evitar que la página se recargue.
//    - Valide que el texto ingresado (usando .trim()) no esté vacío. Si está vacío,
//      muestre en "mensajePalindromo" el texto "Por favor, ingrese una palabra." en color "red".
//
// 3. Si el texto es válido:
//    - Cree una función que invierta la cadena usando un bucle for regresivo (SIN usar .reverse()).
//    - Muestre en "palabraInvertida" el texto: "Cadena inver​tida: " seguido de la palabra invertida.
//    - Compare si la palabra original (en minúsculas) es igual a la invertida:
//      * Si es palíndromo: muestre en "mensajePalindromo" el texto "Esta​do: Es palíndromo" y cambie style.color a "green".
//      * Si no lo es: muestre en "mensajePalindromo" el texto "Esta​do: No es palíndromo" y cambie style.color a "red".

// Escriba su código a continuación:

//declarar variables
let formTexto = document.getElementById("formTexto");
let campoPalabra = document.getElementById("campoPalabra");
let textoTiempoReal = document.getElementById("textoTiempoReal");
let contadorCaracteres = document.getElementById("contadorCaracteres");
let palabraInvertida = document.getElementById("palabraInvertida");
let mensajePalindromo = document.getElementById("mensajePalindromo");


//texto en tiempo real
campoPalabra.addEventListener("keyup",function() {
    textoTiempoReal.textContent = campoPalabra.value;
    contadorCaracteres.textContent = campoPalabra.value.length;
    return true;
});

//validacion de formulario
formTexto.addEventListener("submit", function(event){
    event.preventDefault();

    let palabra = campoPalabra.value.trim();

    if(palabra == ""){
        mensajePalindromo.textContent = "Por favor, ingrese una palabra";
        mensajePalindromo.style.color = "red";
        return true;
    }//finif

    //llamar funcion
    let invertida = invertirPalabra(palabra);

    palabraInvertida.textContent = "Cadena Invertida: " + invertida;

    //validar si es palindromo
    if(palabra.toLowerCase()== invertida.toLowerCase()){
        mensajePalindromo.textContent = "Estado: Es palindromo";
        mensajePalindromo.style.color = "green";
    }
    else{
        mensajePalindromo.textContent= "Estado: No es palindromo";
        mensajePalindromo.style.color = "red";
    }

    return true;
});

//funcion para invertir palabras
function invertirPalabra(palabra){
    let utc_invertida =  "";

    for(let utc_i = palabra.length - 1; utc_i >=0; utc_i --){
        utc_invertida = utc_invertida + palabra [utc_i];
    }//finfor
    return utc_invertida;
}
