const nuevaTarea = document.getElementById("NuevaTarea");
const agregarTarea = document.getElementById("AgregarTarea");
const listaTareas = document.getElementById("ListaTareas");
const limpiarTareas = document.getElementById("LimpiarTareas");

function crearTarea(texto, completada = false) {
    const li = document.createElement("li");
    const checkbox = document.createElement("input");
    const span = document.createElement("span");

    checkbox.type = "checkbox";
    checkbox.checked = completada;
    checkbox.addEventListener("change", guardarTareas);

    span.textContent = texto;

    li.appendChild(checkbox);
    li.appendChild(span);
    listaTareas.appendChild(li);
}

function guardarTareas() {
    const tareas = [];
    const items = listaTareas.getElementsByTagName("li");

    for (let li of items) {
        const checkbox = li.querySelector("input");
        const texto = li.querySelector("span").textContent;

        tareas.push({
            texto,
            completada: checkbox.checked
        });
    }

    localStorage.setItem("tareas", JSON.stringify(tareas));
}

function cargarTareas() {
    const tareasGuardadas = JSON.parse(localStorage.getItem("tareas") || "[]");

    tareasGuardadas.forEach(tarea => {
        crearTarea(tarea.texto, tarea.completada);
    });
}

agregarTarea.addEventListener("click", () => {
    const texto = nuevaTarea.value.trim();

    if (texto) {
        crearTarea(texto);
        nuevaTarea.value = "";
        guardarTareas();
    }
});

limpiarTareas.addEventListener("click", () => {
    const items = listaTareas.getElementsByTagName("li");

    for (let i = items.length - 1; i >= 0; i--) {
        if (items[i].querySelector("input").checked) {
            items[i].remove();
        }
    }

    guardarTareas();
});

cargarTareas();