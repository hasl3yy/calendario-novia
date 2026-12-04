// ⚠️ CAMBIA ESTO A false ANTES DE ENVIÁRSELO A TU NOVIA
const MODO_PRUEBA = true; 

// 🎁 PERSONALIZA AQUÍ LOS 24 DÍAS
// Puedes dejar 'imagen' o 'cupon' vacíos ("") si ese día no lleva foto o cupón.
const sorpresas = [
    {
        dia: 1,
        titulo: "¡Empieza la cuenta regresiva!",
        mensaje: "Quería hacerte algo especial este mes para recordarte lo mucho que te amo y lo feliz que me haces cada día.",
        imagen: "assets/dia1.jpg",
        cupon: ""
    },
    {
        dia: 2,
        titulo: "Un antojito para ti",
        mensaje: "Porque te mereces que te consientan hoy y siempre.",
        imagen: "",
        cupon: "Vale por un café y tu postre favorito, yo invito ☕🍰"
    },
    {
        dia: 3,
        titulo: "Uno de mis recuerdos favoritos",
        mensaje: "Amo esta foto nuestra. Siempre que la veo me saca una sonrisa.",
        imagen: "assets/dia3.jpg",
        cupon: ""
    },
    {
        dia: 4,
        titulo: "Noche de relajación",
        mensaje: "Hoy toca consentirte después de un día pesado.",
        imagen: "",
        cupon: "Vale por un masaje de 20 minutos sin quejas 💆‍♀️❤️"
    }
    // 👉 Sigue copiando y pegando bloques así hasta llegar al día 24...
];

// Rellenar automáticamente los días que falten hasta el 24 (para que no te dé error mientras lo armas)
for (let i = sorpresas.length + 1; i <= 24; i++) {
    sorpresas.push({
        dia: i,
        titulo: `Sorpresa del Día ${i}`,
        mensaje: "Aquí va un mensaje súper lindo para ti ❤️",
        imagen: "",
        cupon: i % 3 === 0 ? "Vale por una cita sorpresa 🎟️" : ""
    });
}

// --- LÓGICA DEL CALENDARIO (No necesitas tocar nada de aquí hacia abajo) ---

const calendarioEl = document.getElementById("calendario");
const modal = document.getElementById("modal");
const cerrarModalBtn = document.getElementById("cerrar-modal");

// Obtener fecha actual
const hoy = new Date();
const mesActual = hoy.getMonth(); // 11 es Diciembre (enero es 0)
const diaActual = hoy.getDate();

// Cargar días abiertos guardados en el navegador
let diasAbiertos = JSON.parse(localStorage.getItem("adviento_abiertos")) || [];

function renderizarCalendario() {
    calendarioEl.innerHTML = "";

    sorpresas.forEach(item => {
        const card = document.createElement("div");
        card.classList.add("dia-card");

        // Verificar si el día está disponible (Es diciembre y el día ya llegó, o estamos en modo prueba)
        const estaDisponible = MODO_PRUEBA || (mesActual === 11 && item.dia <= diaActual);
        const yaAbierto = diasAbiertos.includes(item.dia);

        if (!estaDisponible) {
            card.classList.add("bloqueado");
        } else if (yaAbierto) {
            card.classList.add("abierto");
        }

        card.innerHTML = `
            <span class="dia-numero">${item.dia}</span>
            <span class="dia-estado">${!estaDisponible ? "🔒" : (yaAbierto ? "❤️" : "🎁")}</span>
        `;

        card.addEventListener("click", () => {
            if (!estaDisponible) {
                alert(`¡Tranquila curiosa! 🤭 Aún falta para el ${item.dia} de diciembre.`);
                return;
            }
            abrirSorpresa(item);
        });

        calendarioEl.appendChild(card);
    });
}

function abrirSorpresa(item) {
    document.getElementById("modal-titulo").textContent = item.titulo;
    document.getElementById("modal-mensaje").textContent = item.mensaje;

    const imgEl = document.getElementById("modal-imagen");
    if (item.imagen) {
        imgEl.src = item.imagen;
        imgEl.classList.remove("oculto");
    } else {
        imgEl.classList.add("oculto");
    }

    const cuponEl = document.getElementById("modal-cupon");
    if (item.cupon) {
        document.getElementById("cupon-texto").textContent = item.cupon;
        cuponEl.classList.remove("oculto");
    } else {
        cuponEl.classList.add("oculto");
    }

    modal.classList.remove("oculto");

    // Guardar como abierto
    if (!diasAbiertos.includes(item.dia)) {
        diasAbiertos.push(item.dia);
        localStorage.setItem("adviento_abiertos", JSON.stringify(diasAbiertos));
        renderizarCalendario();
    }
}

cerrarModalBtn.addEventListener("click", () => modal.classList.add("oculto"));
modal.addEventListener("click", (e) => {
    if (e.target === modal) modal.classList.add("oculto");
});

// Control de música
const btnMusica = document.getElementById("btn-musica");
const audio = document.getElementById("musica-fondo");
let sonando = false;

btnMusica.addEventListener("click", () => {
    if (sonando) {
        audio.pause();
        btnMusica.textContent = "🎵 Poner musiquita";
    } else {
        audio.play();
        btnMusica.textContent = "⏸️ Pausar música";
    }
    sonando = !sonando;
});

// Generar copos de nieve
function crearNieve() {
    const container = document.getElementById("nieve-container");
    for (let i = 0; i < 30; i++) {
        const copo = document.createElement("div");
        copo.classList.add("copo");
        copo.textContent = "❄";
        copo.style.left = Math.random() * 100 + "vw";
        copo.style.animationDuration = (Math.random() * 5 + 5) + "s";
        copo.style.opacity = Math.random();
        copo.style.fontSize = (Math.random() * 10 + 10) + "px";
        container.appendChild(copo);
    }
}

crearNieve();
renderizarCalendario();