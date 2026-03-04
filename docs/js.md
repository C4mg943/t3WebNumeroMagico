# Documentacion del Codigo JavaScript

## Descripcion General

El archivo `script.js` contiene toda la logica del Juego del Numero Magico. El objetivo es adivinar un numero aleatorio entre 1 y 100 en un maximo de 10 intentos.

---

## Variables Globales

| Variable | Tipo | Descripcion |
|----------|------|-------------|
| `numeroSecreto` | Number | Almacena el numero aleatorio generado (1-100) |
| `intentos` | Number | Contador de intentos realizados |
| `historial` | Array | Lista de numeros ingresados por el jugador |
| `MAX_INTENTOS` | Const | Valor fijo de 10 intentos maximos |

---

## Elementos del DOM

Son referencias a elementos HTML obtenidos por su ID:

- `guessInput` - Campo de entrada del numero
- `submitBtn` - Boton para enviar el intento
- `restartBtn` - Boton para reiniciar el juego
- `message` - Area para mostrar mensajes al jugador
- `attemptsDisplay` - Muestra el contador de intentos
- `historyList` - Lista de intentos anteriores

---

## Funciones

### `iniciarJuego()`

Reinicia todas las variables y elementos del juego:
- Genera un nuevo numero aleatorio entre 1 y 100
- Resetea el contador de intentos a 0
- Limpia el historial de intentos
- Habilita el campo de entrada y el boton de envio
- Oculta el boton de reinicio
- Limpia mensajes y enfoca el campo de entrada

### `hacerIntento()`

Procesa cada intento del jugador:
1. Obtiene el valor del input y lo convierte a numero entero
2. Valida que el numero este entre 1 y 100
3. Incrementa el contador de intentos
4. Agrega el numero al historial
5. Compara el numero ingresado con el secreto:
   - Si es igual: llama a `mensajeVictoria()`
   - Si se acabaron los intentos: llama a `mensajeDerrota()`
   - Si es incorrecto: muestra pista (mayor/menor) y actualiza el historial

### `mensajeVictoria()`

Se ejecuta cuando el jugador adivina el numero:
- Muestra mensaje de felicitaciones con el numero de intentos
- Aplica clase CSS `success` para estilo verde
- Llama a `finalizarJuego()`

### `mensajeDerrota()`

Se ejecuta cuando se agotan los 10 intentos:
- Muestra mensaje de Game Over revelando el numero secreto
- Aplica clase CSS `error` para estilo rojo
- Llama a `finalizarJuego()`

### `finalizarJuego()`

Acciones cuando termina el juego (gane o pierda):
- Deshabilita el campo de entrada
- Deshabilita el boton de enviar
- Muestra el boton de reinicio
- Actualiza el historial final

### `actualizarHistorial()`

Actualiza visualmente la lista de intentos anteriores:
- Limpia el contenido actual de la lista
- Itera sobre el array `historial` y crea elementos `<li>` para cada numero

---

## Event Listeners

### Click en boton enviar
```javascript
submitBtn.addEventListener('click', hacerIntento);
```
Ejecuta `hacerIntento()` cuando se hace click en el boton.

### Tecla Enter
```javascript
guessInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        hacerIntento();
    }
});
```
Permite enviar el intento presionando Enter.

### Click en boton reiniciar
```javascript
restartBtn.addEventListener('click', iniciarJuego);
```
Reinicia el juego completamente.

---

## Flujo del Juego

1. Al cargar la pagina, `iniciarJuego()` genera el numero secreto
2. El jugador ingresa un numero y envia (click o Enter)
3. `hacerIntento()` valida y compara el numero
4. Se muestra feedback (correcto, mayor, menor)
5. Se repiten los pasos 2-4 hasta acertar o agotar intentos
6. Al terminar, se muestra boton para jugar de nuevo

---

## Fin del Archivo
