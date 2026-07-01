const { sumar } = require('../src/Calculadora');

describe('Pruebas de la función suma - Casos Base', () => {
  test('debe sumar dos números positivos (1 + 1 = 2)', () => {
    expect(sumar(1, 1)).toBe(2);
  });

  test('debe sumar números positivos y negativos (-1 + 1 = 0)', () => {
    expect(sumar(-1, 1)).toBe(0);
    expect(sumar(1, -1)).toBe(0);
  });

  test('debe sumar dos números negativos (-1 + -1 = -2)', () => {
    expect(sumar(-1, -1)).toBe(-2);
  });
});
