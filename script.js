// ⚠️ CAMBIA ESTO A false ANTES DE ENVIÁRSELO A TU NOVIA
const MODO_PRUEBA = false;
const NOMBRE = "Mi amor";
const WHATSAPP = "50258273158";
const ANIO = 2026;
const DESDE = new Date(2026, 5, 22); // 22 de junio de 2026 (el mes 5 es junio)

// 🛡️ Si es true, los días con texto de relleno NO se pueden abrir (así ella nunca ve el "Aquí va un mensaje...")
const BLOQUEAR_RELLENO = true;

// 🎁 LOS 24 DÍAS
// Puedes dejar 'imagen' o 'cupon' vacíos ("") si ese día no lleva foto o cupón.
// 📷 Días con foto: 1, 3, 7, 10, 14, 17, 20 y 24 (assets/diaN.jpg)
// 🎙️ Si un día lleva nota de voz, agrega:  audio: "assets/dia12.mp3"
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
        cupon: "Vale por tu café, bebida fría o postre favorito, yo invito ☕🍰"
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
        titulo: "Dia de relajación",
        mensaje: "Hoy toca consentirte después de un día pesado.",
        imagen: "",
        cupon: "Vale por un masaje de 20 minutos sin quejas 💆‍♀️❤️"
    },
    {
        dia: 5,
        titulo: "Ya van cinco 🎄",
        mensaje: "Ya van cinco casillas y todavía me quedan un montón de cosas por decirte. Hoy solo quería que supieras que pensé en ti desde que me desperté.",
        imagen: "",
        cupon: ""
    },
    {
        dia: 6,
        titulo: "Dia de película",
        mensaje: "Porque a veces el mejor plan es el más sencillo: manta, sillón y tú a mi lado.",
        imagen: "",
        cupon: "Vale por un dia de peliculas: tu elige la pelicula yo pongo la comida 🍿🎬"
    },
    {
        dia: 7,
        titulo: "Una foto que atesoro",
        mensaje: "Mírate. Así de bonita te ves en mi mente cuando pienso en ti. Esta foto es de mis favoritas.",
        imagen: "assets/dia7.jpg",
        cupon: ""
    },
    {
        dia: 8,
        titulo: "Gracias",
        mensaje: "Gracias por aguantarme en mis días malos, por reírte de mis chistes malos y por quedarte. No te lo agradezco lo suficiente, así que hoy lo dejo por escrito.",
        imagen: "",
        cupon: ""
    },
    {
        dia: 9,
        titulo: "Desayuno de campeones",
        mensaje: "Hoy te toca empezar el día con algo rico, que te lo mereces.",
        imagen: "",
        cupon: "Vale por un desayuno o comida que tú elijas (o que yo te prepare / pida) 🥞❤️"
    },
    {
        dia: 10,
        titulo: "Un momento de los nuestros",
        mensaje: "Esta foto me recuerda lo bien que se siente estar contigo. Siempre la llevare en mi corazón.",
        imagen: "assets/dia10.jpg",
        cupon: ""
    },
    {
        dia: 11,
        titulo: "La misión de hoy",
        mensaje: "Tu misión: tómate un momento para ti, toma agua y respira profundo. Te lo recuerdo porque me importas muchísimo.",
        imagen: "",
        cupon: ""
    },
    {
        dia: 12,
        titulo: "Tú y yo, sin pantallas",
        mensaje: "Me encanta lo que somos cuando nadie más está en medio. Hoy te regalo algo que vale mucho: mi atención completa.",
        imagen: "",
        cupon: "Vale por una tarde de juegos, caminata o paseo 📵❤️"
    },
    {
        dia: 13,
        titulo: "Planes en voz alta",
        mensaje: "Me encanta imaginar lo que viene: viajes, comidas improvisadas, domingos de pereza. Lo mejor de todos esos planes eres tú.",
        imagen: "",
        cupon: ""
    },
    {
        dia: 14,
        titulo: "Otro recuerdo",
        mensaje: "Si pudiera volver a un día para vivirlo otra vez, este estaría en la lista. Gracias por hacerlo tan especial.",
        imagen: "assets/dia14.jpg",
        cupon: ""
    },
    {
        dia: 15,
        titulo: "Tú eliges el plan",
        mensaje: "Hoy no decido nada: el lugar, la hora y el plan los pones tú. Yo solo llego con ganas de pasarla bien contigo.",
        imagen: "",
        cupon: "Vale por una cita que tu eligas "
    },
    {
        dia: 16,
        titulo: "Algo calientito",
        mensaje: "En diciembre todo sabe mejor con algo calientito. Me imagino compartiendo un ponche contigo mientras me cuentas cómo te fue en el día.",
        imagen: "",
        cupon: ""
    },
    {
        dia: 17,
        titulo: "Esa sonrisa",
        mensaje: "Que no se te olvide nunca lo linda que es tu sonrisa. Esta foto es la prueba.",
        imagen: "assets/dia17.jpg",
        cupon: ""
    },
    {
        dia: 18,
        titulo: "Chef a tu servicio",
        mensaje: "Prometo no quemar nada (o al menos intentarlo con todas mis fuerzas). Hoy cocino para ti.",
        imagen: "",
        cupon: "Vale por que yo cocine algo delicioso (con mis increibles habilidades culinarias) 🍝"
    },
    {
        dia: 19,
        titulo: "Lo que aprendí contigo",
        mensaje: "Contigo aprendí que querer también es cuidar, escuchar y estar. Gracias por enseñarme sin darte cuenta.",
        imagen: "",
        cupon: ""
    },
    {
        dia: 20,
        titulo: "Mi persona favorita",
        mensaje: "Si me preguntan dónde me siento en casa, la respuesta eres tú, mi sol, mi luna, mi cielo y mi hogar.",
        imagen: "assets/dia20.jpg",
        cupon: ""
    },
    {
        dia: 21,
        titulo: "Noche de juegos",
        mensaje: "Un poquito de competencia sana nunca viene mal. Eso sí, la ganadora de hoy ya la conozco.",
        imagen: "",
        cupon: "Vale por un picnic 🌆💛"
    },
    {
        dia: 22,
        titulo: "Ya casi",
        mensaje: "Quedan solo dos casillas y me da un poquito de nostalgia que se acabe, pero me emociona lo que viene. ¡Aguanta tantito!",
        imagen: "",
        cupon: ""
    },
    {
        dia: 23,
        titulo: "Mañana es Nochebuena",
        mensaje: "Mañana abres la última casilla y la guardé para el final. Hoy solo quiero que sepas que cada día de este mes lo escribí pensando en tu cara al leerlo.",
        imagen: "",
        cupon: ""
    },
    // 💌 DÍA 24: la gran carta final (usa \n para los saltos de línea)
    {
        dia: 24,
        titulo: "Feliz Navidad, mi amor 🎄",
        mensaje: "Mi amor:\n\nHoy es el ultimo dia del calendario que te prepare\n\nCada dia que pasa contigo es algo que agradezco tenerte a mi lado \n\nEres mi regalo de navidad, lo mejor que me trajo esta vida\n\nTe amo mas que a nada mi niña linda\n\n Feliz navidad mi niña bella\n\neres mi luz, mi sol, mi vida y todo para mi me encantas\n\nte amo tanto gracias por cada dia esforzarte por mi, eres mi vida enter\n\n espero estes leyendo esto tu sola porque me da verguenza\n\nTE AMOOOOO❤️❤️",        imagen: "assets/dia24.jpg",
        cupon: "Vale por un detalle dulce o un capricho navideño a tu elección 🍬🎄",
        especial: true
    }
];

