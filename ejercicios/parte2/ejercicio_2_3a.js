/**
 * En un semáforo, un vehículo no puede avanzar si la luz es roja. Realiza la negación:
 La luz es roja (se debe negar).
¿El vehiculo puede avanzar? 
Muestra el resultado de  esta operación por la consola de cmd.* 
 * 
 * 
 */

const luzRoja = false
//const luzVerde = true
const movimeintoDeVehiculo = !true

if(luzRoja) {
    console.log("Moviendose")
} else  if(!luzRoja) {
    console.log("el auto no se puede mover")
}