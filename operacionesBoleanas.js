const edadDePersona = 18
const edadParaTramites = 21
//La  linea de  abajo   crea una nueva  varible 
//apartir de una operacion de comprarcion
const esMayorDeEdad  = edadDePersona > edadParaTramites
const licenciaDeconducir = true
//               booleanos       booleano


//una persona para  recibir
//una transferencia debe`  tener CBU  o alias
//Jose puede  transferir  Martin si martin tiene cbu o alias
const tieneCBU = false
const tieneAlias = true

const  resultadoDeSuma = 5+ 3
// operacion de or
const transferenciaPermitida =  tieneAlias || tieneCBU    
console.log( "El resultado de la transferencia es", transferenciaPermitida)