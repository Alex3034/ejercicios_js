const listaAnimales = ["Perro", "Gato", "Pez" , "Elefante", "Tigre", "León", "Mono", "Cebra", "Jirafa", "Oso", "Lobo"];

buscador = document.getElementById("buscador");
lista = document.getElementById("lista");

listaAnimales.forEach(animal => {
    const li = document.createElement("li");
    li.textContent = animal;
    lista.appendChild(li);
});

buscador.addEventListener("input", () => {
    const texto = buscador.value.trim().toLowerCase();
    const Animales = lista.getElementsByTagName("li");
    
    for (let li of Animales) {
        li.style.display = li.textContent.toLowerCase().includes(texto) ? "" : "none";
    }
});