let segundos = 0;
let intervalo;

const contador = document.getElementById("contador");
const botonIniciar = document.getElementById("botonIniciar");
const botonPausa = document.getElementById("botonPausa");
const botonReiniciar = document.getElementById("botonReiniciar");

function actualizarContador() {
    const horas = Math.floor(segundos / 3600);
    const minutos = Math.floor((segundos % 3600) / 60);
    const segs = segundos % 60;

    const h = String(horas).padStart(2, "0");
    const m = String(minutos).padStart(2, "0");
    const s = String(segs).padStart(2, "0");

    contador.textContent = `${h}:${m}:${s}`;
}

botonIniciar.addEventListener("click", () => {
    if (!intervalo) {
        intervalo = setInterval(() => {
            segundos++;
            actualizarContador();
        }, 1000);
    }
});

botonPausa.addEventListener("click", () => {
    clearInterval(intervalo);
    intervalo = null;
});

botonReiniciar.addEventListener("click", () => {
    clearInterval(intervalo);
    intervalo = null;
    segundos = 0;
    actualizarContador();
});


