let suma = 0;
let cantidad = 4;

for (let i = 1; i <= cantidad; i++) {
  let nota = Number(prompt("Ingresa la calificación " + i + ":"));

  while (isNaN(nota) || nota < 0 || nota > 100) {
    nota = Number(prompt("⚠️ Calificación inválida. Ingresa un número entre 0 y 100 para la calificación " + i + ":"));
  }

  suma += nota;
}

let promedio = suma / cantidad;
let resultado = promedio >= 61 ? "✅ Estudiante aprobado" : "❌ Estudiante reprobado";

document.getElementById("resultado").textContent ='Tu promedio es: ' + promedio + resultado;