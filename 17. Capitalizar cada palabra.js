function capitalizar(texto) {
  if (texto === '') {
    return '';
  }

  return texto
    .split(' ')
    .map((palabra) => (palabra === '' ? '' : palabra[0].toUpperCase() + palabra.slice(1)))
    .join(' ');
}