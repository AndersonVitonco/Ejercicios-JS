function min(arreglo) {
  if (arreglo.length === 0) {
    return undefined;
  }

  let numeroMinimo = arreglo[0];

  for (const numero of arreglo) {
    if (numero < numeroMinimo) {
      numeroMinimo = numero;
    }
  }

  return numeroMinimo;
}