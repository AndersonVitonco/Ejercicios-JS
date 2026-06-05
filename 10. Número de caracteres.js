function numeroDeCaracteres(texto, caracterBuscado) {
  let contador = 0;

  for (const caracter of texto) {
    if (caracter === caracterBuscado) {
      contador += 1;
    }
  }

  return contador;
}