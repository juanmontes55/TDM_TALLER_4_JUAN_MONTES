import { getItems, getItem, createItem, updateItem, deleteItem } from "./services/api.js";
import { renderItems, resetForm, fillForm } from "./ui/ui.js";

const form = document.getElementById("itemForm");
const tableBody = document.getElementById("itemsTable");
const submitBtn = document.getElementById("submitBtn");
let editingId = null;

// Eventos de tabla (delegación)
tableBody.addEventListener("click", async (e) => {
    const btn = e.target.closest("button");
    if (!btn) return;

    const id = Number(btn.dataset.id);

    if (btn.classList.contains("btn-delete")) {
        try {
            await deleteItem(id);
            loadItems();
        } catch (err) {
            console.error("Error eliminando:", err);
            alert("No se pudo eliminar el item.");
        }
    } else if (btn.classList.contains("btn-edit")) {
        try {
            if (editingId === id) {
                resetForm(form, submitBtn);
                editingId = null;
                return;
            }
            const item = await getItem(id);
            fillForm(form, item, submitBtn);
            editingId = id;
        } catch (err) {
            console.error("Error cargando item:", err);
            alert("No se pudo cargar el item para edición.");
        }
    }
});

// Envío del form
form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const name = form.querySelector("#name").value.trim();
    const description = form.querySelector("#description").value.trim();
    const price = parseFloat(form.querySelector("#price").value);
    const category = form.querySelector("#category").value.trim();
    const stock = parseInt(form.querySelector("#stock").value, 10);
    const date = form.querySelector("#date").value;

    // Validaciones
    if (!name) {
        alert("El campo nombre es obligatorio");
        return;
    }
    if (isNaN(price) || price < 0) {
        alert("El precio debe ser un número mayor o igual a 0");
        return;
    }
    if (!category) {
        alert("La categoría es obligatoria");
        return;
    }
    if (isNaN(stock) || stock < 0) {
        alert("El stock debe ser un número mayor o igual a 0");
        return;
    }
    if (!date) {
        alert("La fecha es obligatoria");
        return;
    }

    const data = { name, description, price, category, stock, date };

    try {
        if (editingId) {
            await updateItem(editingId, data);
            editingId = null;
        } else {
            await createItem(data);
        }

        resetForm(form, submitBtn);
        loadItems();
    } catch (err) {
        console.error("Error guardando item:", err);
        alert("No se pudo guardar el item.");
    }
});

// Cargar al inicio
async function loadItems() {
    try {
        const items = await getItems();
        renderItems(items, tableBody);
    } catch (err) {
        console.error("Error cargando lista:", err);
        alert("No se pudieron cargar los items.");
    }
}

loadItems();