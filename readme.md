# 📋 Tablero Kanban Interactivo

Este es un proyecto de programación web que implementa un **Tablero Kanban** funcional. Permite a los usuarios gestionar tareas de forma visual, moviéndolas entre diferentes estados y eliminándolas mediante una interfaz intuitiva de "Arrastrar y Soltar" (Drag & Drop).

![Vista previa del Proyecto](./screenshot.png)

## 🚀 Funcionalidades Principales

* **Gestión de Tareas:**
    * ✅ **Agregar Tareas:** Input dinámico para crear nuevas tarjetas en la columna "To Do".
    * 🔄 **Drag & Drop:** Arrastra las tareas libremente entre las columnas:
        * *To Do* (Por hacer)
        * *In Progress* (En progreso)
        * *Done* (Terminado)
    * 🗑️ **Eliminar Tareas:** Zona de papelera interactiva. Al arrastrar una tarea sobre ella, se elimina del tablero.

## 🛠️ Tecnologías Utilizadas

Este proyecto fue construido utilizando tecnologías web estándar (Vanilla JS):

* **HTML5:** Estructura semántica.
* **CSS3:** Flexbox, diseño responsive y transiciones.
* **JavaScript (ES6):** Manipulación del DOM y API nativa de Drag and Drop.

## 📂 Estructura del Proyecto

```text
📁 proyecto-kanban/
│
├── 📄 index.html      # Estructura principal
├── 🎨 style.css       # Estilos visuales
├── 📜 script.js       # Lógica del Drag & Drop
├── 🖼️ screenshot.png  # Captura de pantalla (¡Importante!)
└── 📝 README.md       # Documentación