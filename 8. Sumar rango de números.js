function sumarRango(numeroInicial, numeroFinal) {
  let suma = 0;

  for (let numero = numeroInicial; numero <= numeroFinal; numero += 1) {
    suma += numero;
  }

  return suma;
}