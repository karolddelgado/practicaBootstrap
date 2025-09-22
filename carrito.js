// ========================================
// CARRITO DE COMPRAS
// ========================================

// Variables globales del carrito
const carrito = [];
let contadorCarrito, listaCarrito, totalCarrito;

// Inicializar carrito cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', function() {
    // Obtener elementos del DOM
    contadorCarrito = document.getElementById('contador-carrito');
    listaCarrito = document.getElementById('lista-carrito');
    totalCarrito = document.getElementById('total-carrito');

    // Inicializar eventos del carrito
    inicializarEventosCarrito();
});

/**
 * Inicializa todos los eventos relacionados con el carrito
 */
function inicializarEventosCarrito() {
    // Agregar event listeners a todos los botones "Agregar al carrito"
    document.querySelectorAll('.agregar-carrito').forEach(boton => {
        boton.addEventListener('click', agregarAlCarrito);
    });
}

/**
 * Agrega un producto al carrito
 * @param {Event} evento - Evento del click en el botón
 */
function agregarAlCarrito(evento) {
    const boton = evento.target;
    const nombre = boton.dataset.nombre;
    const precio = parseFloat(boton.dataset.precio);

    // Validar datos
    if (!nombre || isNaN(precio)) {
        console.error('Error: Datos del producto inválidos');
        return;
    }

    // Agregar producto al carrito
    const producto = { nombre, precio };
    carrito.push(producto);
    
    // Actualizar interfaz
    actualizarCarrito();
    mostrarNotificacionProductoAgregado(nombre);
    
    // Efecto visual en el botón
    animarBotonAgregarCarrito(boton);
}

/**
 * Actualiza la interfaz del carrito
 */
function actualizarCarrito() {
    // Actualizar contador
    if (contadorCarrito) {
        contadorCarrito.textContent = carrito.length;
        
        // Agregar clase para animación del contador
        contadorCarrito.classList.add('animate__pulse');
        setTimeout(() => {
            contadorCarrito.classList.remove('animate__pulse');
        }, 500);
    }

    // Actualizar lista del carrito
    actualizarListaCarrito();
    
    // Actualizar total
    actualizarTotalCarrito();
}

/**
 * Actualiza la lista de productos en el modal del carrito
 */
function actualizarListaCarrito() {
    if (!listaCarrito) return;
    
    // Limpiar lista actual
    listaCarrito.innerHTML = '';

    // Si el carrito está vacío
    if (carrito.length === 0) {
        const itemVacio = document.createElement('li');
        itemVacio.className = 'list-group-item text-center text-muted';
        itemVacio.textContent = 'Tu carrito está vacío';
        listaCarrito.appendChild(itemVacio);
        return;
    }

    // Crear elementos para cada producto en el carrito
    carrito.forEach((item, index) => {
        const li = document.createElement('li');
        li.className = 'list-group-item d-flex justify-content-between align-items-center';
        
        li.innerHTML = `
            <div class="producto-info">
                <span class="producto-nombre">${item.nombre}</span>
                <br>
                <small class="text-muted">$${item.precio.toLocaleString('es-CO')}</small>
            </div>
            <button class="btn btn-sm btn-outline-danger" 
                    onclick="eliminarDelCarrito(${index})" 
                    title="Eliminar producto">
                <i class="fas fa-trash"></i>
            </button>
        `;
        
        listaCarrito.appendChild(li);
    });
}

/**
 * Actualiza el total del carrito
 */
function actualizarTotalCarrito() {
    if (!totalCarrito) return;
    
    const total = carrito.reduce((suma, item) => suma + item.precio, 0);
    totalCarrito.textContent = total.toLocaleString('es-CO');
}

/**
 * Elimina un producto del carrito por su índice
 * @param {number} indice - Índice del producto en el array del carrito
 */
function eliminarDelCarrito(indice) {
    if (indice < 0 || indice >= carrito.length) {
        console.error('Error: Índice de producto inválido');
        return;
    }
    
    const productoEliminado = carrito[indice];
    
    // Eliminar producto del carrito
    carrito.splice(indice, 1);
    
    // Actualizar interfaz
    actualizarCarrito();
    
    // Mostrar notificación
    mostrarNotificacionProductoEliminado(productoEliminado.nombre);
}

