// 1. querySelector y Función de Flecha (Cambio de nombre al cargar)
const titulo = document.querySelector("#titulo");
titulo.textContent = "Tienda Gaming";

// 2. Evento mouseover y Función Anónima (Muestra saludo al pasar el mouse)
titulo.addEventListener("mouseover", function() {
    const nombre = document.getElementById("inputNombre").value || "Jugador";
    alert("¡Hola " + nombre + "! Bienvenido a la Tienda Gaming");
});

// 3. getElementById y Función de Flecha (Botón simple)
const btn = document.getElementById("btnSaludo");
btn.onclick = () => alert("Botón de saludo presionado");

// 4. querySelector para cambiar color (Función de Flecha)
const caja = document.querySelector(".caja-interactiva");
caja.onclick = () => {
    caja.style.backgroundColor = "#58a6ff";
    caja.style.color = "white";
};

// 5. getElementById para Imagen (Doble clic)
const imagen = document.getElementById("logoGaming");
imagen.ondblclick = function() {
    this.style.border = "5px solid #00ff66";
};

// 6. querySelectorAll y Función Nominal (Suma de elementos)
function agregarMision() {
    const lista = document.getElementById("lista-tareas");
    const totalItems = document.querySelectorAll(".item"); 
    let nuevoItem = document.createElement("li");
    nuevoItem.className = "item";
    nuevoItem.textContent = "Misión " + (totalItems.length + 1) + " registrada";
    lista.appendChild(nuevoItem);
}

// 7. querySelector y Función Anónima para el Footer
document.querySelector("#pie-pagina").addEventListener("click", function() {
    this.innerHTML = "<strong>Fecha:</strong> " + new Date().toLocaleDateString();
});

// 8. COMPONENTE PERSONALIZADO 
class TarjetaGamer extends HTMLElement {
    constructor() {
        super();
        this.innerHTML = `
            <div style="background: #21262d; padding: 15px; border-radius: 8px; border: 1px solid #58a6ff;">
                <p><strong>Estado:</strong> En línea</p>
                <p><strong>Servidor:</strong> LATAM xd</p> 
               
            </div>
        `;
    }
}
customElements.define("tarjeta-gamer", TarjetaGamer);