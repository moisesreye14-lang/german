function cerrarSesion() {
    localStorage.removeItem("sesionActiva");
    window.location.href = "index.html";
}

// ===== NOTICIAS FAKE =====
const noticias = [
    {
        titulo: "Descubrimiento en Marte",
        texto: "Científicos detectan nuevas señales de agua bajo la superficie.",
        imagen: "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa"
    },
    {
        titulo: "Nueva galaxia detectada",
        texto: "Telescopios revelan una estructura nunca antes vista.",
        imagen: "https://images.unsplash.com/photo-1462331940025-496dfbfc7564"
    },
    {
        titulo: "Viajes al espacio",
        texto: "Empresas privadas avanzan en turismo espacial.",
        imagen: "https://images.unsplash.com/photo-1447433819943-74a20887a5b4"
    },
    {
        titulo: "Misión lunar",
        texto: "Preparan el regreso del ser humano a la Luna.",
        imagen: "https://images.unsplash.com/photo-1454789548928-9efd52dc4031"
    }
];

// ===== MOSTRAR NOTICIAS =====
function cargarNoticias() {
    const contenedor = document.getElementById("noticias");
    contenedor.innerHTML = "";

    noticias.forEach(n => {
        const card = document.createElement("div");
        card.className = "card";

        card.innerHTML = `
            <img src="${n.imagen}">
            <h3>${n.titulo}</h3>
            <p>${n.texto}</p>
        `;

        contenedor.appendChild(card);
    });
}

cargarNoticias();

// ===== ROTAR NOTICIAS (EFECTO PRO) =====
setInterval(() => {
    noticias.push(noticias.shift()); // mueve la primera al final
    cargarNoticias();
}, 5000);

// ===== CERRAR SESIÓN =====
function cerrarSesion() {
    localStorage.removeItem("sesionActiva");
    window.location.href = "index.html";
}