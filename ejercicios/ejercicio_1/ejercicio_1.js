

botonColor = document.querySelector("button");

function colorAleatorio() {
  const r = Math.floor(Math.random() * 256);
  const g = Math.floor(Math.random() * 256);
  const b = Math.floor(Math.random() * 256);

  return `rgb(${r}, ${g}, ${b})`;
}

botonColor.addEventListener("click", () => {
  document.body.style.backgroundColor = colorAleatorio();
});