window.onload = actualizarReglas;

function actualizarReglas() {
  let metodo = document.getElementById("metodo").value;
  let tipo = document.getElementById("tipo").value;
  let reglasDiv = document.getElementById("reglas");
  let inputC = document.getElementById("c");

  // Bloquear c en multiplicativo
  if (metodo === "multiplicativo") {
    inputC.disabled = true;
    inputC.value = "";
  } else {
    inputC.disabled = false;
  }

  let contenido = "";

  if (metodo === "multiplicativo" && tipo === "decimal") {
    contenido = `
    <h2>Método Congruencial Multiplicativo</h2>
    <b>Sistema Decimal</b><br><br>

    • X₀ debe ser entero impar no divisible entre 2 ni 5<br><br>

    • El parámetro "a" debe cumplir:<br>
    a = 200t ± p<br><br>

    Donde:<br>
    t = entero cualquiera<br>
    p ∈ {3, 11, 13, 19, 21, 29, 37, 53, 59, 61, 67, 69, 77, 83, 91}<br><br>

    • m puede ser 10ᵈ<br><br>

    ✔ Para periodo completo:<br>
    Periodo ≈ 5 × 10^(d-2)
    `;
  }

  if (metodo === "multiplicativo" && tipo === "binario") {
    contenido = `
    <h2>Método Congruencial Multiplicativo</h2>
    <b>Sistema Binario</b><br><br>

    • X₀ debe ser entero impar<br><br>

    • a debe cumplir:<br>
    a = 8t ± 3<br><br>

    • m debe ser:<br>
    m = 2ᵈ<br><br>

    ✔ Periodo:<br>
    Periodo = 2^(d-2) o m/4
    `;
  }

  if (metodo === "mixto" && tipo === "decimal") {
    contenido = `
    <h2>Método Congruencial Mixto</h2>
    <b>Sistema Decimal</b><br><br>

    Fórmula:<br>
    Xₙ₊₁ = (aXₙ + c) mod m<br><br>

    ✔ Reglas para periodo completo:<br>

    • c ≠ 0<br>
    • m y c son coprimos<br>
    • a - 1 divisible por factores primos de m<br>
    • Si m es múltiplo de 4 → a - 1 también<br><br>

    ✔ Recomendación:<br>
    usar m = 10ᵈ
    `;
  }

  if (metodo === "mixto" && tipo === "binario") {
    contenido = `
    <h2>Método Congruencial Mixto</h2>
    <b>Sistema Binario</b><br><br>

    ✔ Reglas:<br>

    • m = 2ᵈ<br>
    • c debe ser impar<br>
    • (a - 1) mod 4 = 0<br><br>

    ✔ Esto garantiza periodo completo
    `;
  }

  reglasDiv.innerHTML = contenido;
}

function generar() {
  let metodo = document.getElementById("metodo").value;

  let a = parseInt(document.getElementById("a").value);
  let c = parseInt(document.getElementById("c").value) || 0;
  let m = parseInt(document.getElementById("m").value);
  let x = parseInt(document.getElementById("x0").value);

  if (metodo === "multiplicativo" && c !== 0) {
    alert("❌ El método multiplicativo NO usa el parámetro c");
    return;
  }

  let tabla = document.getElementById("tabla");
  tabla.innerHTML = "";

  let valores = [];
  let conjuntoUnicos = new Set();

  let repetido = false;
  let n = 0;

  while (!repetido) {
    let xn = x;
    let xn1;

    if (metodo === "multiplicativo") {
      xn1 = (a * xn) % m;
    } else {
      xn1 = (a * xn + c) % m;
    }

    let r = xn1 / m;

    tabla.innerHTML += `
      <tr>
        <td>${n}</td>
        <td>${xn}</td>
        <td>${xn1}</td>
        <td>${r.toFixed(5)}</td>
      </tr>
    `;

    // Guardar únicos
    conjuntoUnicos.add(xn1);

    if (valores.includes(xn1)) {
      repetido = true;
    }

    valores.push(xn1);
    x = xn1;
    n++;

    if (n > 1000) break;
  }

  let periodo = valores.length;
  let unicos = conjuntoUnicos.size;

  document.getElementById("infoPeriodo").innerText =
    "Tiempo de vida (Periodo): " + periodo +
    " | Iteraciones: " + n +
    " | Valores únicos generados: " + unicos;
}