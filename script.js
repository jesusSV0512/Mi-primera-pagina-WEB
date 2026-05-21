// BOTÓN "LEER MÁS"
// Cuando el usuario hace clic en el botón con id "leer-mas"
document.getElementById("leer-mas").addEventListener("click", function(e){
    e.preventDefault(); // Evita que el enlace recargue la página
    document.getElementById("texto_completo").style.display = "block"; // Muestra el texto oculto
    this.style.display = "none"; // Oculta el botón después de hacer clic
});

// BOTÓN "CARGAR MÁS"

// Seleccionamos el botón "Cargar más"
let loadMoreBtn = document.querySelector('#load-more');
// Número de elementos que se mostrarán inicialmente
let currentItem = 5;

// Seleccionamos todos los productos (elementos con clase .box)
const boxes = [...document.querySelectorAll('.box-container .box')];
// Variable que almacena la categoría actual (por defecto "all")
let currentCategory = "all";

// Evento al hacer clic en el botón "Cargar más"
loadMoreBtn.onclick = () => {
    // Filtra los elementos visibles según la categoría actual
    const visibleBoxes = getVisibleBoxes();

    // Muestra 5 elementos más cada vez que se hace clic
    for (let i = currentItem; i < currentItem + 5; i++) {
        if (visibleBoxes[i]) {
            visibleBoxes[i].style.display = 'inline-block';
        }
    }

    // Aumentamos el contador
    currentItem += 5;

    // Si ya no hay más productos para mostrar, se oculta el botón
    if (currentItem >= visibleBoxes.length) {
        loadMoreBtn.style.display = 'none';
    }
};

// CANASTA DE COMPRAS

// Seleccionamos los elementos principales del carrito
const canasta = document.getElementById('canasta');
const elementos1 = document.getElementById('lista-1'); // Lista de productos disponibles
const lista = document.querySelector('#lista_compras tbody'); // Tabla donde se muestran los productos en la canasta
const vaciarCanasta = document.getElementById("vaciar_canasta"); // Botón para vaciar la canasta

// Llamamos a la función que carga todos los event listeners
cargarEventListeners();

function cargarEventListeners() {
    // Cuando se hace clic en "Agregar a canasta"
    elementos1.addEventListener('click', comprarElemento);

    // Cuando se hace clic en la "X" de eliminar producto
    canasta.addEventListener('click', eliminarElemento);

    // Cuando se hace clic en el botón "Vaciar canasta"
    vaciarCanasta.addEventListener('click', vaciarCarrito);
}

// AGREGAR ELEMENTO AL CANASTA

function comprarElemento(e) {
    e.preventDefault();

    // Verifica si el clic proviene de un botón con la clase "agregar_canasta"
    if (e.target.classList.contains('agregar_canasta')) {
        // Selecciona el contenedor del producto
        const elemento = e.target.parentElement.parentElement;

        // Extrae la información del producto seleccionado
        leerDatosElemento(elemento);
    }
}

// Extrae la información del producto y la guarda en un objeto
function leerDatosElemento(elemento) {
    const infoElemento = {
        imagen: elemento.querySelector('img').src, // URL de la imagen
        titulo: elemento.querySelector('h3').textContent, // Título del producto
        precio: elemento.querySelector('.precio').textContent, // Precio
        id: elemento.querySelector('.agregar_canasta').getAttribute('data-id') // ID único del producto
    };

    // Inserta el producto en la tabla del carrito
    insertarCanasta(infoElemento);
}

// Inserta el producto dentro de la tabla del carrito
function insertarCanasta(elemento) {
    const row = document.createElement('tr');

    // Estructura HTML de la fila con los datos del producto
    row.innerHTML = `
        <td>
            <img src="${elemento.imagen}" width="100" height="100">
        </td>
        <td>${elemento.titulo}</td>
        <td>${elemento.precio}</td>
        <td>
            <a href="#" class="borrar" data-id="${elemento.id}">X</a>
        </td>
    `;

    lista.appendChild(row);
}


// ELIMINAR PRODUCTO DEL CARRITO
function eliminarElemento(e) {
    e.preventDefault();

    // Si el clic fue en el enlace con clase "borrar"
    if (e.target.classList.contains('borrar')) {
        // Eliminamos la fila completa del producto
        e.target.parentElement.parentElement.remove();
    }
}

// VACIAR TODA LA CANASTA

function vaciarCarrito() {
    // Elimina todos los productos uno por uno del carrito
    while (lista.firstChild) {
        lista.removeChild(lista.firstChild);
    }
    // Evita recargar la página
    return false;
}

// FILTRO DE CATEGORÍAS
// (Verduras / Frutas / Legumbres)
// Seleccionamos todos los botones de categoría
const categoryButtons = document.querySelectorAll(".btn-4");

// Recorremos cada botón y añadimos su evento
categoryButtons.forEach(button => {
    button.addEventListener("click", (e) => {
        e.preventDefault();

        // Obtenemos la categoría del botón (data-category)
        const category = button.dataset.category;
        currentCategory = category; // Actualiza la categoría actual
        currentItem = 5; // Reiniciamos el contador

        // Obtenemos los productos visibles según la categoría
        const visibleBoxes = getVisibleBoxes();

        // Ocultamos todos los productos
        boxes.forEach(box => box.style.display = "none");

        // Mostramos solo los primeros 5 productos de esa categoría
        visibleBoxes.forEach((box, i) => {
            if (i < 5) box.style.display = "inline-block";
        });

        // Mostramos o escondemos el botón "Cargar más" dependiendo de la cantidad
        loadMoreBtn.style.display = visibleBoxes.length > 5 ? "inline-block" : "none";
    });
});


// FUNCIÓN AUXILIAR
// Devuelve los productos según la categoría seleccionada
function getVisibleBoxes() {
    // Si la categoría es "all", se devuelven todos los productos
    if (currentCategory === "all") {
        return boxes;
    } else {
        // Si no se filtran los que pertenecen a esa categoría
        return boxes.filter(box => box.classList.contains(currentCategory));
    }
}
