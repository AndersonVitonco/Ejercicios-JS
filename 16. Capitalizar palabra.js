function capitalizar(texto) {
  if (texto === '') {
    return '';
  }

  return texto[0].toUpperCase() + texto.slice(1);
}