/**
 * Crea un objeto llamado alumno con las propiedades: nombre, edad, 
 * curso y materias (esta última debe ser un array).
 *  Muestra en consola un mensaje con el nombre y el curso del alumno.
 */
// [10, 11 , 32, ["Pablo", "Ramon", "Josefa"] ]
//  0  1   2
const alumno = {
    nombre: "Guillermo",
    edad: 18,
    curso: "5to 1ra",
    materias: ["Matematicas", "Programción","Estadistica" ]
}

console.log(alumno.nombre, " Cursos: ", alumno.materias)
