function distancia(textoA, textoB) {
  const longitudMaxima = Math.max(textoA.length, textoB.length);
  let contador = 0;

  for (let indice = 0; indice < longitudMaxima; indice += 1) {
    if (textoA[indice] !== textoB[indice]) {
      contador += 1;
    }
  }

  return contador;
}