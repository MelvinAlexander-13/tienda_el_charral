/* ==========================================================
   CARRITO.JS - TIENDA GRANOS BÁSICOS SV
========================================================== */

let carrito = JSON.parse(localStorage.getItem("carrito")) || [];

/* ================= INICIALIZAR ================= */

document.addEventListener("DOMContentLoaded", () => {

    mostrarCarrito();
    calcularTotal();

    let form = document.getElementById("formPedido");

    if (form) {

        form.addEventListener("submit", enviarPedido);

    }

});

/* ================= MOSTRAR CARRITO ================= */

function mostrarCarrito() {

    let contenedor = document.getElementById("listaCarrito");
    let vacio = document.getElementById("carritoVacio");

    if (!contenedor) return;

    contenedor.innerHTML = "";

    if (carrito.length === 0) {

        if (vacio) vacio.classList.remove("oculto");

        return;

    }

    if (vacio) vacio.classList.add("oculto");

    carrito.forEach((producto, index) => {

        contenedor.innerHTML += `

        <tr>

            <td>${producto.nombre}</td>

            <td>

                <img
                    src="${producto.imagen}"
                    alt="${producto.nombre}"
                    width="60">

            </td>

            <td>$${producto.precio.toFixed(2)}</td>

            <td>

                <input
                    type="number"
                    min="1"
                    value="${producto.cantidad}"
                    class="cantidad"
                    onchange="cambiarCantidad(${index}, this.value)">

            </td>

            <td>

                $${(producto.precio * producto.cantidad).toFixed(2)}

            </td>

            <td>

                <button
                    class="btn-rojo"
                    onclick="eliminarProducto(${index})">

                    X

                </button>

            </td>

        </tr>

        `;

    });

}

/* ================= CAMBIAR CANTIDAD ================= */

function cambiarCantidad(index, valor) {

    valor = parseInt(valor);

    if (isNaN(valor) || valor < 1) {

        valor = 1;

    }

    carrito[index].cantidad = valor;

    guardarCarrito();

}

/* ================= ELIMINAR ================= */

function eliminarProducto(index) {

    carrito.splice(index, 1);

    guardarCarrito();

}

/* ================= VACIAR CARRITO ================= */

function vaciarCarrito() {

    if (!confirm("¿Deseas vaciar el carrito?")) {

        return;

    }

    carrito = [];

    guardarCarrito();

}

/* ================= GUARDAR ================= */

function guardarCarrito() {

    localStorage.setItem("carrito", JSON.stringify(carrito));

    mostrarCarrito();

    calcularTotal();

}

/* ================= CALCULAR TOTALES ================= */

function calcularTotal() {

    let subtotal = 0;

    carrito.forEach(producto => {

        subtotal += producto.precio * producto.cantidad;

    });

    let iva = subtotal * 0.13;

    let total = subtotal + iva;

    let sub = document.getElementById("subtotal");
    let ivaEl = document.getElementById("iva");
    let totalEl = document.getElementById("total");

    if (sub) sub.textContent = "$" + subtotal.toFixed(2);

    if (ivaEl) ivaEl.textContent = "$" + iva.toFixed(2);

    if (totalEl) totalEl.textContent = "$" + total.toFixed(2);

}

/* ================= MODAL ================= */

function realizarPedido() {

    if (carrito.length === 0) {

        alert("El carrito está vacío.");

        return;

    }

    document.getElementById("modalPedido").style.display = "flex";

}

function cerrarModal() {

    document.getElementById("modalPedido").style.display = "none";

}
/* ================= ENVIAR PEDIDO ================= */

function enviarPedido(e) {

    e.preventDefault();

    let pedido = {

        cliente: document.getElementById("nombre").value,
        correo: document.getElementById("correo").value,
        telefono: document.getElementById("telefono").value,
        direccion: document.getElementById("direccion").value,
        observaciones: document.getElementById("observaciones").value,
        productos: carrito

    };

    let subtotal = 0;

    let mensaje = "🛒 *NUEVO PEDIDO - GRANOS BÁSICOS SV*%0A%0A";

    mensaje += "👤 *Cliente:* " + pedido.cliente + "%0A";
    mensaje += "📧 *Correo:* " + pedido.correo + "%0A";
    mensaje += "📞 *Teléfono:* " + pedido.telefono + "%0A";
    mensaje += "📍 *Dirección:* " + pedido.direccion + "%0A";

    if (pedido.observaciones.trim() !== "") {

        mensaje += "📝 *Observaciones:* " + pedido.observaciones + "%0A";

    }

    mensaje += "%0A🛍 *PRODUCTOS SOLICITADOS*%0A";

    pedido.productos.forEach(producto => {

        let totalProducto = producto.precio * producto.cantidad;

        subtotal += totalProducto;

        mensaje +=
            "• " + producto.nombre +
            " x" + producto.cantidad +
            " - $" + totalProducto.toFixed(2) + "%0A";

    });

    let iva = subtotal * 0.13;
    let total = subtotal + iva;

    mensaje += "%0A----------------------------%0A";
    mensaje += "Subtotal: $" + subtotal.toFixed(2) + "%0A";
    mensaje += "IVA (13%): $" + iva.toFixed(2) + "%0A";
    mensaje += "💵 *TOTAL A PAGAR:* $" + total.toFixed(2);

    window.open(
        "https://wa.me/50374176557?text=" + mensaje,
        "_blank"
    );

    localStorage.removeItem("carrito");

    carrito = [];

    guardarCarrito();

    cerrarModal();

    document.getElementById("formPedido").reset();

    mostrarToast("Pedido enviado correctamente.");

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

    }, 2500);

}