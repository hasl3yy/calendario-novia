// ⚠️ CAMBIA ESTO A false ANTES DE ENVIÁRSELO A TU NOVIA
const MODO_PRUEBA = false;
const NOMBRE = "Mi amor";
const WHATSAPP = "50258273158";
const DESDE = new Date(2026, 5, 22);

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
    // 👉 Sigue copiando y pegando bloques así hasta llegar al día 23...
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

// 💌 DÍA 24: la gran carta final (usa \n para los saltos de línea)
sorpresas[23] = {
    dia: 24,
    titulo: "Feliz Navidad, mi amor 🎄",
    mensaje: "Escribe aquí tu carta...\n\nPuede tener varios párrafos.\n\nTe amo muchísimo. ❤️",
    imagen: "assets/dia24.jpg",
    cupon: "Vale por una cita navideña, la que tú elijas 🎁",
    especial: true
};

const RAZONES = [
    "Tu risa me arregla cualquier día",
    "Cómo me cuidas sin que te lo pida",
    "Tu forma de mirarme",
    "Lo valiente que eres",
    "Cómo te emocionas con lo que te gusta",
    "Tus abrazos largos",
    "Tu fortaleza y determinación",
    "Tu paciencia conmigo",
    "Cómo me haces sentir especial",
    "Tu creatividad y talento",
    "Tu generosidad y bondad",
    "Cómo me entiendes sin palabras",
    "Cómo me haces reír incluso en los días difíciles",
    "Tu forma de sorprenderme",
    "Cómo me apoyas en todo",
    "Tu pasión por lo que amas",
    "Tu ternura y dulzura",
    "Cómo me inspiras a ser mejor",
    "Tu honestidad y sinceridad",
    "Cómo me haces sentir amado",
    "Tu sentido del humor único",
    "Cómo me motivas a seguir mis sueños",
    "Cómo me haces sentir seguro y protegido",
    "Tu amor incondicional"
];

sorpresas.forEach((s, i) => { if (!s.razon && RAZONES[i]) s.razon = RAZONES[i]; });

// --- LÓGICA DEL CALENDARIO (No necesitas tocar nada de aquí hacia abajo) ---

const calendarioEl = document.getElementById("calendario");
const modal = document.getElementById("modal");
const modalContenido = modal.querySelector(".modal-contenido");
const cerrarModalBtn = document.getElementById("cerrar-modal");
const modalCupones = document.getElementById("modal-cupones");
const bienvenida = document.getElementById("bienvenida");

// Fecha actual
const hoy = new Date();
const mesActual = hoy.getMonth(); // 11 es Diciembre (enero es 0)
const diaActual = hoy.getDate();
const modalFinal = document.getElementById("modal-final");

// --- ALMACENAMIENTO SEGURO (no se rompe en modo privado) ---
const CLAVE = "adviento_abiertos";

function cargarAbiertos() {
    try {
        const datos = JSON.parse(localStorage.getItem(CLAVE));
        return Array.isArray(datos) ? datos : [];
    } catch (e) {
        return [];
    }
}

function guardarAbiertos() {
    try {
        localStorage.setItem(CLAVE, JSON.stringify(diasAbiertos));
    } catch (e) { }
}

let diasAbiertos = cargarAbiertos();
// Cupones canjeados
const CLAVE_CANJE = "adviento_canjeados";
function cargarCanjeados() {
    try {
        const d = JSON.parse(localStorage.getItem(CLAVE_CANJE));
        return Array.isArray(d) ? d : [];
    } catch (e) { return []; }
}
let canjeados = cargarCanjeados();
let itemActual = null;
let timerEscritura = null;

// Pide al navegador que no borre el progreso
if (navigator.storage && navigator.storage.persist) {
    navigator.storage.persist();
}

// 🔀 Poner en false para ver los días en orden 1, 2, 3...
const ORDEN_MEZCLADO = true;

