// ===========================================
// EJERCICIO 1: Cambiar contenido dinámicamente
// Objetivo: Usar .textContent en un evento onclick. [cite: 9, 10, 32]
// ===========================================
function cambiarTexto() {
    // 1. Selecciona el elemento por su ID.
    const parrafo = document.getElementById('parrafo1');
    // 2. Actualiza su contenido.
    parrafo.textContent = "Texto cambiado con JavaScript";
}

// ===========================================
// EJERCICIO 2: Agregar elementos a una lista
// Objetivo: Crear elementos y usar .appendChild. [cite: 12, 13, 14]
// ===========================================
document.getElementById('agregarBtn').addEventListener('click', function() {
    // 1. Obtener los elementos DOM.
    const input = document.getElementById('itemInput');
    const lista = document.getElementById('listaVacia');
    const texto = input.value.trim(); // Obtiene y limpia el texto

    if (texto) {
        // 2. Crear el nuevo <li>.
        const nuevoLi = document.createElement('li');
        // 3. Asignarle el texto.
        nuevoLi.textContent = texto;
        // 4. Agregar el <li> a la lista <ul>.
        lista.appendChild(nuevoLi);
        // 5. Limpiar el campo de texto para la siguiente entrada.
        input.value = '';
    }
});

// ===========================================
// EJERCICIO 3: Mostrar/Ocultar contenido
// Objetivo: Alternar la propiedad display de un estilo. [cite: 16, 17, 18]
// ===========================================
document.getElementById('toggleBtn').addEventListener('click', function() {
    const bloque = document.getElementById('bloqueToggle');
    
    // Alternar la propiedad 'display'
    if (bloque.style.display === 'none') {
        bloque.style.display = 'block'; // Mostrar
    } else {
        bloque.style.display = 'none';  // Ocultar
    }
});

// ===========================================
// EJERCICIO 4: Cambiar estilos con JavaScript
// Objetivo: Usar .style y rotar entre valores. [cite: 20, 21]
// ===========================================
const colores = ["red", "green", "blue"];
let indiceColor = 0; // Inicia en 0 (rojo)

document.getElementById('colorBtn').addEventListener('click', function() {
    const parrafo = document.getElementById('parrafoColor');
    
    // 1. Asignar el color según el índice actual.
    parrafo.style.color = colores[indiceColor];
    
    // 2. Mover el índice al siguiente color (usando % para crear un ciclo 0->1->2->0).
    indiceColor = (indiceColor + 1) % colores.length;
});

// ===========================================
// EJERCICIO 5: Contador de clics
// Objetivo: Llevar una variable de estado y actualizar el DOM. [cite: 23, 24]
// ===========================================
let contador = 0; // Variable para almacenar el estado

document.getElementById('contadorBtn').addEventListener('click', function() {
    contador++; // Incrementar el contador
    // Actualizar el elemento <span> con el nuevo valor.
    document.getElementById('contadorDisplay').textContent = contador;
});

// ===========================================
// EJERCICIO 6: Formulario básico con validación
// Objetivo: Evitar el envío por defecto y validar el input. [cite: 26, 27, 28]
// ===========================================
document.getElementById('formulario6').addEventListener('submit', function(event) {
    // Detiene el comportamiento predeterminado del formulario (evita que se recargue la página).
    event.preventDefault(); 
    
    const inputNombre = document.getElementById('nombreInput');
    const mensaje = document.getElementById('mensajeValidacion');
    const nombreValor = inputNombre.value.trim();

    if (nombreValor === "") {
        // Validación fallida: Campo vacío [cite: 27]
        mensaje.textContent = "¡Error! El campo para el nombre no puede estar vacío.";
        mensaje.style.color = "red";
    } else {
        // Validación exitosa [cite: 28]
        mensaje.textContent = "Formulario enviado correctamente";
        mensaje.style.color = "green";
    }
});