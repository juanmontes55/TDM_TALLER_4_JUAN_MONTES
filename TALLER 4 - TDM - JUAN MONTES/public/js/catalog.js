const API_URL = "/api/items";
const catalogContainer = document.getElementById("catalogContainer");

// Referencias al modal
const itemModal = document.getElementById("itemModal");
const closeModalBtn = document.getElementById("closeModal");
const modalTitle = document.getElementById("modalTitle");
const modalPrice = document.getElementById("modalPrice");
const modalCategory = document.getElementById("modalCategory");
const modalStock = document.getElementById("modalStock");
const modalDate = document.getElementById("modalDate");
const modalDescription = document.getElementById("modalDescription");

// Función principal para cargar los items
async function loadCatalog() {
  try {
    const res = await fetch(API_URL);
    if (!res.ok) throw new Error("Error en la respuesta del servidor");

    const items = await res.json();
    catalogContainer.innerHTML = "";

    if (!items.length) {
      catalogContainer.innerHTML = "<p>No hay productos disponibles.</p>";
      return;
    }

    items.forEach((item) => renderItem(item));
  } catch (err) {
    console.error("Error cargando catálogo:", err);
    catalogContainer.innerHTML =
      "<p>Error al cargar el catálogo. Intenta de nuevo más tarde.</p>";
  }
}

// Renderizar cada tarjeta
function renderItem(item) {
  const card = document.createElement("div");
  card.classList.add("card");

  card.innerHTML = `
      <h3>${item.name}</h3>
      <p><strong>Precio:</strong> $${item.price ? item.price.toFixed(2) : "N/A"}</p>
      <p><strong>Categoría:</strong> ${item.category || "Sin categoría"}</p>
      <button class="btn-detail" data-id="${item.id}">Ver más</button>
  `;

  catalogContainer.appendChild(card);
}

// Función para cargar detalle y mostrar el modal
async function showItemDetail(id) {
  try {
    const res = await fetch(`${API_URL}/${id}`);
    if (!res.ok) throw new Error("Error cargando detalle");

    const item = await res.json();

    modalTitle.textContent = item.name;
    modalPrice.textContent = item.price ? `$${item.price.toFixed(2)}` : "N/A";
    modalCategory.textContent = item.category || "Sin categoría";
    modalStock.textContent = item.stock ?? "N/A";
    modalDate.textContent = item.date || "N/A";
    modalDescription.textContent = item.description || "Sin descripción";

    itemModal.classList.remove("hidden");
  } catch (err) {
    console.error("Error mostrando detalle:", err);
    alert("No se pudo cargar el detalle del producto.");
  }
}

// Delegación de eventos para botones "Ver más"
catalogContainer.addEventListener("click", (e) => {
  const btn = e.target.closest(".btn-detail");
  if (btn) {
    const id = btn.dataset.id;
    showItemDetail(id);
  }
});

// Cerrar modal
closeModalBtn.addEventListener("click", () => {
  itemModal.classList.add("hidden");
});

// Cerrar modal al hacer click fuera del contenido
window.addEventListener("click", (e) => {
  if (e.target === itemModal) {
    itemModal.classList.add("hidden");
  }
});

// Inicializar catálogo
loadCatalog();