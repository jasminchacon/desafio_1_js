const precio = 400000;

const precioSpan = document.querySelector(".precio-inicial");

const totalSpan = document.querySelector(".valor-total");

const cantidadSpan = document.querySelector(".cantidad");

const botonSuma = document.querySelector(".botonSuma");

const botonResta = document.querySelector(".botonResta");

let cantidad = 0;
precioSpan.innerHTML = precio;
cantidadSpan.textContent = cantidad;
totalSpan.textContent = 0;

function actualizarTotal() {
  totalSpan.textContent = cantidad * precio;
}

function aumentarCantidad() {
  cantidad += 1;
  cantidadSpan.textContent = cantidad;
  actualizarTotal();
}

function restarCantidad() {
  if (cantidad > 0) {
    cantidad -= 1;
    cantidadSpan.textContent = cantidad;
    actualizarTotal();
  }
}

botonSuma.onclick = aumentarCantidad;
botonResta.onclick = restarCantidad;
