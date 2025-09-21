async function cargarGatitos() {
  const response = await fetch('https://api.thecatapi.com/v1/images/search?limit=10');
  const datos = await response.json();
  const container = document.getElementById('api-container');
  container.innerHTML = '';
  
  datos.forEach(gatito => {
    const card = document.createElement('div');
    card.classList.add('grid-card');
    card.innerHTML = `
      <img src="${gatito.url}" alt="Gatito" class="grid-img">
      <p>¡Gatito adorable!</p>
    `;
    container.appendChild(card);
  });
}