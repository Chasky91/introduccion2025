const  diaIngresado = "Martes" //Interfaz periferico, teclado
switch (diaIngresado) {
    case 1:
        console.log("Hoy es Lunes")
        //break;
    case 2:
        console.log("Hoy es Martes")
        //break;
    case 3:
        console.log("Hoy es Miercoles")         
        break;
    case "Jueves":  
        console.log("Hoy es Jueves")
        break;
    default:        
        console.log("No es Lunes, Martes, Miercoles o Jueves")
        break;
}    