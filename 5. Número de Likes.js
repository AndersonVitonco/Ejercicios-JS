function likes(numero) {
  if (numero < 1000) {
    return String(numero);
  }

  if (numero < 1000000) {
    return `${Math.floor(numero / 1000)}K`;
  }

  return `${Math.floor(numero / 1000000)}M`;
}