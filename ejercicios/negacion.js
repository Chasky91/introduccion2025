import promptSync   from  'prompt-sync'
const prompt = promptSync()
const  notaExamen = parseInt(prompt("Ingrese la nota del examen: "))
console.log( notaExamen)

let aprobado = notaExamen < 6
console.log("La  situacion del alumno es",!aprobado )