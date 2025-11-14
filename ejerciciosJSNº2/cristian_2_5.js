/**
 * Crea un array con varios números. 
 * Cuenta cuántos de ellos son mayores que 50 y muestra el resultado.
 */

const numeritos = [60, 40, 30, 25, 67, 82, 290, 98]//8
let contadorAuxiliar = 0

for(let i = 0; i < numeritos.length; i++ ) {

    //console.log(numeritos[i])
    //numeritos[0] > 50  sumar  al contador auxiliar
    //numeritos[1] > 50
    //numeritos[2] > 50
    if(numeritos[i] > 50){
        // Mostrando unicamente los  valores mayores  a 50
        contadorAuxiliar = contadorAuxiliar + 1
        //console.log(numeritos[i])
    }

}console.log("Cantidad de numeros  mayotres a 50: ", contadorAuxiliar)

//0, 1 , 2, 3, 4, 5, 6, 7,8 ,9