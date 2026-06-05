function numAsteriscos(matriz) {
  let contador = 0;

  for (const fila of matriz) {
    for (const elemento of fila) {
      if (elemento === '*') {
        contador += 1;
      }
    }
  }

  return contador;
}