document.getElementById("gradeForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const inputs = document.querySelectorAll("input");
  let total = 0;

  inputs.forEach(input => {
    total += parseFloat(input.value);
  });

  const promedio = total / inputs.length;
  const resultado = document.getElementById("resultado");

  if (promedio >= 60) {
    resultado.textContent = `Promedio: ${promedio.toFixed(2)} — ¡Aprobado! 🎉🥳`;
    resultado.style.color = "green";
  } else {
    resultado.textContent = `Promedio: ${promedio.toFixed(2)} — Reprobado ❌😔`;
    resultado.style.color = "red";
  }
});
