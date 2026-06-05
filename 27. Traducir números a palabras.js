function numerosAPalabras(arreglo) {
  const traducciones = ['cero', 'uno', 'dos', 'tres', 'cuatro', 'cinco', 'seis', 'siete', 'ocho', 'nueve'];

  return arreglo.map((numero) => traducciones[numero]);
}