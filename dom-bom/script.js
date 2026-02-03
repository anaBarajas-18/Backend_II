// Arreglo de ciudades
const ciudades = ["Springfield", "Highmore", "Oklahoma ", "Gunsan", "Ensenada"];

// Mostrar ciudades en consola usando forEach
ciudades.forEach(ciudad => {
    console.log(ciudad);
});

// Referencias al DOM
const boton = document.getElementById("btnMostrar");
const lista = document.getElementById("listaCiudades");

// Evento del botón
boton.addEventListener("click", () => {
    // Limpiar lista antes de mostrar
    lista.innerHTML = "";

    ciudades.forEach(ciudad => {
        const li = document.createElement("li");
        li.textContent = ciudad;
        lista.appendChild(li);
    });
});
