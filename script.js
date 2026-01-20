// 1. SELECCIÓN DE ELEMENTOS
const lists = document.querySelectorAll(".list");
const addBtn = document.getElementById("addBtn");
const taskInput = document.getElementById("taskInput");
const trash = document.getElementById("trash");

// Seleccionamos las tarjetas iniciales (las que ya están en el HTML)
const initialCards = document.querySelectorAll(".card");

// 2. ASIGNAR EVENTOS A LAS TARJETAS EXISTENTES
initialCards.forEach(card => {
    attachDragEvents(card);
});

// 3. ASIGNAR EVENTOS A LAS LISTAS (Zonas donde soltar)
lists.forEach(list => {
    list.addEventListener("dragover", dragOver);
    list.addEventListener("dragenter", dragEnter);
    list.addEventListener("dragleave", dragLeave);
    list.addEventListener("drop", dragDrop);
});

// 4. LÓGICA PARA AGREGAR TAREA
addBtn.addEventListener("click", () => {
    const text = taskInput.value;
    
    if (text.trim() === "") {
        alert("¡Escribe algo primero!");
        return;
    }

    // Crear la nueva tarjeta
    const newCard = document.createElement("div");
    newCard.classList.add("card");
    newCard.draggable = true;
    newCard.innerText = text;
    newCard.id = "card-" + Date.now(); // ID único basado en la fecha

    // IMPORTANTE: Asignar eventos de arrastre a la NUEVA tarjeta
    attachDragEvents(newCard);

    // Agregar a la primera lista (To Do)
    document.getElementById("list1").appendChild(newCard);

    // Limpiar input
    taskInput.value = "";
});

// 5. LÓGICA DE LA PAPELERA (ELIMINAR)
trash.addEventListener("dragover", (e) => {
    e.preventDefault(); // Permitir soltar
    trash.classList.add("over");
});

trash.addEventListener("dragleave", () => {
    trash.classList.remove("over");
});

trash.addEventListener("drop", (e) => {
    e.preventDefault();
    trash.classList.remove("over");

    const id = e.dataTransfer.getData("text/plain");
    const card = document.getElementById(id);
    
    if (card) {
        card.remove(); // Eliminar del DOM
        console.log("Tarea eliminada");
    }
});

// --- FUNCIONES AUXILIARES (Drag & Drop) ---

// Función para darle "poderes" de arrastre a cualquier tarjeta (nueva o vieja)
function attachDragEvents(card) {
    card.addEventListener("dragstart", dragStart);
    card.addEventListener("dragend", dragEnd);
}

function dragStart(e) {
    // Guardamos el ID de lo que arrastramos
    e.dataTransfer.setData("text/plain", this.id);
    this.classList.add("dragging"); // Opcional: para estilos css si quieres
    setTimeout(() => {
        this.style.display = "none"; // Ocultar visualmente mientras arrastras
    }, 0);
}

function dragEnd() {
    this.style.display = "block"; // Volver a mostrar si no se soltó correctamente
    this.classList.remove("dragging");
}

function dragOver(e) {
    e.preventDefault(); // Necesario para permitir el drop
}

function dragEnter(e) {
    e.preventDefault();
    this.classList.add("over"); // Color de fondo gris
}

function dragLeave() {
    this.classList.remove("over");
}

function dragDrop(e) {
    this.classList.remove("over");
    
    // Recuperar el ID
    const id = e.dataTransfer.getData("text/plain");
    const card = document.getElementById(id);
    
    // Mover la tarjeta a esta lista
    this.appendChild(card);
    
    // Asegurarnos que se vea (por si se ocultó en dragStart)
    card.style.display = "block";
}