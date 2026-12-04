/**
 * @file directorio.js
 * @course Programación III - UTC
 * @standards Para compatibilidad del validador DOM, las variables de filtrado deben usar el prefijo utc_ (ej. utc_filtrados) y las funciones manejadoras de eventos deben finalizar con return true;
 */

// ============================================================================
// EJERCICIO 3: FILTRO DE ARREGLOS Y NODOS DEL DOM (Valor: 2.5%)
// ============================================================================
// Arreglo base de estudiantes (NO eliminar este arreglo):
let estudiantes = ["Ana Morales", "Carlos Jiménez", "Andrés Castro", "María Solís", "Alberto Vega", "Camila Rojas", "Mateo Vargas"];

// Elementos disponibles en directorio.html:
// - Select de filtro: id="filtroInicial" (valores: "TODOS", "A", "C", "M")
// - Input nuevo estudiante: id="nuevoNombre"
// - Botón agregar: id="btnAgregar"
// - Lista UL: id="listaNombres"
//
// INDICACIONES:
// 1. Cree una función mostrarLista(arreglo) que:
//    - Limpie el contenido actual de "listaNombres" (innerHTML = "").
//    - Recorra el arreglo recibido con .forEach().
//    - Por cada nombre, cree un elemento <li> con document.createElement("li"),
//      asígnele el texto del estudiante (innerText) y agréguelo a "listaNombres" con appendChild().
//    - Llame a mostrarLista(estudiantes) al cargar el script para mostrar todos los nombres inicialmente.
//
// 2. Agregue el evento "change" al select "filtroInicial":
//    - Si el valor seleccionado es "TODOS", muestre el arreglo completo.
//    - Si es una letra ("A", "C" o "M"), utilice el método .filter() junto con .startsWith()
//      para obtener solo los nombres que empiezan con esa letra y llame a mostrarLista() con el resultado.
//
// 3. Agregue el evento "click" al botón "btnAgregar":
//    - Lea el valor del input "nuevoNombre". Si no está vacío, agréguelo al arreglo estudiantes (.push()),
//      actualice la lista en pantalla y limpie el input.
//
// 4. Delegación de eventos para eliminar:
//    - Agregue un único addEventListener("click", ...) al elemento <ul id="listaNombres">.
//    - Verifique si el elemento presionado es un "LI" (event.target.tagName === "LI").
//    - Muestre un confirm("¿Desea elimi​nar a este estudiante de la lista?") y, si el usuario acepta,
//      elimine el nodo <li> usando removeChild().

// Escriba su código a continuación:

//declarar variables
let filtroInicial = document.getElementById("filtroInicial");
let nuevoNombre = document.getElementById("nuevoNombre");
let btnAgregar = document.getElementById("btnAgregar");
let listaNombres = document.getElementById("listaNombres");

//funcion lista de estudiantes
function mostrarLista(arreglo){
    listaNombres.innerHTML = "";

    arreglo.forEach(function(nombre){
        let utc_i = document.createElement("li");
        utc_i.innerText = nombre;
        listaNombres.appendChild(utc_i);
    });
}//finfuncion
//llamar funcion
mostrarLista(estudiantes);  

//filtro por letra
filtroInicial.addEventListener("change", function(){
    let utc_letra = filtroInicial.value;

    if(utc_letra == "TODOS"){
        mostrarLista(estudiantes);
    }
    else{
        let utc_filtrados = estudiantes.filter(function(nombre){
            return nombre.startsWith(utc_letra);
        });
        mostrarLista(utc_filtrados);
    }//finelse
    return true;
})
//para agregar estudiantes
btnAgregar.addEventListener("click", function(){
    let nombre = nuevoNombre.value.trim();

    if(nombre !=""){
        estudiantes.push(nombre);
        mostrarLista(estudiantes);
        nuevoNombre.value= "";
        filtroInicial.value= "TODOS";
    }
    return true;
}) //fin agregar

//eliminar estudiantes
listaNombres.addEventListener("click", function(event){
    if(event.target.tagName === "LI"){

        if(confirm("¿Desea eliminar a este estudiante de la lista?")){
        listaNombres.removeChild(event.target);
    }
    }
    return true;

}); //fin eliminar