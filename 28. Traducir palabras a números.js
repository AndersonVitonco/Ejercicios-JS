function palabrasANumeros(arreglo) {
  const traducciones = {
    cero: 0,
    uno: 1,
    dos: 2,
    tres: 3,
    cuatro: 4,
    cinco: 5,
    seis: 6,
    siete: 7,
    ocho: 8,
    nueve: 9,
  };

  return arreglo.map((palabra) => (Object.prototype.hasOwnProperty.call(traducciones, palabra) ? traducciones[palabra] : -1));
}