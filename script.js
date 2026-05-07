// ===== PARTÍCULAS =====
particlesJS("particles-js", {
  particles: {
    number: { value: 80 },
    size: { value: 2 },
    move: { speed: 1 },
    line_linked: {
      enable: true,
      opacity: 0.2
    }
  }
});

// ===== MODO =====
let modo = "registro";

// CAMBIAR MODO
function cambiarModo() {
    const titulo = document.getElementById("titulo");
    const btn = document.getElementById("btnPrincipal");
    const textoModo = document.getElementById("textoModo");
    const linkModo = document.getElementById("linkModo");
    const nombreGrupo = document.getElementById("nombreGrupo");
    const checkGrupo = document.getElementById("checkGrupo");

    if (modo === "registro") {
        modo = "login";

        titulo.textContent = "Iniciar sesión";
        btn.textContent = "Entrar";
        textoModo.textContent = "¿No tienes cuenta?";
        linkModo.textContent = "Crear cuenta";

        nombreGrupo.style.display = "none";
        checkGrupo.style.display = "none";

    } else {
        modo = "registro";

        titulo.textContent = "Crear cuenta";
        btn.textContent = "Crear cuenta";
        textoModo.textContent = "¿Ya tienes cuenta?";
        linkModo.textContent = "Inicia sesión";

        nombreGrupo.style.display = "flex";
        checkGrupo.style.display = "block";
    }
}

// ===== ACCIÓN =====
function accion() {
    if (modo === "registro") {
        registrar();
    } else {
        login();
    }
}

// ===== REGISTRO =====
function registrar() {
    const nombre = document.getElementById("nombre").value.trim();
    const apellido = document.getElementById("apellido").value.trim();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();
    const terminos = document.getElementById("terminos").checked;
    const mensaje = document.getElementById("mensaje");

    if (!nombre || !apellido || !email || !password) {
        mensaje.style.color = "red";
        mensaje.textContent = "Completa todos los campos ❌";
        return;
    }

    if (!terminos) {
        mensaje.style.color = "orange";
        mensaje.textContent = "Acepta los términos ⚠️";
        return;
    }

    const usuario = { nombre, apellido, email, password };
    localStorage.setItem("usuario", JSON.stringify(usuario));

    mensaje.style.color = "lightgreen";
    mensaje.textContent = "Cuenta creada 🚀";

    // 👉 CAMBIAR AUTOMÁTICAMENTE A LOGIN
    cambiarModo();
}

// ===== LOGIN =====
function login() {
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();
    const mensaje = document.getElementById("mensaje");

    const usuario = JSON.parse(localStorage.getItem("usuario"));

    if (!usuario) {
        mensaje.style.color = "red";
        mensaje.textContent = "No hay usuarios registrados ❌";
        return;
    }

    if (email === usuario.email && password === usuario.password) {
        mensaje.style.color = "lightgreen";
        mensaje.textContent = "Bienvenido " + usuario.nombre + " 👋";

        // 🔥 GUARDAR SESIÓN
        localStorage.setItem("sesionActiva", "true");

        // 🔥 REDIRECCIÓN A LA APP
        setTimeout(() => {
            window.location.href = "app.html"; // 👈 crea este archivo
        }, 1000);

    } else {
        mensaje.style.color = "red";
        mensaje.textContent = "Datos incorrectos ❌";
    }
}


// ===== FRASES AUTOMÁTICAS =====
window.addEventListener("DOMContentLoaded", () => {

    const frases = [
        "Capturando Momentos ",
        "Creando Recuerdos ",
        "Historias que perduran ",
        "Vive cada instante "
    ];

    let i = 0;
    const texto = document.getElementById("frase");

    if (!texto) return; // evita errores si no existe

    setInterval(() => {
        texto.style.opacity = 0;

        setTimeout(() => {
            texto.textContent = frases[i];
            texto.style.opacity = 1;
            i = (i + 1) % frases.length;
        }, 300);

    }, 3000);

});

// 🔐 SI YA HAY SESIÓN, ENTRA DIRECTO A LA APP
if (localStorage.getItem("sesionActiva") === "true") {
    window.location.href = "app.html";
}