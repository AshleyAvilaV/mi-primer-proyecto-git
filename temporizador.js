/**
 * @file temporizador.js
 * @course Programación III - UTC
 * @standards Para compatibilidad del validador DOM, la variable de estado del temporizador debe usar el prefijo utc_ (ej. utc_intervalo) y los manejadores de eventos deben finalizar con return true;
 */

// ============================================================================
// EJERCICIO 4: TEMPORIZADORES Y LOCALSTORAGE (Valor: 2.5%)
// ============================================================================
// Elementos disponibles en temporizador.html:
// - Párrafo de visitas: id="textoVisitas"
// - Pantalla del cronómetro: id="pantallaContador"
// - Botones del cronómetro: id="btnIniciar", id="btnDetener", id="btnReiniciar"
// - Botón de mensaje diferido: id="btnMensaje"
// - Párrafo de mensaje diferido: id="mensajeDiferido"
//
// INDICACIONES:
// 1. Contador de visitas con localStorage:
//    - Verifique si existe la clave "visitas_tarea" en localStorage. Si no existe, inicialícela en 0.
//    - Incremente en 1 el valor almacenado, guárdelo nuevamente con localStorage.setItem()
//      y muestre en "textoVisitas" el texto: "Visi​tas registradas: " seguido del número de visitas.
//
// 2. Cronómetro con setInterval y clearInterval:
//    - Declare una variable contador = 0 y una variable para almacenar el intervalo.
//    - Al hacer clic en "btnIniciar": inicie un setInterval que cada 1000 ms (1 segundo)
//      incremente el contador en 1 y actualice el innerText de "pantallaContador".
//      (Evite que se creen múltiples intervalos simultáneos si ya está corriendo).
//    - Al hacer clic en "btnDetener": detenga el cronómetro usando clearInterval().
//    - Al hacer clic en "btnReiniciar": detenga el cronómetro con clearInterval(),
//      regrese contador a 0 y actualice "pantallaContador" a 0.
//
// 3. Mensaje diferido con setTimeout:
//    - Al hacer clic en "btnMensaje", cambie inmediatamente el texto de "mensajeDiferido" a "Procesando..."
//      y utilice setTimeout() para que después de 3000 ms (3 segundos) muestre el texto:
//      "¡Mensaje most​rado después de 3 segundos!".

// Escriba su código a continuación:

//declara variables
let textoVisitas = document.getElementById("textoVisitas");
let pantallaContador = document.getElementById("pantallaContador");
let btnIniciar = document.getElementById("btnIniciar");
let btnDetener = document.getElementById("btnDetener");
let btnReiniciar = document.getElementById("btnReiniciar");
let btnMensaje = document.getElementById("btnMensaje");
let mensajeDiferido = document.getElementById("mensajeDiferido");

//contador de visitas
let utc_visitas = localStorage.getItem("visitas_tarea");

if(utc_visitas == null){
    utc_visitas= Number(0);
}
utc_visitas = Number(utc_visitas) + 1;

localStorage.setItem("visitas_tarea", utc_visitas);
textoVisitas.innerText = "Visitas registradas: "+ utc_visitas;


//variables cronometro
let utc_contador = Number(0);
let utc_intervalo = null;

//boton iniciar
btnIniciar.addEventListener("click",function(){

    if(utc_intervalo == null){
        utc_intervalo = setInterval(function(){
            utc_contador ++;
            pantallaContador.innerText = utc_contador;
        }, 1000);
    }//finif
    return true;

});//bton

//boton detener
btnDetener.addEventListener("click", function(){

    clearInterval(utc_intervalo);
    utc_intervalo = null;
    return true;
});//bton

//boton reinciar
btnReiniciar.addEventListener("click", function(){

    clearInterval(utc_intervalo);
    utc_intervalo = null;
    utc_contador = Number(0);
    pantallaContador.innerText = utc_contador;

    return true;
})
//mensaje directo
btnMensaje.addEventListener("click", function(){

    mensajeDiferido.innerText = "Procesando...";

    setTimeout(function(){
        mensajeDiferido.innerText = "¡Mensaje mostrado después de 3 segundos!";
    }, 3000);
    return true;
})