// Seguro: si algún día llegara a faltar, se rellena y se marca como "pendiente"
for (let i = 1; i <= 24; i++) {
    if (!sorpresas.some(s => s.dia === i)) {
        sorpresas.push({
            dia: i,
            titulo: `Sorpresa del Día ${i}`,
            mensaje: "Aquí va un mensaje súper lindo para ti ❤️",
            imagen: "",
            cupon: "",
            pendiente: true
        });
    }
}
sorpresas.sort((a, b) => a.dia - b.dia);

const RAZONES = [
    "Tu risa me arregla cualquier día",
    "Cómo me cuidas sin que te lo pida",
    "Como no te rindes nunca y siempre das lo mejor de ti",
    "Lo fuerte que eres",
    "Cómo te emocionas con lo que te gusta",
    "Tus caricias y abrazos",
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

// Aviso para ti (solo se ve en la consola del navegador, F12)
const diasConRelleno = sorpresas.filter(s => s.pendiente).map(s => s.dia);
if (diasConRelleno.length) {
    console.warn("⚠️ Días todavía con texto de relleno:", diasConRelleno.join(", "));
}

// --- LÓGICA DEL CALENDARIO (No necesitas tocar nada de aquí hacia abajo) ---

const calendarioEl = document.getElementById("calendario");
const modal = document.getElementById("modal");
const modalContenido = modal.querySelector(".modal-contenido");
const modalCupones = document.getElementById("modal-cupones");
const modalFinal = document.getElementById("modal-final");
const bienvenida = document.getElementById("bienvenida");

const REDUCIR = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);

