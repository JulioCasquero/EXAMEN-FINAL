// VentaFacil Online - main.js
// JavaScript puro, sin librerias ni frameworks

// Menu de navegacion movil
const menuToggle = document.getElementById('menuToggle');
const primaryNav = document.getElementById('primary-nav');

function abrirMenu() {
    primaryNav.classList.add('nav-open');
    menuToggle.classList.add('active');
    menuToggle.setAttribute('aria-expanded', 'true');
}

function cerrarMenu() {
    primaryNav.classList.remove('nav-open');
    menuToggle.classList.remove('active');
    menuToggle.setAttribute('aria-expanded', 'false');
}

menuToggle.addEventListener('click', () => {
    const estaAbierto = primaryNav.classList.contains('nav-open');
    if (estaAbierto) {
        cerrarMenu();
    } else {
        abrirMenu();
    }
});

const navLinks = document.querySelectorAll('.nav-link');
navLinks.forEach((link) => {
    link.addEventListener('click', () => {
        cerrarMenu();
    });
});

// Resaltado del link activo segun la seccion visible
const secciones = document.querySelectorAll('main section[id]');

const observador = new IntersectionObserver(
    (entradas) => {
        entradas.forEach((entrada) => {
            if (entrada.isIntersecting) {
                const idActual = entrada.target.getAttribute('id');
                navLinks.forEach((link) => {
                    const coincide = link.getAttribute('href') === `#${idActual}`;
                    link.classList.toggle('active', coincide);
                });
            }
        });
    },
    { rootMargin: '-45% 0px -50% 0px' }
);

secciones.forEach((seccion) => observador.observe(seccion));

// Validacion del formulario de registro
const formulario = document.getElementById('registroForm');
const formSuccess = document.getElementById('formSuccess');

const campoNombre = document.getElementById('nombre');
const campoCorreo = document.getElementById('correo');
const campoTipo = document.getElementById('tipo-usuario');
const campoTerminos = document.getElementById('terminos');

const REGEX_CORREO = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function mostrarError(idGrupo, idError, mensaje) {
    const grupo = document.getElementById(idGrupo);
    const error = document.getElementById(idError);
    grupo.classList.add('has-error');
    error.textContent = mensaje;
}

function limpiarError(idGrupo, idError) {
    const grupo = document.getElementById(idGrupo);
    const error = document.getElementById(idError);
    grupo.classList.remove('has-error');
    error.textContent = '';
}

function validarNombre() {
    if (campoNombre.value.trim().length < 2) {
        mostrarError('group-nombre', 'error-nombre', 'Ingresa tu nombre completo.');
        return false;
    }
    limpiarError('group-nombre', 'error-nombre');
    return true;
}

function validarCorreo() {
    if (!REGEX_CORREO.test(campoCorreo.value.trim())) {
        mostrarError('group-correo', 'error-correo', 'Ingresa un correo electronico valido.');
        return false;
    }
    limpiarError('group-correo', 'error-correo');
    return true;
}

function validarTipo() {
    if (campoTipo.value === '') {
        mostrarError('group-tipo', 'error-tipo', 'Selecciona un tipo de usuario.');
        return false;
    }
    limpiarError('group-tipo', 'error-tipo');
    return true;
}

function validarTerminos() {
    const error = document.getElementById('error-terminos');
    if (!campoTerminos.checked) {
        error.textContent = 'Debes aceptar los terminos y condiciones.';
        return false;
    }
    error.textContent = '';
    return true;
}

campoNombre.addEventListener('blur', validarNombre);
campoCorreo.addEventListener('blur', validarCorreo);
campoTipo.addEventListener('change', validarTipo);
campoTerminos.addEventListener('change', validarTerminos);

formulario.addEventListener('submit', (evento) => {
    evento.preventDefault();

    const nombreValido = validarNombre();
    const correoValido = validarCorreo();
    const tipoValido = validarTipo();
    const terminosValidos = validarTerminos();

    const formularioValido = nombreValido && correoValido && tipoValido && terminosValidos;

    if (!formularioValido) {
        formSuccess.hidden = true;
        const primerError = formulario.querySelector('.has-error input, .has-error select');
        if (primerError) {
            primerError.focus();
        } else {
            campoTerminos.focus();
        }
        return;
    }

    formSuccess.hidden = false;
    formulario.reset();
});
