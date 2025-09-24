// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. Aquí deberás desarrollar la lógica para resolver el problema.
// Array para almacenar los nombres
let listaAmigos = [];

// Obtener elementos del DOM
const inputAmigo = document.getElementById("amigo");
const listaAmigosDOM = document.getElementById("listaAmigos");
const resultadoDOM = document.getElementById("resultado");

// Función para agregar un amigo
function agregarAmigo() {
    const nombre = inputAmigo.value.trim();

    if (nombre === "") {
        alert("⚠️ Por favor, escribe un nombre válido.");
        console.warn("Intento de añadir un nombre vacío");
        return;
    }

    // Agregar al array
    listaAmigos.push(nombre);
    console.log("Nombre agregado:", nombre);

    // Mostrar en la lista
    actualizarLista();

    // Limpiar input
    inputAmigo.value = "";
    inputAmigo.focus();
}

// Función para actualizar la lista visible
function actualizarLista() {
    listaAmigosDOM.innerHTML = ""; // Limpia lista

    listaAmigos.forEach((amigo, index) => {
        const li = document.createElement("li");
        li.textContent = `${index + 1}. ${amigo}`;
        listaAmigosDOM.appendChild(li);
    });
}

// Función para sortear un amigo
function sortearAmigo() {
    if (listaAmigos.length === 0) {
        alert("⚠️ Primero agrega al menos un nombre.");
        console.error("No se puede sortear con la lista vacía");
        return;
    }

    // Obtener un índice aleatorio
    const indice = Math.floor(Math.random() * listaAmigos.length);
    const amigoSorteado = listaAmigos[indice];

    console.log("Amigo sorteado:", amigoSorteado);

    // Mostrar el resultado en la lista de resultados
    resultadoDOM.innerHTML = `<li>🎉 Tu amigo secreto es: <strong>${amigoSorteado}</strong></li>`;
}
