const numero1 = document.getElementById("numero1");
const numero2 = document.getElementById("numero2");
const botonSumar = document.getElementById("sumar");
const botonRestar = document.getElementById("restar");
const botonMultiplicar = document.getElementById("multiplicar");
const botonDividir = document.getElementById("dividir");
const botonLimpiar = document.getElementById("limpiar");
const resultado = document.getElementById("resultado");

function obtenerNumeros() {
    const num1 = parseFloat(numero1.value);
    const num2 = parseFloat(numero2.value);

    if (isNaN(num1) || isNaN(num2)) {
        resultado.textContent = "Error: introduce números válidos";
        return null;
    }

    return { num1, num2 };
}

botonSumar.addEventListener("click", () => {
    const nums = obtenerNumeros();
    if (!nums) return;
    resultado.textContent = `Resultado: ${nums.num1 + nums.num2}`;
});

botonRestar.addEventListener("click", () => {
    const nums = obtenerNumeros();
    if (!nums) return;
    resultado.textContent = `Resultado: ${nums.num1 - nums.num2}`;
});

botonMultiplicar.addEventListener("click", () => {
    const nums = obtenerNumeros();
    if (!nums) return;
    resultado.textContent = `Resultado: ${nums.num1 * nums.num2}`;
});

botonDividir.addEventListener("click", () => {
    const nums = obtenerNumeros();
    if (!nums) return;

    if (nums.num2 === 0) {
        resultado.textContent = "Error: División por cero";
        return;
    }

    resultado.textContent = `Resultado: ${nums.num1 / nums.num2}`;
});

botonLimpiar.addEventListener("click", () => {
    numero1.value = "";
    numero2.value = "";
    resultado.textContent = "Resultado: 0";
});
