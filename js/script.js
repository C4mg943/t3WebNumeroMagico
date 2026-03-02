
let numeroSecreto;
let intentos;
let historial = [];
const MAX_INTENTOS = 10;


const guessInput = document.getElementById('guessInput');
const submitBtn = document.getElementById('submitBtn');
const restartBtn = document.getElementById('restartBtn');
const message = document.getElementById('message');
const attemptsDisplay = document.getElementById('attempts');
const historyList = document.getElementById('historyList');


function iniciarJuego() {
    numeroSecreto = Math.floor(Math.random() * 100) + 1;
    intentos = 0;
    historial = [];
    
    guessInput.value = '';
    guessInput.disabled = false;
    submitBtn.disabled = false;
    restartBtn.style.display = 'none';
    message.textContent = '';
    message.className = 'message';
    attemptsDisplay.textContent = '0';
    historyList.innerHTML = '';
    
    guessInput.focus();
}

function hacerIntento() {
    const guess = parseInt(guessInput.value);

    if (isNaN(guess) || guess < 1 || guess > 100) {
        message.textContent = ' Por favor ingresa un número entre 1 y 100';
        message.className = 'message info';
        return;
    }
    
    intentos++;
    historial.push(guess);
    attemptsDisplay.textContent = intentos;

    if (guess === numeroSecreto) {
        mensajeVictoria();
    } 

    else if (intentos >= MAX_INTENTOS) {
        mensajeDerrota();
    }
    else {
        const pista = guess < numeroSecreto ? 'mayor' : 'menor';
        message.textContent = `Incorrecto. El número es ${pista} que ${guess}`;
        message.className = 'message error';
        actualizarHistorial();
        guessInput.value = '';
        guessInput.focus();
    }
}


function mensajeVictoria() {
    message.textContent = `¡Felicidades! Adivinaste el número ${numeroSecreto} en ${intentos} intento${intentos !== 1 ? 's' : ''}!`;
    message.className = 'message success';
    finalizarJuego();
}


function mensajeDerrota() {
    message.textContent = `Perdiste. El número era ${numeroSecreto}`;
    message.className = 'message error';
    finalizarJuego();
}


function finalizarJuego() {
    guessInput.disabled = true;
    submitBtn.disabled = true;
    restartBtn.style.display = 'block';
    actualizarHistorial();
}

function actualizarHistorial() {
    historyList.innerHTML = '';
    historial.forEach(num => {
        const li = document.createElement('li');
        li.textContent = num;
        historyList.appendChild(li);
    });
}


submitBtn.addEventListener('click', hacerIntento);

guessInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        hacerIntento();
    }
});

restartBtn.addEventListener('click', iniciarJuego);


iniciarJuego();
