document.querySelectorAll(".carousel").forEach((carousel) => {
    const images = carousel.querySelectorAll("img");
    const next = carousel.querySelector(".next");
    const prev = carousel.querySelector(".prev");

    let index = 0;

    function show() {
        images.forEach((img, i) => {
            img.classList.remove("active");
            if (i === index) img.classList.add("active");
        });
    }

    show();

    next.onclick = () => {
        index = (index + 1) % images.length;
        show();
    };

    prev.onclick = () => {
        index = (index - 1 + images.length) % images.length;
        show();
    };
});


let carrito = JSON.parse(localStorage.getItem("carrito")) || [];

function toggleCarrito() {
    document.getElementById("carrito").classList.toggle("activo");
}


function detectarModelo() {
    let modelo = null;

    carrito.forEach(p => {
        if (p.nombre.includes("iPhone")) modelo = "iphone";
        if (p.nombre.includes("Samsung")) modelo = "samsung";
        if (p.nombre.includes("Huawei")) modelo = "huawei";
    });

    return modelo;
}


function filtrarFundas() {
    const modelo = detectarModelo();
    const cards = document.querySelectorAll(".card");

    if (!modelo) return;

    cards.forEach(card => {
        if (card.dataset.modelo === modelo) {
            card.style.display = "block";
        } else {
            card.style.display = "none";
        }
    });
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
        img.style.width = "20px";
        img.style.height = "20px";
        img.style.opacity = "0.5";
    }, 10);

    setTimeout(() => img.remove(), 800);

    setTimeout(() => {
        icono.classList.add("animar");
        setTimeout(() => icono.classList.remove("animar"), 400);
    }, 700);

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

    items.innerHTML = "";
    let suma = 0;

    carrito.forEach((prod, i) => {
        suma += prod.precio;

        items.innerHTML += `
            <div class="item">
                <span>${prod.nombre}</span>
                <span>$${prod.precio}</span>
                <button onclick="eliminar(${i})">❌</button>
            </div>
        `;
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

render();
filtrarFundas();