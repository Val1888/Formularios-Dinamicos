let productos = [];

function previewImage(event) {
  const reader = new FileReader();
  reader.onload = function() {
    const preview = document.getElementById('preview-imagen');
    preview.src = reader.result;
  }
  reader.readAsDataURL(event.target.files[0]);
}

function agregarProducto() {
  const nombre = document.getElementById('nombre').value;
  const descripcion = document.getElementById('descripcion').value;
  const precio = document.getElementById('precio').value;
  const imagen = document.getElementById('preview-imagen').src;

  if (nombre && descripcion && precio) {
    const producto = { nombre, descripcion, precio, imagen };
    productos.push(producto);
    mostrarProductos();
    document.getElementById('formulario-producto').reset();
    document.getElementById('preview-imagen').src = 'recursos/default.png';
  } else {
    alert('Por favor, completa todos los campos.');
  }
}

function mostrarProductos() {
  const container = document.getElementById('productos-container');
  container.innerHTML = '';
  
  productos.forEach(prod => {
    const card = document.createElement('div');
    card.classList.add('grid-card');
    card.innerHTML = `
      <img src="${prod.imagen}" alt="${prod.nombre}" class="grid-img">
      <h3>${prod.nombre}</h3>
      <p>${prod.descripcion}</p>
      <p>Precio: $${prod.precio}</p>
    `;
    container.appendChild(card);
  });
}