function numeroDeAes(texto) {
  let contador = 0;

  for (const caracter of texto) {
    if (caracter === 'a') {
      contador += 1;
    }
  }

  return contador;
}