// Mezcla siempre igual (misma semilla), así el orden no cambia entre visitas
function mezclar(lista, semilla) {
    const a = [...lista];
    let s = semilla;
    const azar = () => {
        s = (s + 0x6D2B79F5) | 0;
        let t = Math.imul(s ^ (s >>> 15), 1 | s);
        t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
    for (let i = a.length - 1; i > 0; i--) {
        const j = Math.floor(azar() * (i + 1));
        [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
}

function renderizarCalendario() {
    calendarioEl.innerHTML = "";

    const lista = ORDEN_MEZCLADO ? mezclar(sorpresas, 2026) : sorpresas;

    lista.forEach((item, idx) => {
        const card = document.createElement("div");
        card.classList.add("dia-card", "c" + ((idx + Math.floor(idx / 4)) % 4));


        // Disponible si es diciembre y el día ya llegó, o estamos en modo prueba
        const estaDisponible = MODO_PRUEBA || (mesActual === 11 && item.dia <= diaActual);
        const yaAbierto = diasAbiertos.includes(item.dia);

        if (!estaDisponible) card.classList.add("bloqueado");
        if (estaDisponible && yaAbierto) card.classList.add("abierta");
        if (item.especial) card.classList.add("especial");
        if (mesActual === 11 && item.dia === diaActual && !yaAbierto) card.classList.add("hoy");

        const icono = item.especial ? "🎄" : (item.cupon ? "🎟️" : "❤️");

        card.innerHTML = `
            <div class="interior">${icono}</div>
            <div class="puerta">
                <span class="dia-numero">${item.dia}</span>
                <span class="dia-estado">${!estaDisponible ? "🔒" : "🎁"}</span>
            </div>
        `;

        card.addEventListener("click", () => {
            if (!estaDisponible) {
                mostrarBloqueado(item.dia);
                return;
            }

            if (diasAbiertos.includes(item.dia)) {
                abrirSorpresa(item);
                return;
            }
            // Primera vez: se abre la puerta y luego aparece el mensaje
            if (card.dataset.abriendo) return;
            card.dataset.abriendo = "1";
            card.classList.add("abierta");
            setTimeout(() => {
                abrirSorpresa(item);
                delete card.dataset.abriendo;
            }, 450);
        });

        calendarioEl.appendChild(card);
    });

    actualizarProgreso();
    actualizarBotonCupones();

}

// --- PROGRESO ---
function actualizarProgreso() {
    const total = sorpresas.length;
    const abiertos = diasAbiertos.filter(d => d >= 1 && d <= total).length;
    document.getElementById("progreso-barra").style.width = (abiertos / total * 100) + "%";
    document.getElementById("progreso-texto").textContent =
        `${abiertos} de ${total} detalles descubiertos`;
}

function prepararModal(titulo, mensaje, imagen, cupon, especial, item = null) {
    clearInterval(timerEscritura);
    itemActual = item;

    document.getElementById("modal-titulo").textContent = titulo;
    document.getElementById("modal-mensaje").textContent = mensaje;

    const imgEl = document.getElementById("modal-imagen");
    if (imagen) {
        imgEl.src = imagen;
        imgEl.classList.remove("oculto");
    } else {
        imgEl.classList.add("oculto");
    }

    const razonEl = document.getElementById("modal-razon");

    if (item && item.razon) {
        razonEl.textContent = `💗 Razón #${item.dia} por la que te amo: ${item.razon}`;
        razonEl.classList.remove("oculto");
    } else {
        razonEl.classList.add("oculto");
    }

    const audioEl = document.getElementById("modal-audio");
    audioEl.pause();
    if (item && item.audio) {
        audioEl.src = item.audio;
        audioEl.classList.remove("oculto");
    } else {
        audioEl.removeAttribute("src");
        audioEl.classList.add("oculto");
    }


    const cuponEl = document.getElementById("modal-cupon");
    if (cupon) {
        document.getElementById("cupon-texto").textContent = cupon;
        actualizarBotonCanjear();
        cuponEl.classList.remove("oculto");
    } else {
        cuponEl.classList.add("oculto");
    }

    modalContenido.classList.toggle("final", !!especial);
    modal.classList.remove("oculto");
}

function actualizarBotonCanjear() {
    const btn = document.getElementById("btn-canjear");

    const ya = itemActual && canjeados.includes(itemActual.dia);
    btn.textContent = ya ? "✅ Cupón canjeado" : "💌 Canjear cupón";
    btn.disabled = !!ya || !itemActual;
}

function escribirMensaje(texto) {
    const el = document.getElementById("modal-mensaje");
    el.textContent = "";
    let i = 0;
    timerEscritura = setInterval(() => {
        el.textContent = texto.slice(0, ++i);
        if (i >= texto.length) clearInterval(timerEscritura);
    }, 35);
}

function mostrarFinal() {

    document.getElementById("final-texto").textContent =
        `${NOMBRE}, abriste las 24 casillas.\n\nCada una fue una excusa para decirte lo mucho que te quiero, pero lo mejor no cabía en ninguna: eres mi regalo favorito, hoy y todos los días. ❤️`;
    document.getElementById("modal-final").classList.remove("oculto");
    lanzarConfeti(150);
}
function mostrarBloqueado(dia) {
    prepararModal(
        "🔒 ¡Tranquila, curiosa!",
        `Todavía falta para el ${dia} de diciembre. Ten paciencia, que lo bueno se hace esperar 🤭❤️`,
        "", "", false
    );
}

function abrirSorpresa(item) {
    prepararModal(item.titulo, item.mensaje, item.imagen, item.cupon, item.especial, item);
    if (item.especial) escribirMensaje(item.mensaje);

    lanzarConfeti(item.especial ? 120 : 50);

    if (!diasAbiertos.includes(item.dia)) {
        diasAbiertos.push(item.dia);
        guardarAbiertos();
        actualizarProgreso();
        actualizarBotonCupones();
        if (diasAbiertos.length >= sorpresas.length) setTimeout(mostrarFinal, 5000);
    }
}

// --- GALERÍA DE CUPONES ---
function cuponesDescubiertos() {
    return sorpresas
        .filter(s => s.cupon && diasAbiertos.includes(s.dia))
        .sort((a, b) => a.dia - b.dia);
}

function actualizarBotonCupones() {
    document.getElementById("btn-cupones").textContent =
        `🎟️ Mis cupones (${cuponesDescubiertos().length})`;
}

function abrirGaleriaCupones() {
    const lista = document.getElementById("lista-cupones");
    lista.innerHTML = "";
    const cupones = cuponesDescubiertos();

    if (cupones.length === 0) {
        const vacio = document.createElement("p");
        vacio.className = "vacio";
        vacio.textContent = "Aún no has descubierto ningún cupón. ¡Sigue abriendo casillas! 🎁";
        lista.appendChild(vacio);
    } else {
        cupones.forEach(s => {
            const div = document.createElement("div");
            div.className = "cupon";

            const etiqueta = document.createElement("span");
            etiqueta.className = "cupon-etiqueta";
           etiqueta.textContent = `🎟️ DÍA ${s.dia}` + (canjeados.includes(s.dia) ? " ✅ canjeado" : "");

            const texto = document.createElement("h3");
            texto.textContent = s.cupon;

            div.appendChild(etiqueta);
            div.appendChild(texto);
            lista.appendChild(div);
        });
    }
    modalCupones.classList.remove("oculto");
}

// --- CERRAR MODALES ---
function cerrarModales() {
    modal.classList.add("oculto");
    modalCupones.classList.add("oculto");
    modalFinal.classList.add("oculto");
}

cerrarModalBtn.addEventListener("click", () => modal.classList.add("oculto"));
document.getElementById("cerrar-cupones").addEventListener("click", () => modalCupones.classList.add("oculto"));

modal.addEventListener("click", (e) => {
    if (e.target === modal) modal.classList.add("oculto");
});
modalCupones.addEventListener("click", (e) => {
    if (e.target === modalCupones) modalCupones.classList.add("oculto");
});

// Cerrar con la tecla Esc
document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") cerrarModales();
});

document.getElementById("btn-cupones").addEventListener("click", abrirGaleriaCupones);

document.getElementById("btn-canjear").addEventListener("click", () => {
    if (!itemActual) return;
    const texto = `Hola mi amor 💌 Quiero canjear mi cupón del día ${itemActual.dia}: "${itemActual.cupon}"`;
    window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(texto)}`, "_blank");
    if (!canjeados.includes(itemActual.dia)) {
        canjeados.push(itemActual.dia);
        try { localStorage.setItem(CLAVE_CANJE, JSON.stringify(canjeados)); } catch (e) {}
    }
    actualizarBotonCanjear();
    lanzarConfeti(40);
});

document.getElementById("cerrar-final").addEventListener("click", () => modalFinal.classList.add("oculto"));
modalFinal.addEventListener("click", (e) => {
    if (e.target === modalFinal) modalFinal.classList.add("oculto");
});

cerrarModalBtn.addEventListener("click", () => modal.classList.add("oculto"));
document.getElementById("cerrar-cupones").addEventListener("click", () => modalCupones.classList.add("oculto"));

modal.addEventListener("click", (e) => {
    if (e.target === modal) modal.classList.add("oculto");
});
modalCupones.addEventListener("click", (e) => {
    if (e.target === modalCupones) modalCupones.classList.add("oculto");
});

// Cerrar con la tecla Esc
document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") cerrarModales();
});

document.getElementById("btn-cupones").addEventListener("click", abrirGaleriaCupones);

// --- MÚSICA ---
const btnMusica = document.getElementById("btn-musica");
const audio = document.getElementById("musica-fondo");
let sonando = false;

function actualizarBotonMusica() {
    btnMusica.textContent = sonando ? "⏸️ Pausar música" : "🎵 Poner musiquita";
}

function iniciarMusica() {
    audio.play()
        .then(() => { sonando = true; actualizarBotonMusica(); })
        .catch(() => { sonando = false; actualizarBotonMusica(); });
}

btnMusica.addEventListener("click", () => {
    if (sonando) {
        audio.pause();
        sonando = false;
        actualizarBotonMusica();
    } else {
        iniciarMusica();
    }
});

// --- PANTALLA DE BIENVENIDA ---
function entrar(conMusica) {
    if (conMusica) iniciarMusica();
    bienvenida.classList.add("saliendo");
    setTimeout(() => bienvenida.classList.add("oculto"), 650);
    lanzarConfeti(70);
}

document.getElementById("btn-entrar-musica").addEventListener("click", () => entrar(true));
document.getElementById("btn-entrar").addEventListener("click", () => entrar(false));

// --- NIEVE ---
function crearNieve() {
    const container = document.getElementById("nieve-container");
    for (let i = 0; i < 30; i++) {
        const copo = document.createElement("div");
        copo.classList.add("copo");
        copo.textContent = i % 5 === 0 ? "💗" : "❄";
        copo.style.left = Math.random() * 100 + "vw";
        copo.style.animationDuration = (Math.random() * 5 + 5) + "s";
        copo.style.opacity = Math.random();
        copo.style.fontSize = (Math.random() * 10 + 10) + "px";
        container.appendChild(copo);
    }
}

// --- CUENTA REGRESIVA ---
function actualizarCuentaRegresiva() {
    const el = document.getElementById("cuenta-regresiva");
    const ahora = new Date();
    const navidad = new Date(ahora.getFullYear(), 11, 25);
    const dias = Math.ceil((navidad - ahora) / 86400000);

    if (dias > 1) el.textContent = `🎅 Faltan ${dias} días para Navidad`;
    else if (dias === 1) el.textContent = "🎅 ¡Mañana es Navidad!";
    else if (dias === 0) el.textContent = "🎄 ¡Hoy es Navidad! ❤️";
    else el.textContent = "🎄 ¡Feliz Navidad! ❤️";
}


const lienzo = document.getElementById("confeti");
const ctx = lienzo.getContext("2d");
let particulas = [];
let animando = false;

function ajustarLienzo() {
    lienzo.width = window.innerWidth;
    lienzo.height = window.innerHeight;
}
window.addEventListener("resize", ajustarLienzo);
ajustarLienzo();

// Los emojis se dibujan UNA sola vez en mini-lienzos y luego se reutilizan
const TAM_SPRITE = 32;
const sprites = ["❤️", "💖", "✨", "🎄", "⭐", "🎁"].map(simbolo => {
    const c = document.createElement("canvas");
    c.width = c.height = TAM_SPRITE;
    const cx = c.getContext("2d");
    cx.font = "24px serif";
    cx.textAlign = "center";
    cx.textBaseline = "middle";
    cx.fillText(simbolo, TAM_SPRITE / 2, TAM_SPRITE / 2);
    return c;
});
const coloresConfeti = ["#ffd700", "#e91e63", "#ff5252", "#fff", "#f8bbd0"];

function lanzarConfeti(cantidad = 50) {
    for (let i = 0; i < cantidad; i++) {
        const esSprite = Math.random() < 0.4;
        particulas.push({
            x: window.innerWidth / 2,
            y: window.innerHeight / 2,
            vx: (Math.random() - 0.5) * 16,
            vy: Math.random() * -14 - 4,
            tam: Math.random() * 10 + 10,
            vida: 1,
            rot: Math.random() * 360,
            sprite: esSprite ? sprites[Math.floor(Math.random() * sprites.length)] : null,
            color: coloresConfeti[Math.floor(Math.random() * coloresConfeti.length)]
        });
    }
    if (!animando) {
        animando = true;
        requestAnimationFrame(animarConfeti);
    }
}


function animarConfeti() {
    ctx.clearRect(0, 0, lienzo.width, lienzo.height);

    for (const p of particulas) {
        p.vy += 0.35;
        p.x += p.vx;
        p.y += p.vy;
        p.vida -= 0.012;

        ctx.globalAlpha = Math.max(p.vida, 0);

        if (p.sprite) {
            ctx.drawImage(p.sprite, p.x, p.y, p.tam * 1.6, p.tam * 1.6);
        } else {
            p.rot += 5;
            const a = p.rot * Math.PI / 180;
            ctx.setTransform(Math.cos(a), Math.sin(a), -Math.sin(a), Math.cos(a), p.x, p.y);
            ctx.fillStyle = p.color;
            ctx.fillRect(-p.tam / 4, -p.tam / 2, p.tam / 2, p.tam);
            ctx.setTransform(1, 0, 0, 1, 0, 0);
        }
    }
    ctx.globalAlpha = 1;

    particulas = particulas.filter(p => p.vida > 0 && p.y < lienzo.height + 50);

    if (particulas.length) {
        requestAnimationFrame(animarConfeti);
    } else {
        ctx.clearRect(0, 0, lienzo.width, lienzo.height);
        animando = false;
    }
}

// --- INICIO ---
crearNieve();
actualizarCuentaRegresiva();
renderizarCalendario();

function actualizarJuntos() {
    const dias = Math.floor((new Date() - DESDE) / 86400000);
    document.getElementById("juntos").textContent = `💞 ${dias} días juntos y contando`;
}
document.querySelector("#bienvenida h2").textContent = `Para ti, ${NOMBRE}`;
actualizarJuntos();