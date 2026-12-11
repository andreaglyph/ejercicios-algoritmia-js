/**
 * EJERCICIO 2 — FizzBuzz
 * Clase: https://www.aprendejavascript.dev/clase/estructuras-de-control/bucles-con-for
 * (Inspirado en la clase)
 *
 * ENUNCIADO
 * Crea fizzBuzz(n) que devuelva un array del 1 al n. Los múltiplos de 3 se
 * cambian por "Fizz", los de 5 por "Buzz" y los de ambos por "FizzBuzz".
 *
 * EJEMPLOS
 * fizzBuzz(5)   // [1, 2, "Fizz", 4, "Buzz"]
 * fizzBuzz(15)  // el último elemento es "FizzBuzz"
 *
 * EXPLICACIÓN
 * Un for de 1 a n con condiciones dentro. El orden importa: si preguntas
 * primero por 3, nunca llegarás a "FizzBuzz". Revisa el caso más específico primero.
 *
 * PISTA
 * Un número es múltiplo de 3 y de 5 a la vez si es múltiplo de 15.
 *
 * Cuando termines, verifica tu solución con:
 *   node --test tests/ejercicio-02.test.js
 *
 * CÓMO LO RESOLVÍ (escríbelo con tus palabras):
 *
 */

function fizzBuzz(n) {
  for (let i = 1; i <= n; i++) {
    if (i % 15 === 0) {
      console.log("FizzBuzz");
    } else if (i % 5 === 0) {
      console.log("Buzz");
    } else if (i % 3 === 0) {
      console.log("Fizz");
    } else {
      console.log(i);
    }
  }
}

console.log(fizzBuzz(30));

// No borres esta línea: permite que los tests usen tu función
module.exports = { fizzBuzz }
