if (localStorage.getItem("sesion") !== "activa") {
    window.location.href = "login.html";
}

const usuario = localStorage.getItem("usuario");

if (usuario) {
    document.getElementById("usuarioActivo").textContent =
        "👤 " + usuario;
}

function cerrarSesion() {
    localStorage.removeItem("sesion");
    window.location.href = "login.html";
}