/**
 * Muestra notificación cuando se agrega un producto
 * @param {string} nombreProducto - Nombre del producto agregado
 */
function mostrarNotificacionProductoAgregado(nombreProducto) {
    if (typeof Toastify !== 'undefined') {
        Toastify({
            text: `${nombreProducto} agregado al carrito`,
            duration: 2000,
            gravity: "top",
            position: "right",
            style: { 
                background: "linear-gradient(to right, #ba68c8, #ec407a)",
                borderRadius: "8px"
            },
            stopOnFocus: true
        }).showToast();
    }
}

/**
 * Muestra notificación cuando se elimina un producto
 * @param {string} nombreProducto - Nombre del producto eliminado
 */
function mostrarNotificacionProductoEliminado(nombreProducto) {
    if (typeof Toastify !== 'undefined') {
        Toastify({
            text: `${nombreProducto} eliminado del carrito`,
            duration: 2000,
            gravity: "top",
            position: "right",
            style: { 
                background: "linear-gradient(to right, #dc3545, #c82333)",
                borderRadius: "8px"
            },
            stopOnFocus: true
        }).showToast();
    }
}

/**
 * Animación para el botón de agregar al carrito
 * @param {HTMLElement} boton - Elemento del botón clickeado
 */
function animarBotonAgregarCarrito(boton) {
    boton.style.transform = 'scale(0.95)';
    boton.style.transition = 'transform 0.1s ease';
    
    setTimeout(() => {
        boton.style.transform = 'scale(1)';
    }, 100);
}

/**
 * Vacía completamente el carrito
 */
function vaciarCarrito() {
    carrito.length = 0;
    actualizarCarrito();
    
    if (typeof Toastify !== 'undefined') {
        Toastify({
            text: "Carrito vaciado",
            duration: 2000,
            gravity: "top",
            position: "right",
            style: { 
                background: "linear-gradient(to right, #6c757d, #495057)",
                borderRadius: "8px"
            },
            stopOnFocus: true
        }).showToast();
    }
}

/**
 * Obtiene el número total de productos en el carrito
 * @returns {number} Cantidad de productos
 */
function obtenerCantidadProductos() {
    return carrito.length;
}

/**
 * Obtiene el total del carrito
 * @returns {number} Total en pesos
 */
function obtenerTotalCarrito() {
    return carrito.reduce((suma, item) => suma + item.precio, 0);
}

/**
 * Obtiene una copia del carrito actual
 * @returns {Array} Copia del array del carrito
 */
function obtenerCarrito() {
    return [...carrito];
}

// ========================================
// FUNCIONES DE UTILIDAD ADICIONALES
// ========================================

/**
 * Simula el proceso de finalizar compra
 */
function finalizarCompra() {
    if (carrito.length === 0) {
        alert('Tu carrito está vacío. Agrega productos antes de finalizar la compra.');
        return;
    }
    
    const total = obtenerTotalCarrito();
    const mensaje = `¿Confirmar compra por ${total.toLocaleString('es-CO')}?`;
    
    if (confirm(mensaje)) {
        // Aquí iría la lógica real de procesamiento de pago
        vaciarCarrito();
        
        if (typeof Toastify !== 'undefined') {
            Toastify({
                text: "¡Compra realizada exitosamente!",
                duration: 3000,
                gravity: "top",
                position: "center",
                style: { 
                    background: "linear-gradient(to right, #28a745, #20c997)",
                    borderRadius: "8px",
                    fontSize: "16px"
                },
                stopOnFocus: true
            }).showToast();
        }
        
        // Cerrar modal del carrito
        const modalCarrito = document.getElementById('modalCarrito');
        if (modalCarrito) {
            const modal = bootstrap.Modal.getInstance(modalCarrito);
            if (modal) modal.hide();
        }
    }
}

// ========================================
// EVENTOS ADICIONALES
// ========================================

// Agregar evento al botón "Finalizar Compra" cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', function() {
    const btnFinalizarCompra = document.querySelector('.modal-footer .btn-primary');
    if (btnFinalizarCompra) {
        btnFinalizarCompra.addEventListener('click', finalizarCompra);
    }
});