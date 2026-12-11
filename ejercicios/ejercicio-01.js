/**
 * EJERCICIO 1 — Clasificar un número
 * Clase: https://www.aprendejavascript.dev/clase/estructuras-de-control/condicional-if
 * (Inspirado en la clase)
 *
 * ENUNCIADO
 * Crea clasificarNumero(n) que devuelva un texto con el signo y la paridad
 * del número. Si es 0, devuelve "cero".
 *
 * 
 * EJEMPLOS
 * clasificarNumero(8)   // "positivo par"
 * clasificarNumero(-3)  // "negativo impar"
 * clasificarNumero(0)   // "cero"
 *
 * EXPLICACIÓN
 * Hay dos decisiones independientes: el signo (> 0 o < 0) y la paridad
 * (n % 2 === 0). Resuelve primero el caso especial (cero) y sal de la función;
 * luego construye el texto con las dos partes.
 *
 * PISTA
 * -3 % 2 da -1, no 1. Compara con === 0 para no fallar con negativos.
 *
 * Cuando termines, verifica tu solución con:
 *   node --test tests/ejercicio-01.test.js
 *
 * CÓMO LO RESOLVÍ (escríbelo con tus palabras):
 *1. Primero, verifico si el número es cero. Si es así, devuelvo "cero".
 *2. Luego, determino si el número es positivo o negativo usando una expresión condicional.
 *3. Después, verifico si el número es par o impar usando el operador módulo.
 *4. Finalmente, construyo y devuelvo la cadena con el signo y el número par.
 */

function clasificarNumero(n) {
  // tu código aquí
  if (n === 0) {
    return "cero";
  }

   if (n == null) {
    return "null";
  }

  const signo = n > 0 ? "positivo" : "negativo";
  const paridad = n % 2 === 0 ? "par" : "impar";

  return `${signo} ${paridad}`;

}

console.log(clasificarNumero());

// No borres esta línea: permite que los tests usen tu función
module.exports = { clasificarNumero }
































