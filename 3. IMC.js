function bmi(peso, altura) {
  const indiceMasaCorporal = peso / (altura ** 2);

  if (indiceMasaCorporal < 18.5) {
    return 'Bajo de peso';
  }

  if (indiceMasaCorporal < 25) {
    return 'Normal';
  }

  if (indiceMasaCorporal < 30) {
    return 'Sobrepeso';
  }

  return 'Obeso';
}