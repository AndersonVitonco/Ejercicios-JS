function posiciones(arreglo) {
  const resultado = [];

  for (let indice = 0; indice < arreglo.length; indice += 1) {
    if (arreglo[indice] % 2 === 0) {
      resultado.push(indice);
    }
  }

  return resultado;
}