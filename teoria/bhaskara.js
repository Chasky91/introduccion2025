function Bas(a, b, c){
  const discriminante = b * b - 4 * a * c

  if (discriminante < 0) {
    return "No hay soluciones reales"
  } else if (discriminante === 0) {
    const x = -b / (2 * a)
    return { x }
  }

  const x1 = (-b + Math.sqrt(discriminante)) / (2 * a)
  const x2 = (-b - Math.sqrt(discriminante)) / (2 * a)

  return { x1, x2 }
}

console.log(Bas(1, -2, 1))