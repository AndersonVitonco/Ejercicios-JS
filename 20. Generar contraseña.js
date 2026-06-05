function password(texto) {
  return texto
    .toLowerCase()
    .replace(/\s/g, '')
    .replace(/a/g, '4')
    .replace(/e/g, '3')
    .replace(/i/g, '1')
    .replace(/o/g, '0');
}