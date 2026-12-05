// ECOMARKET - FUNCIONES PRINCIPALES
// Los precios del catálogo están en $00.00. Se convierten a cero hasta que
// se ingresen precios reales en el HTML.

// BOTÓN "LEER MÁS"
const leerMasBtn = document.getElementById("leer-mas");
const textoCompleto = document.getElementById("texto_completo");

if (leerMasBtn && textoCompleto) {
    leerMasBtn.addEventListener("click", (e) => {
        e.preventDefault();
        textoCompleto.style.display = "inline";
        leerMasBtn.style.display = "none";
    });
}

// CARGAR MÁS Y FILTRO DE CATEGORÍAS
const loadMoreBtn = document.getElementById("load-more");
const boxes = Array.from(document.querySelectorAll(".box-container .box"));
const categoryButtons = document.querySelectorAll(".btn-4");
const itemsPerPage = 5;
let currentItem = itemsPerPage;
let currentCategory = "all";

function getVisibleBoxes() {
    return currentCategory === "all"
        ? boxes
        : boxes.filter(box => box.classList.contains(currentCategory));
}

function renderProducts() {
    const visibleBoxes = getVisibleBoxes();

    boxes.forEach(box => { box.style.display = "none"; });
    visibleBoxes.forEach((box, index) => {
        box.style.display = index < currentItem ? "block" : "none";
    });

    if (loadMoreBtn) {
        loadMoreBtn.style.display =
            visibleBoxes.length > currentItem ? "inline-block" : "none";
    }
}

if (loadMoreBtn) {
    loadMoreBtn.addEventListener("click", () => {
        currentItem += itemsPerPage;
        renderProducts();
    });
}

categoryButtons.forEach(button => {
    button.addEventListener("click", event => {
        event.preventDefault();
        currentCategory = button.dataset.category || "all";
        currentItem = itemsPerPage;
        renderProducts();
    });
});

// CARRITO DE COMPRAS
const canasta = document.getElementById("canasta");
const listaProductos = document.getElementById("lista-1");
const lista = document.querySelector("#lista_compras tbody");
const vaciarCanastaBtn = document.getElementById("vaciar_canasta");
const comprarBtn = document.getElementById("comprar");
const totalCanasta = document.getElementById("total_canasta");
const STORAGE_KEY = "ecomarket_carrito";

let carrito = [];

function obtenerPrecio(texto) {
    // Acepta precios como "S/ 12.50" o "$12.50".
    const numero = Number(String(texto).replace(",", ".").replace(/[^\d.]/g, ""));
    return Number.isFinite(numero) ? numero : 0;
}

function guardarCarrito() {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(carrito));
    } catch (error) {
        console.warn("No se pudo guardar el carrito en este navegador.", error);
    }
}

function cargarCarrito() {
    try {
        const guardado = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
        carrito = Array.isArray(guardado) ? guardado.filter(item =>
            item && item.id && item.titulo && Number(item.cantidad) > 0
        ) : [];
    } catch (error) {
        carrito = [];
    }
}

function formatoMoneda(valor) {
    return `S/ ${valor.toFixed(2)}`;
}

function dibujarCarrito() {
    if (!lista) return;
    lista.replaceChildren();

    carrito.forEach(item => {
        const fila = document.createElement("tr");

        const celdaImagen = document.createElement("td");
        const imagen = document.createElement("img");
        imagen.src = item.imagen;
        imagen.alt = item.titulo;
        imagen.width = 65;
        imagen.height = 65;
        celdaImagen.appendChild(imagen);

        const celdaNombre = document.createElement("td");
        celdaNombre.textContent = item.titulo;

        const celdaPrecio = document.createElement("td");
        celdaPrecio.textContent = formatoMoneda(item.precio);

        const celdaCantidad = document.createElement("td");
        const cantidad = document.createElement("input");
        cantidad.type = "number";
        cantidad.min = "1";
        cantidad.max = "99";
        cantidad.value = item.cantidad;
        cantidad.className = "cantidad-carrito";
        cantidad.setAttribute("aria-label", `Cantidad de ${item.titulo}`);
        cantidad.addEventListener("change", () => {
            const nuevaCantidad = Math.max(1, Math.min(99, Number(cantidad.value) || 1));
            item.cantidad = nuevaCantidad;
            guardarCarrito();
            dibujarCarrito();
        });
        celdaCantidad.appendChild(cantidad);

        const celdaSubtotal = document.createElement("td");
        celdaSubtotal.textContent = formatoMoneda(item.precio * item.cantidad);

        const celdaAccion = document.createElement("td");
        const eliminar = document.createElement("button");
        eliminar.type = "button";
        eliminar.className = "borrar";
        eliminar.dataset.id = item.id;
        eliminar.textContent = "X";
        eliminar.setAttribute("aria-label", `Eliminar ${item.titulo}`);
        celdaAccion.appendChild(eliminar);

        [celdaImagen, celdaNombre, celdaPrecio, celdaCantidad,
         celdaSubtotal, celdaAccion].forEach(celda => fila.appendChild(celda));
        lista.appendChild(fila);
    });

    const total = carrito.reduce((suma, item) => suma + item.precio * item.cantidad, 0);
    if (totalCanasta) totalCanasta.textContent = formatoMoneda(total);
}

function agregarProducto(elemento) {
    const boton = elemento.querySelector(".agregar_canasta");
    const producto = {
        id: boton.dataset.id,
        imagen: elemento.querySelector("img").src,
        titulo: elemento.querySelector("h3").textContent.trim(),
        precio: obtenerPrecio(elemento.querySelector(".precio").textContent)
    };

    const existente = carrito.find(item => item.id === producto.id);
    if (existente) {
        existente.cantidad = Math.min(99, existente.cantidad + 1);
    } else {
        carrito.push({ ...producto, cantidad: 1 });
    }

    guardarCarrito();
    dibujarCarrito();
}

if (listaProductos) {
    listaProductos.addEventListener("click", event => {
        const boton = event.target.closest(".agregar_canasta");
        if (!boton) return;
        event.preventDefault();
        const producto = boton.closest(".box");
        if (producto) agregarProducto(producto);
    });
}

if (canasta) {
    canasta.addEventListener("click", event => {
        const botonEliminar = event.target.closest(".borrar");
        if (!botonEliminar) return;
        const id = botonEliminar.dataset.id;
        carrito = carrito.filter(item => item.id !== id);
        guardarCarrito();
        dibujarCarrito();
    });
}

if (vaciarCanastaBtn) {
    vaciarCanastaBtn.addEventListener("click", event => {
        event.preventDefault();
        carrito = [];
        guardarCarrito();
        dibujarCarrito();
    });
}

// El botón confirma el pedido de manera demostrativa.
// No procesa pagos ni envía pedidos a un servidor.
if (comprarBtn) {
    comprarBtn.addEventListener("click", event => {
        event.preventDefault();
        if (carrito.length === 0) {
            alert("Tu carrito está vacío. Agrega productos antes de comprar.");
            return;
        }
        const total = carrito.reduce((suma, item) => suma + item.precio * item.cantidad, 0);
        alert(`Pedido preparado. Total: ${formatoMoneda(total)}. Esta demostración no procesa pagos.`);
    });
}

// Inicialización
cargarCarrito();
dibujarCarrito();
renderProducts();
