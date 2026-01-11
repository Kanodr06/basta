let jugadores = [];
let indiceActual = 0;
let numParticipantes = 2;
let timer;
let tiempoRestante;

const letras = "ABCDEFGHIJKLMNPRSTUV";
const preguntas = ["Nombre de hombre","Nombre de mujer","Pelicula","Equipo", "Animal", "Color", "Marca", "País", "Fruta", "Cosa", "Profesión", "Famoso", "Parte del cuerpo", "Comida"];

function actualizarInputs() {
    const container = document.getElementById('inputs-container');
    container.innerHTML = '';
    for (let i = 1; i <= numParticipantes; i++) {
        container.innerHTML += `<input type="text" id="n${i}" class="input-nombre" placeholder="Jugador ${i}">`;
    }
}

function cambiarJugadores(val) {
    if (numParticipantes + val >= 2 && numParticipantes + val <= 5) {
        numParticipantes += val;
        document.getElementById('num-display').innerText = numParticipantes;
        actualizarInputs();
    }
}

function empezarJuego() {
    jugadores = []; // Limpiar por si acaso
    for (let i = 1; i <= numParticipantes; i++) {
        jugadores.push({
            nombre: document.getElementById(`n${i}`).value || `J${i}`,
            vidas: 2,
            penalizado: false
        });
    }
    document.getElementById('menu-screen').style.display = 'none';
    document.getElementById('game-screen').style.display = 'block';
    
    // Al empezar el primer turno, generamos automáticamente
    indiceActual = 0;
    actualizarInterfazTurno();
    generarRonda(); 
}

function actualizarInterfazTurno() {
    const p = jugadores[indiceActual];
    document.getElementById('player-turn-name').innerText = `Turno de: ${p.nombre}`;
    document.getElementById('player-lives').innerText = "❤️".repeat(p.vidas);
    
    // Ocultamos el botón de generar inicial porque ahora es automático
    document.getElementById('btn-generate').style.display = 'none';
    document.getElementById('btn-done').style.display = 'block';
}

function generarRonda() {
    const p = jugadores[indiceActual];
    const letra = letras[Math.floor(Math.random() * letras.length)];
    const pregunta = preguntas[Math.floor(Math.random() * preguntas.length)];
    
    document.getElementById('display-letter').innerText = letra;
    document.getElementById('display-question').innerText = pregunta;
    
    iniciarCronometro(p.penalizado ? 15 : 30);
}

function iniciarCronometro(seg) {
    tiempoRestante = seg;
    document.getElementById('timer-number').innerText = tiempoRestante;
    clearInterval(timer);
    
    timer = setInterval(() => {
        tiempoRestante--;
        document.getElementById('timer-number').innerText = tiempoRestante;
        
        // Efecto visual: si queda poco tiempo, poner el número en rojo
        if(tiempoRestante <= 5) {
            document.getElementById('timer-number').style.color = "red";
        } else {
            document.getElementById('timer-number').style.color = "black";
        }

        if (tiempoRestante <= 0) {
            clearInterval(timer);
            falloJugador();
        }
    }, 1000);
}

function jugadorCumplio() {
    clearInterval(timer);
    jugadores[indiceActual].penalizado = false; // Se quita penalización si lo logró
    
    // Pasamos al siguiente y generamos de inmediato
    indiceActual++;
    if (indiceActual >= jugadores.length) indiceActual = 0;
    
    actualizarInterfazTurno();
    generarRonda(); // <-- Generación inmediata
}

function falloJugador() {
    const p = jugadores[indiceActual];
    p.vidas--;
    
    if (p.vidas > 0) {
        alert(`¡TIEMPO! ${p.nombre} pierde una vida. Próximo turno: 15 seg.`);
        p.penalizado = true;
        
        // Siguiente jugador
        indiceActual++;
        if (indiceActual >= jugadores.length) indiceActual = 0;
        actualizarInterfazTurno();
        generarRonda();
    } else {
        alert(`${p.nombre} ha sido eliminado.`);
        jugadores.splice(indiceActual, 1);
        
        if (jugadores.length <= 1) {
            finalizarJuego();
        } else {
            // Si el índice quedó fuera de rango tras borrar, volver al inicio
            if (indiceActual >= jugadores.length) indiceActual = 0;
            actualizarInterfazTurno();
            generarRonda();
        }
    }
}

function finalizarJuego() {
    clearInterval(timer);
    document.getElementById('game-screen').style.display = 'none';
    document.getElementById('result-screen').style.display = 'block';
    document.getElementById('winner-message').innerHTML = `
        <h2 style="font-size: 2rem; color: #10b981;">🏆 ¡GANADOR! 🏆</h2>
        <h3 style="font-size: 1.5rem;">${jugadores[0].nombre}</h3>
    `;
}

// Inicializar campos de nombre al cargar
actualizarInputs();