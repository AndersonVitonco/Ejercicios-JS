function numAsteriscos(arreglo) {
  let contador = 0;

  for (const elemento of arreglo) {
    if (elemento === '*') {
      contador += 1;
    }
  }

  return contador;
}