function sumarArreglo(arreglo, indiceInicial, indiceFinal) {
  let suma = 0;

  for (let indice = indiceInicial; indice <= indiceFinal; indice += 1) {
    suma += arreglo[indice];
  }

  return suma;
}