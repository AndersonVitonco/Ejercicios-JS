function multiplicarArreglo(arreglo) {
  let producto = 1;

  for (const numero of arreglo) {
    producto *= numero;
  }

  return producto;
}