// Estilos extra (foco visible, botón canjeado, menos animaciones si el sistema lo pide)
const estiloExtra = document.createElement("style");
estiloExtra.textContent = `
.dia-card:focus-visible, .cerrar:focus-visible, .btn-canjear:focus-visible { outline: 3px solid #ffd700; outline-offset: 2px; }
.btn-canjear.canjeado { background: #2e7d4f; }
@media (prefers-reduced-motion: reduce) {
    *, *::before, *::after { animation: none !important; transition: none !important; }
    .copo { display: none; }
}`;
document.head.appendChild(estiloExtra);

// --- FECHAS (comparan días completos, no solo el mes) ---
const MS_DIA = 86400000;
const inicioDelDia = (d) => new Date(d.getFullYear(), d.getMonth(), d.getDate());
const hoyInicio = () => inicioDelDia(new Date());
const fechaDia = (dia) => new Date(ANIO, 11, dia);
const diasHasta = (fecha) => Math.round((fecha - hoyInicio()) / MS_DIA);
const llegoElDia = (dia) => hoyInicio() >= fechaDia(dia);
const esHoy = (dia) => hoyInicio().getTime() === fechaDia(dia).getTime();

function estaDisponible(item) {
    if (MODO_PRUEBA) return true;
    if (BLOQUEAR_RELLENO && item.pendiente) return false;
    return llegoElDia(item.dia);
}

// --- ALMACENAMIENTO SEGURO (no se rompe en modo privado) ---
const CLAVE = "adviento_abiertos";
const CLAVE_CANJE = "adviento_canjeados";

function cargarLista(clave) {
    try {
        const datos = JSON.parse(localStorage.getItem(clave));
        return Array.isArray(datos) ? datos : [];
    } catch (e) {
        return [];
    }
}

function guardarLista(clave, lista) {
    try { localStorage.setItem(clave, JSON.stringify(lista)); } catch (e) { }
}

let diasAbiertos = cargarLista(CLAVE);
let canjeados = cargarLista(CLAVE_CANJE);
let itemActual = null;
let timerEscritura = null;
let pendienteFinal = false;
let ultimoFoco = null;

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

function abiertosValidos() {
    return new Set(diasAbiertos.filter(d => d >= 1 && d <= sorpresas.length)).size;
}

function renderizarCalendario() {
    calendarioEl.innerHTML = "";

    const lista = ORDEN_MEZCLADO ? mezclar(sorpresas, 2026) : sorpresas;

    lista.forEach((item, idx) => {
        const card = document.createElement("div");
        card.classList.add("dia-card", "c" + ((idx + Math.floor(idx / 4)) % 4));
        card.setAttribute("role", "button");
        card.tabIndex = 0;

        const disponible = estaDisponible(item);
        const yaAbierto = diasAbiertos.includes(item.dia);

        if (!disponible) card.classList.add("bloqueado");
        if (disponible && yaAbierto) card.classList.add("abierta");
        if (item.especial) card.classList.add("especial");
        if (disponible && esHoy(item.dia) && !yaAbierto) card.classList.add("hoy");

        card.setAttribute("aria-label",
            `Día ${item.dia}, ${!disponible ? "bloqueado" : (yaAbierto ? "abierto" : "disponible")}`);

        const icono = item.especial ? "🎄" : (item.cupon ? "🎟️" : "❤️");

        card.innerHTML = `
            <div class="interior">${icono}</div>
            <div class="puerta">
                <span class="dia-numero">${item.dia}</span>
                <span class="dia-estado">${!disponible ? "🔒" : "🎁"}</span>
            </div>
        `;

        card.addEventListener("click", () => {
            if (!disponible) {
                mostrarBloqueado(item);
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
            }, REDUCIR ? 0 : 450);
        });

        // Accesible con teclado
        card.addEventListener("keydown", (e) => {
            if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                card.click();
            }
        });

        calendarioEl.appendChild(card);
    });

    actualizarProgreso();
    actualizarBotonCupones();
}

// --- PROGRESO ---
function actualizarProgreso() {
    const total = sorpresas.length;
    const abiertos = abiertosValidos();
    document.getElementById("progreso-barra").style.width = (abiertos / total * 100) + "%";
    document.getElementById("progreso-texto").textContent =
        `${abiertos} de ${total} detalles descubiertos`;
}

