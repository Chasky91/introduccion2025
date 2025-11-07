const edadDeJuan = 16
const  tieneAutorizacion = true
//quiero  averiguar  si juan  puede  tener licencia
if(edadDeJuan >=18) {
    console.log("Juan puede tener licencia")
    console.log("Felicidades")
} /*else {
    console.log("Juan no puede tener licencia porque es menor de edad")    
}*/

/*else if( edadDeJuan >=16 && tieneAutorizacion) {
    console.log("Juan puede tener licencia con autorizacion")
}*/
console.log("Fin del programa")

const  usuario = "elFacedeJose" //ingresamos desde las app del celular
const password = "WEdsds12356" //ingresamos desde las app del celular

const usuarioEnDB ="elFacedeJose"
const passwordEnDB ="WEdsds12356"

if(usuario === usuarioEnDB && password ===passwordEnDB) {
    console.log('Puedes ingresar al sistema')
}