tamañoContraseña = document.getElementById("tamañoContraseña");
generarContraseña = document.getElementById("generarContraseña");
contraseñaGenerada = document.getElementById("contraseñaGenerada");

generarContraseña.addEventListener("click", () => {
    const tamaño = parseInt(tamañoContraseña.value);
    const caracteres = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+";
    let contraseña = "";

    if (tamaño >= 4) {
        for (let i = 0; i < tamaño; i++) {
            contraseña += caracteres.charAt(Math.floor(Math.random() * caracteres.length));
        }
        contraseñaGenerada.textContent = contraseña;
    } else {
        contraseñaGenerada.textContent = "La contraseña debe tener más de 4 caracteres";
    }

});