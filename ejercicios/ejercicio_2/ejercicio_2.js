let contador = 0;

botonClicks = document.getElementById("contador");

botonClicks.addEventListener("click", () => {
  contador++;
  botonClicks.textContent = `Clicks: ${contador}`;
});