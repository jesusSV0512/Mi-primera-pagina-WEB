# Ecomarket – Tienda virtual

Ecomarket es una página web de una tienda virtual dedicada a mostrar productos de la huerta, principalmente frutas, verduras y legumbres. El sitio presenta un catálogo organizado por categorías, promociones, testimonios y una canasta de compras interactiva.

Este proyecto está desarrollado con **HTML, CSS y JavaScript**, sin utilizar frameworks ni una base de datos.

## Vista general

La página está organizada en las siguientes secciones:

- **Inicio:** presentación de la tienda y acceso directo al catálogo.
- **Ofertas y descuentos:** muestra promociones y beneficios para los clientes.
- **Productos:** catálogo dividido en verduras, frutas y legumbres.
- **Testimonios:** opiniones de clientes de ejemplo.
- **Contacto:** información de contacto, ubicación, redes sociales y formas de pago.
- **Canasta de compras:** permite agregar productos, retirar elementos y vaciar la canasta.

## Funcionalidades

- Navegación entre las secciones mediante el menú.
- Menú adaptable para dispositivos móviles.
- Botón **Leer más** para desplegar la descripción completa de la tienda.
- Filtrado del catálogo por verduras, frutas, legumbres o todos los productos.
- Visualización progresiva del catálogo mediante el botón **Cargar más** (hasta cinco productos adicionales por clic).
- Agregar productos a la canasta de compras.
- Eliminar productos individualmente de la canasta.
- Vaciar todos los productos de la canasta.
- Diseño adaptable a diferentes tamaños de pantalla mediante CSS.

> **Nota:** el proyecto corresponde a una demostración de interfaz frontend. En la versión actual, los precios aparecen como valores de ejemplo (`$00.00`) y el botón **Comprar** no está conectado a un proceso real de pago. Tampoco se utiliza una base de datos ni se guarda la canasta de forma permanente.

## Tecnologías utilizadas

| Tecnología | Uso en el proyecto |
|---|---|
| HTML5 | Estructura y contenido de la página. |
| CSS3 | Diseño visual, distribución de elementos y adaptación a móviles. |
| JavaScript | Interacciones, filtros del catálogo y funcionamiento de la canasta. |

También se utilizan imágenes alojadas en servicios externos y la fuente **Poppins**, importada desde Google Fonts.

## Estructura del proyecto

```text
Mi-primera-pagina-WEB/
│
├── img/
│   ├── canasta.png
│   └── menu.png
│
├── index.html
├── script.js
├── style.css
└── README.md
```

### Descripción de los archivos

- **`index.html`**: contiene la estructura de la tienda, el menú, las ofertas, el catálogo, los testimonios y el pie de página.
- **`style.css`**: define los colores, tipografías, tamaños, distribución de secciones, tarjetas de productos y reglas responsive.
- **`script.js`**: controla el botón «Leer más», la carga progresiva de productos, el filtro por categorías y las acciones de la canasta.
- **`img/`**: carpeta que contiene recursos gráficos del proyecto.

## Cómo ejecutar el proyecto

No es necesario instalar dependencias ni configurar un servidor o una base de datos para visualizar la página.

1. Descarga o clona este repositorio.
2. Descomprime la carpeta si descargaste el archivo ZIP.
3. Abre la carpeta del proyecto.
4. Ejecuta `index.html` con un navegador web (Google Chrome, Microsoft Edge o Firefox).

También puedes abrir el proyecto con Visual Studio Code y utilizar la extensión **Live Server** para visualizar los cambios mientras editas los archivos.

## Catálogo de productos

El catálogo está distribuido en tres categorías:

| Categoría | Productos incluidos en el HTML |
|---|---|
| Verduras | Lechuga, tomate, papa, zanahoria y cebolla. |
| Frutas | Manzana, plátano, sandía, naranja y piña. |
| Legumbres | Lentejas, frijoles y otros productos de ejemplo, como garbanzos y trigo. |

## Posibles mejoras futuras

- Asignar precios reales y completar los datos de los productos.
- Implementar un proceso de compra y pago funcional.
- Guardar los productos de la canasta para que permanezcan después de recargar la página.
- Incorporar una base de datos y un backend para administrar productos y pedidos.
- Añadir búsqueda de productos y gestión de cantidades.
- Reemplazar los datos de ejemplo de contacto y testimonios por información definitiva.

## Estado del proyecto

**Versión:** proyecto frontend inicial.

La página cuenta con una estructura de tienda virtual y funcionalidades básicas de interacción del lado del cliente. Las operaciones de compra, el procesamiento de pagos y la administración de información todavía no están implementados.

---

Desarrollado como proyecto web utilizando HTML, CSS y JavaScript.
