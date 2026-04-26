let carrito = JSON.parse(localStorage.getItem("carrito")) || [];

function detectarCelular() {
    let nombres = carrito.map(p => p.nombre);

    if (nombres.includes("iPhone 16")) return "iphone";
    if (nombres.includes("Samsung S25 Ultra")) return "samsung";
    if (nombres.includes("Huawei Pura 80")) return "huawei";

    return null;
}

function mostrarAccesorios() {
    const contenedor = document.getElementById("contenedorAccesorios");
    const tipo = detectarCelular();

    if (!tipo) {
        contenedor.innerHTML = "<p>Compra un celular para ver accesorios.</p>";
        return;
    }

    let html = "";

    if (tipo === "iphone") {
        html += crearCard("AirPods 4 Pro", 5999, "imaAcce/a.jpg");
    }

    if (tipo === "samsung") {
        html += crearCard("Cargador rápido Samsung", 799, "imaAcce/c.jpg");
    }

    if (tipo === "huawei") {
        html += crearCard("Mica Huawei", 299, "imaAcce/m.webp");
    }

    contenedor.innerHTML = html;
}

function crearCard(nombre, precio, img) {
    return `
    <div class="card">
        <img src="${img}" class="img-producto">
        <p class="nombre">${nombre}</p>
        <p class="precio">$${precio}</p>
        <button class="btn" onclick="agregar('${nombre}', ${precio}, this.previousElementSibling)">Comprar</button>
    </div>
    `;
}

function agregar(nombre, precio, imgElement) {
    const icono = document.getElementById("iconoCarrito");
    const img = imgElement.cloneNode(true);

    const rect = imgElement.getBoundingClientRect();
    const destino = icono.getBoundingClientRect();

    img.classList.add("fly");
    img.style.top = rect.top + "px";
    img.style.left = rect.left + "px";

    document.body.appendChild(img);

    setTimeout(() => {
        img.style.top = destino.top + "px";
        img.style.left = destino.left + "px";
        img.style.opacity = "0.5";
    }, 10);

    setTimeout(() => img.remove(), 800);

    icono.classList.add("animar");
    setTimeout(() => icono.classList.remove("animar"), 400);

    carrito.push({ nombre, precio });
    guardar();
}

function guardar() {
    localStorage.setItem("carrito", JSON.stringify(carrito));
    render();
}

function render() {
    const items = document.getElementById("items");
    const total = document.getElementById("total");
    const contador = document.getElementById("contador");

    let suma = 0;
    items.innerHTML = "";

    carrito.forEach((p, i) => {
        suma += p.precio;

        items.innerHTML += `
        <div>
            ${p.nombre} - $${p.precio}
            <button onclick="eliminar(${i})">❌</button>
        </div>`;
    });

    total.textContent = suma;
    contador.textContent = carrito.length;
}

function eliminar(i) {
    carrito.splice(i, 1);
    guardar();
}

function vaciarCarrito() {
    carrito = [];
    guardar();
}

function toggleCarrito() {
    document.getElementById("carrito").classList.toggle("activo");
}

mostrarAccesorios();
render();