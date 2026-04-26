
function mostrarLogin() {
    document.getElementById("login").style.display = "block";
    document.getElementById("registro").style.display = "none";
}

function mostrarRegistro() {
    document.getElementById("login").style.display = "none";
    document.getElementById("registro").style.display = "block";
}

function registrar() {
    const user = document.getElementById("regUser").value;
    const pass = document.getElementById("regPass").value;

    if (user === "" || pass === "") {
        alert("Llena todos los campos");
        return;
    }

    localStorage.setItem("usuario", user);
    localStorage.setItem("password", pass);

    alert("Cuenta creada");
    mostrarLogin();
}


function iniciarSesion() {
    const user = document.getElementById("loginUser").value;
    const pass = document.getElementById("loginPass").value;

    const savedUser = localStorage.getItem("usuario");
    const savedPass = localStorage.getItem("password");

    if (user === savedUser && pass === savedPass) {
        localStorage.setItem("sesion", "activa");
        window.location.href = "tienda.html";
    } else {
        alert("Datos incorrectos");
    }
}