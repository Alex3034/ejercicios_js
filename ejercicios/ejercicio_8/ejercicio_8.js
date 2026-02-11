parrafo = document.getElementById("parrafo");
letras = document.getElementById("letras");
palabras = document.getElementById("palabras");

parrafo.addEventListener("input", () => {
    const texto = parrafo.value;
    const caracteresSinEspacios = texto.replace(/\s/g, "");

    letras.textContent = `Número de letras: ${caracteresSinEspacios.length}`;
    palabras.textContent = `Número de palabras: ${texto.trim() ? texto.trim().split(/\s+/).length : 0}`;
});