// --- MODAL DEL DÍA ---
function prepararModal(titulo, mensaje, imagen, cupon, especial, item = null) {
    clearInterval(timerEscritura);
    timerEscritura = null;
    itemActual = item;

    if (modal.classList.contains("oculto")) ultimoFoco = document.activeElement;

    document.getElementById("modal-titulo").textContent = titulo;
    document.getElementById("modal-mensaje").textContent = mensaje;

    const imgEl = document.getElementById("modal-imagen");
    if (imagen) {
        imgEl.onerror = () => imgEl.classList.add("oculto"); // si la foto no existe, no se ve rota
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
    document.getElementById("cerrar-modal").focus();
}

function actualizarBotonCanjear() {
    const btn = document.getElementById("btn-canjear");
    const ya = itemActual && canjeados.includes(itemActual.dia);
    btn.textContent = ya ? "✅ Canjeado · reenviar por WhatsApp" : "💌 Canjear cupón";
    btn.classList.toggle("canjeado", !!ya);
    btn.disabled = !itemActual;
}

// Escribe la carta letra por letra (toca el mensaje para verlo completo)
function escribirMensaje(texto) {
    const el = document.getElementById("modal-mensaje");
    if (REDUCIR) { el.textContent = texto; return; }
    el.textContent = "";
    let i = 0;
    timerEscritura = setInterval(() => {
        el.textContent = texto.slice(0, ++i);
        if (i >= texto.length) terminarEscritura();
    }, 20);
}

function terminarEscritura() {
    if (!timerEscritura) return;
    clearInterval(timerEscritura);
    timerEscritura = null;
    if (itemActual) document.getElementById("modal-mensaje").textContent = itemActual.mensaje;
}

modalContenido.addEventListener("click", (e) => {
    if (timerEscritura && !e.target.closest(".cerrar")) terminarEscritura();
});

function mostrarFinal() {
    document.getElementById("final-texto").textContent =
        `${NOMBRE}, abriste las 24 casillas.\n\nCada una fue una excusa para decirte lo mucho que te quiero, pero lo mejor no cabía en ninguna: eres mi regalo favorito, hoy y todos los días. ❤️`;
    modalFinal.classList.remove("oculto");
    lanzarConfeti(150);
}

function mostrarBloqueado(item) {
    let mensaje;
    if (BLOQUEAR_RELLENO && item.pendiente && llegoElDia(item.dia)) {
        mensaje = "Esta sorpresa todavía se está preparando. Vuelve en un ratito 🤫❤️";
    } else {
        const n = diasHasta(fechaDia(item.dia));
        const cuando = n === 1 ? "es mañana" : `faltan ${n} días`;
        mensaje = `Todavía falta para el ${item.dia} de diciembre (${cuando}). Ten paciencia, que lo bueno se hace esperar 🤭❤️`;
    }
    prepararModal("🔒 ¡Tranquila, curiosa!", mensaje, "", "", false);
}

function abrirSorpresa(item) {
    const primeraVez = !diasAbiertos.includes(item.dia);

    prepararModal(item.titulo, item.mensaje, item.imagen, item.cupon, item.especial, item);

    // El confeti, la escritura y el avance solo ocurren la primera vez
    if (!primeraVez) return;

    if (item.especial) escribirMensaje(item.mensaje);
    lanzarConfeti(item.especial ? 120 : 50);

    diasAbiertos.push(item.dia);
    guardarLista(CLAVE, diasAbiertos);
    actualizarProgreso();
    actualizarBotonCupones();

    // El mensaje final aparece cuando ella cierre esta casilla
    if (abiertosValidos() >= sorpresas.length) pendienteFinal = true;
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
    ultimoFoco = document.activeElement;
    modalCupones.classList.remove("oculto");
    document.getElementById("cerrar-cupones").focus();
}

// --- CERRAR MODALES (cada listener se registra una sola vez) ---
function cerrarDia() {
    if (modal.classList.contains("oculto")) return;
    clearInterval(timerEscritura);
    timerEscritura = null;
    document.getElementById("modal-audio").pause();
    modal.classList.add("oculto");
    if (ultimoFoco && ultimoFoco.focus) ultimoFoco.focus();
    if (pendienteFinal) {
        pendienteFinal = false;
        setTimeout(mostrarFinal, 400);
    }
}

function cerrarCupones() {
    modalCupones.classList.add("oculto");
    if (ultimoFoco && ultimoFoco.focus) ultimoFoco.focus();
}

function cerrarFinal() {
    modalFinal.classList.add("oculto");
}

function cerrarModales() {
    cerrarFinal();
    cerrarCupones();
    cerrarDia();
}

function enlazarCierre(botonId, modalEl, cerrar) {
    const boton = document.getElementById(botonId);
    boton.setAttribute("role", "button");
    boton.setAttribute("aria-label", "Cerrar");
    boton.tabIndex = 0;
    boton.addEventListener("click", cerrar);
    boton.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") { e.preventDefault(); cerrar(); }
    });
    modalEl.addEventListener("click", (e) => { if (e.target === modalEl) cerrar(); });
    modalEl.setAttribute("role", "dialog");
    modalEl.setAttribute("aria-modal", "true");
}

