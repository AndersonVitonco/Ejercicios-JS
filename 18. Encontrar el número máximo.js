function max(arreglo) {
  if (arreglo.length === 0) {
    return undefined;
  }

  let numeroMaximo = arreglo[0];

  for (const numero of arreglo) {
    if (numero > numeroMaximo) {
      numeroMaximo = numero;
    }
  }

  return numeroMaximo;
}