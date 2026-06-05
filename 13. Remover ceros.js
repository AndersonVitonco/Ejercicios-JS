function removerCeros(arreglo) {
  const resultado = [];

  for (const numero of arreglo) {
    if (numero !== 0) {
      resultado.push(numero);
    }
  }

  return resultado;
}