enlazarCierre("cerrar-modal", modal, cerrarDia);
enlazarCierre("cerrar-cupones", modalCupones, cerrarCupones);
enlazarCierre("cerrar-final", modalFinal, cerrarFinal);

// Cerrar con la tecla Esc
document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") cerrarModales();
});

document.getElementById("btn-cupones").addEventListener("click", abrirGaleriaCupones);

document.getElementById("btn-canjear").addEventListener("click", () => {
    if (!itemActual) return;
    const texto = `Hola mi amor 💌 Quiero canjear mi cupón del día ${itemActual.dia}: "${itemActual.cupon}"`;
    window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(texto)}`, "_blank", "noopener");
    if (!canjeados.includes(itemActual.dia)) {
        canjeados.push(itemActual.dia);
        guardarLista(CLAVE_CANJE, canjeados);
    }
    actualizarBotonCanjear();
    lanzarConfeti(40);
});

// --- MÚSICA ---
const btnMusica = document.getElementById("btn-musica");
const musicaFondo = document.getElementById("musica-fondo");
const modalAudio = document.getElementById("modal-audio");
let sonando = false;
let reanudarFondo = false;

function actualizarBotonMusica() {
    btnMusica.textContent = sonando ? "⏸️ Pausar música" : "🎵 Poner musiquita";
}

function iniciarMusica() {
    musicaFondo.play()
        .then(() => { sonando = true; actualizarBotonMusica(); })
        .catch(() => { sonando = false; actualizarBotonMusica(); });
}

btnMusica.addEventListener("click", () => {
    if (sonando) {
        musicaFondo.pause();
        sonando = false;
        actualizarBotonMusica();
    } else {
        iniciarMusica();
    }
});

// Si el día trae una nota de voz, la música de fondo se pausa y luego vuelve
modalAudio.addEventListener("play", () => {
    if (sonando) { musicaFondo.pause(); reanudarFondo = true; }
});
function volverFondo() {
    if (reanudarFondo && sonando) musicaFondo.play().catch(() => { });
    reanudarFondo = false;
}
modalAudio.addEventListener("pause", volverFondo);
modalAudio.addEventListener("ended", volverFondo);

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
    if (REDUCIR) return;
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

// --- CUENTA REGRESIVA (compara solo fechas, sin horas) ---
function actualizarCuentaRegresiva() {
    const el = document.getElementById("cuenta-regresiva");
    const dias = diasHasta(new Date(ANIO, 11, 25));

    if (dias > 1) el.textContent = `🎅 Faltan ${dias} días para Navidad`;
    else if (dias === 1) el.textContent = "🎅 ¡Mañana es Navidad!";
    else if (dias === 0) el.textContent = "🎄 ¡Hoy es Navidad! ❤️";
    else el.textContent = "🎄 ¡Feliz Navidad! ❤️";
}

function actualizarJuntos() {
    const dias = Math.max(0, Math.round((hoyInicio() - DESDE) / MS_DIA));
    document.getElementById("juntos").textContent = `💞 ${dias} días juntos y contando`;
}

// --- CONFETI ---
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
    if (REDUCIR) return;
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

// --- SI CAMBIA EL DÍA CON LA PÁGINA ABIERTA, SE ACTUALIZA SOLA ---
let diaRender = hoyInicio().getTime();
function revisarCambioDeDia() {
    const h = hoyInicio().getTime();
    if (h === diaRender) return;
    diaRender = h;
    renderizarCalendario();
    actualizarCuentaRegresiva();
    actualizarJuntos();
}
setInterval(revisarCambioDeDia, 60000);
document.addEventListener("visibilitychange", () => {
    if (!document.hidden) revisarCambioDeDia();
});

// --- INICIO ---
document.querySelector("#bienvenida h2").textContent = `Para ti, ${NOMBRE}`;
crearNieve();
actualizarCuentaRegresiva();
renderizarCalendario();
actualizarJuntos();