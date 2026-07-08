/* ==========================================================
   APP.JS - TIENDA GRANOS BÁSICOS SV
========================================================== */

let productos = [];
let productosFiltrados = [];

/* ================= CARGAR PRODUCTOS ================= */

document.addEventListener("DOMContentLoaded", () => {
    cargarProductos();
});

/* ================= FETCH JSON ================= */

function cargarProductos() {

    fetch("productos.json")
        .then(response => response.json())
        .then(data => {

            productos = data;
            productosFiltrados = data;

            renderProductos(productosFiltrados);

        })
        .catch(error => {

            console.error("Error cargando productos:", error);

        });

}

/* ================= RENDER PRODUCTOS ================= */

function renderProductos(lista) {

    let contenedor =
        document.getElementById("contenedorProductos") ||
        document.getElementById("productosDestacados");

    if (!contenedor) return;

    contenedor.innerHTML = "";

    /* En el inicio solo mostrar 4 productos */

    if (contenedor.id === "productosDestacados") {
        lista = lista.slice(0, 4);
    }

    lista.forEach(producto => {

        contenedor.innerHTML += `

        <div class="tarjeta fade-in">

            <div class="oferta">
                Oferta
            </div>

            <img src="${producto.imagen}" alt="${producto.nombre}">

            <div class="contenido">

                <h3>${producto.nombre}</h3>

                <p>${producto.descripcion}</p>

                <div class="precio">

                    <span class="precio-actual">
                        $${producto.precio.toFixed(2)}
                    </span>

                </div>

                <button
                    class="btn-agregar"
                    onclick="agregarAlCarrito(${producto.id})">

                    Agregar al carrito

                </button>

            </div>

        </div>

        `;

    });

}

/* ================= BUSCADOR ================= */

function filtrarProductos() {

    let caja = document.getElementById("buscarProducto");

    if (!caja) return;

    let texto = caja.value.toLowerCase();

    productosFiltrados = productos.filter(producto =>

        producto.nombre.toLowerCase().includes(texto) ||
        producto.descripcion.toLowerCase().includes(texto)

    );

    renderProductos(productosFiltrados);

}

/* ================= FILTRO POR CATEGORÍA ================= */

function filtrarCategoria(categoria) {

    if (categoria === "todos") {

        productosFiltrados = productos;

    } else {

        productosFiltrados = productos.filter(producto =>
            producto.categoria === categoria
        );

    }

    renderProductos(productosFiltrados);

}

/* ================= AGREGAR AL CARRITO ================= */

function agregarAlCarrito(id) {

    let carrito = JSON.parse(localStorage.getItem("carrito")) || [];

    let producto = productos.find(p => p.id === id);

    if (!producto) return;

    let existe = carrito.find(p => p.id === id);

    if (existe) {

        existe.cantidad++;

    } else {

        carrito.push({

            id: producto.id,
            nombre: producto.nombre,
            precio: producto.precio,
            imagen: producto.imagen,
            cantidad: 1

        });

    }

    localStorage.setItem("carrito", JSON.stringify(carrito));

    mostrarToast("Producto agregado al carrito 🛒");

}

/* ================= TOAST ================= */

function mostrarToast(mensaje) {

    let toast = document.getElementById("toast");

    if (!toast) {

        toast = document.createElement("div");

        toast.id = "toast";
        toast.className = "toast";

        document.body.appendChild(toast);

    }

    toast.textContent = mensaje;

    toast.style.display = "block";

    setTimeout(() => {

        toast.style.display = "none";

    }, 2000);

}
/*==================================
 INSTALAR PWA
===================================*/

let deferredPrompt;

const instalar = document.getElementById("instalarPWA");
const btnInstalar = document.getElementById("btnInstalar");
const cerrarInstalar = document.getElementById("cerrarInstalar");

window.addEventListener("beforeinstallprompt", (e)=>{

    e.preventDefault();

    deferredPrompt = e;

    instalar.style.display="flex";

});

btnInstalar?.addEventListener("click", async ()=>{

    instalar.style.display="none";

    deferredPrompt.prompt();

    await deferredPrompt.userChoice;

    deferredPrompt=null;

});

cerrarInstalar?.addEventListener("click", ()=>{

    instalar.style.display="none";

});