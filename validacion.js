// Función para validar campos obligatorios
function validarCampoObligatorio(campo, errorElement, mensaje) {
    if (campo.value.trim() === '') {
        errorElement.textContent = mensaje;
        return false;
    } else {
        errorElement.textContent = '';
        return true;
    }
}

// Función para validar longitud de texto
function validarLongitud(campo, errorElement, min, max, mensaje) {
    if (campo.value.length < min || campo.value.length > max) {
        errorElement.textContent = mensaje;
        return false;
    } else {
        errorElement.textContent = '';
        return true;
    }
}

// Función para validar correo electrónico
function validarCorreo(campo, errorElement, mensaje) {
    const correoRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if (!correoRegex.test(campo.value)) {
        errorElement.textContent = mensaje;
        return false;
    } else {
        errorElement.textContent = '';
        return true;
    }
}

// Función para validar select (dropdown)
function validarSelect(campo, errorElement, mensaje) {
    if (campo.value === '' || campo.value === null) {
        errorElement.textContent = mensaje;
        return false;
    } else {
        errorElement.textContent = '';
        return true;
    }
}

// Función para mostrar mensaje de éxito
function mostrarMensajeExito() {
    Toastify({
        text: "✅ ¡Sugerencia registrada exitosamente!",
        duration: 3000,
        gravity: "top",
        position: "right",
        style: {
            background: "linear-gradient(to right, #ba68c8, #ec407a)",
            color: "#fff",
            borderRadius: "12px",
            boxShadow: "0 4px 8px rgba(0, 0, 0, 0.3)",
            padding: "12px 20px"
        },
        stopOnFocus: true,
    }).showToast();
}

// Función principal que valida todo el formulario
function validarFormulario() {
    // Obtener los elementos del formulario
    const inputCorreoElectronico = document.getElementById('correo-electronico');
    const selectProductoRecomendado = document.getElementById('producto_recomendado');
    const inputNombreProducto = document.getElementById('nombre_producto');

    // Obtener los elementos de error
    const labelErrorCorreo = document.getElementById('errorCorreo');
    const labelErrorProductoRecomendado = document.getElementById('errorProducto_recomendado');
    const labelErrorNombreProducto = document.getElementById('errorNombre_producto');

    // Realizar las validaciones
    const correoValido = validarCorreo(
        inputCorreoElectronico, 
        labelErrorCorreo, 
        'Por favor ingrese un correo electrónico válido'
    );

    const productoRecomendadoValido = validarSelect(
        selectProductoRecomendado, 
        labelErrorProductoRecomendado, 
        'Por favor seleccione un tipo de producto'
    );

    const nombreProductoValido = validarLongitud(
        inputNombreProducto, 
        labelErrorNombreProducto, 
        2, 50, 
        'El nombre del producto debe tener entre 2 y 50 caracteres'
    );

    // Si todas las validaciones son correctas
    if (correoValido && productoRecomendadoValido && nombreProductoValido) {
        mostrarMensajeExito();
        
        // Hacer scroll al formulario
        const formulario = document.getElementById('formularioSugerencia');
        formulario.scrollIntoView({ behavior: "smooth", block: "start" });
        
        // Agregar clase de validación de Bootstrap
        formulario.classList.add("was-validated");
        
        // Limpiar el formulario después de 2 segundos
        setTimeout(() => {
            formulario.reset();
            formulario.classList.remove("was-validated");
        }, 2000);
        
        return false; // Evita el envío del formulario
    } else {
        alert('Por favor, complete correctamente todos los campos del formulario.');
        return false; // Bloquea el envío del formulario
    }
}

// Función para validar campos al cambiar el foco
function validarCamposAlCambiarFoco() {
    // Obtener los elementos del formulario
    const inputCorreoElectronico = document.getElementById('correo-electronico');
    const selectProductoRecomendado = document.getElementById('producto_recomendado');
    const inputNombreProducto = document.getElementById('nombre_producto');

    // Obtener los elementos de error
    const labelErrorCorreo = document.getElementById('errorCorreo');
    const labelErrorProductoRecomendado = document.getElementById('errorProducto_recomendado');
    const labelErrorNombreProducto = document.getElementById('errorNombre_producto');

    // Agregar event listeners para validar al perder el foco
    inputCorreoElectronico.addEventListener('blur', () => {
        validarCorreo(
            inputCorreoElectronico, 
            labelErrorCorreo, 
            'Por favor ingrese un correo electrónico válido'
        );
    });

    selectProductoRecomendado.addEventListener('blur', () => {
        validarSelect(
            selectProductoRecomendado, 
            labelErrorProductoRecomendado, 
            'Por favor seleccione un tipo de producto'
        );
    });

    inputNombreProducto.addEventListener('blur', () => {
        validarLongitud(
            inputNombreProducto, 
            labelErrorNombreProducto, 
            2, 50, 
            'El nombre del producto debe tener entre 2 y 50 caracteres'
        );
    });
}

// Inicializar las validaciones cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', validarCamposAlCambiarFoco);