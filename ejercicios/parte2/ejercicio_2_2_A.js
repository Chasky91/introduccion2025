/**
 * En una cafetería, el servicio de entrega a domicilio está disponible
 *  si hay repartidores disponibles o la demanda de pedidos es baja. Realiza la operación:
 Hay repartidores disponibles.
La demanda de pedidos es baja.
Muestra al final  el resultado en un: console.log(resultado, “Ejercicio A”)

 */

const hayRepartidores = false // este dato proviene de una interfaz grafica
const hayDemandaBaja = false // este dato proviene de una interfaz grafica
const sePuedeRepartir = hayRepartidores  || hayDemandaBaja
console.log("Se puede  repartir ? ", sePuedeRepartir) 