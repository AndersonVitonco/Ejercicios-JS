function transcribir(adn) {
  let arn = '';

  for (const base of adn) {
    if (base === 'G') {
      arn += 'C';
    } else if (base === 'C') {
      arn += 'G';
    } else if (base === 'T') {
      arn += 'A';
    } else if (base === 'A') {
      arn += 'U';
    }
  }

  return arn;
}