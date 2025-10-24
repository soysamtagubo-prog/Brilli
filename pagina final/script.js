// ===== Efecto degradado HSL con mouse =====
document.addEventListener('mousemove', (e) => {
    const viewportHeight = window.innerHeight;
    const normalizedY = e.clientY / viewportHeight;
    const luminosity = (1 - normalizedY) * 70;
    const saturation = 10 + Math.abs(normalizedY - 0.5) * 10;
    const hue = 240;
    const color = `hsl(${hue}, ${saturation}%, ${luminosity}%)`;
    document.body.style.backgroundColor = color;
});

// ===== Carrito funcional =====
const carritoBtn = document.getElementById('btnCarrito');
const carritoContenido = document.getElementById('carritoContenido');
const listaCarrito = document.getElementById('listaCarrito');
const totalCarritoEl = document.getElementById('totalCarrito');
const cantidadCarritoEl = document.getElementById('cantidadCarrito');

let carrito = [];

carritoBtn.addEventListener('click', () => {
    carritoContenido.style.display = carritoContenido.style.display === 'block' ? 'none' : 'block';
});

document.querySelectorAll('.btn-agregar').forEach(btn => {
    btn.addEventListener('click', () => {
        const nombre = btn.dataset.nombre;
        const precio = Number(btn.dataset.precio);
        carrito.push({ nombre, precio });
        actualizarCarrito();
    });
});

function actualizarCarrito() {
    if(carrito.length === 0){
        listaCarrito.innerHTML = '<li>Aún no hay productos.</li>';
        totalCarritoEl.textContent = 'Total: $0';
        cantidadCarritoEl.textContent = '0';
        return;
    }

    listaCarrito.innerHTML = '';
    let total = 0;
    carrito.forEach((item, index) => {
        total += item.precio;
        const li = document.createElement('li');
        li.innerHTML = `${item.nombre} - $${item.precio.toLocaleString('es-MX')}
                        <button class="btn btn-sm btn-danger" onclick="eliminarDelCarrito(${index})">X</button>`;
        listaCarrito.appendChild(li);
    });
    totalCarritoEl.textContent = 'Total: $' + total.toLocaleString('es-MX');
    cantidadCarritoEl.textContent = carrito.length;
}

function eliminarDelCarrito(index) {
    carrito.splice(index, 1);
    actualizarCarrito();
}

