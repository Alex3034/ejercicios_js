tarea = document.getElementById("tarea");
botonAgregar = document.getElementById("botonAgregar");
lista = document.getElementById("lista");

botonAgregar.addEventListener("click", () => {
    const nuevaTarea = tarea.value.trim();

    if (nuevaTarea) {
        const li = document.createElement("li");
        const span = document.createElement("span");

        span.textContent = nuevaTarea;
        li.appendChild(span);

        const botonEliminar = document.createElement("button");
        botonEliminar.textContent = "Eliminar";
        botonEliminar.addEventListener("click", () => {
            li.remove();
        });

        li.appendChild(botonEliminar);

        lista.appendChild(li);
        tarea.value = "";
    }
});