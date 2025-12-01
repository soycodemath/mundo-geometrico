// js/niveles/nivel2.js

const solidos = [
  { nombre: "cubo", imagen: "cubo.png", caras: 6, aristas: 12, vertices: 8 },
  { nombre: "esfera", imagen: "esfera.png", caras: 0, aristas: 0, vertices: 0 },
  { nombre: "cilindro", imagen: "cilindro.png", caras: 3, aristas: 2, vertices: 0 },
  { nombre: "cono", imagen: "cono.png", caras: 2, aristas: 1, vertices: 1 },
  { nombre: "pirámide", imagen: "piramide.png", caras: 5, aristas: 8, vertices: 5 },
  { nombre: "prisma", imagen: "prisma.png", caras: 5, aristas: 9, vertices: 6 }
];

let intentosFallidos = 0;
let solidoActual = null;
let fase = 0; // 0 = caras, 1 = aristas, 2 = vértices
const fases = ['caras', 'aristas', 'vertices'];

function iniciarNivel() {
  intentosFallidos = 0;
  document.getElementById('errores').textContent = intentosFallidos;
  document.getElementById('mensaje').textContent = '';
  document.getElementById('btn-reiniciar').classList.add('d-none');
  
  // Elegir un sólido al azar
  solidoActual = solidos[Math.floor(Math.random() * solidos.length)];
  
  const img = document.getElementById('imagen-solido');
  img.src = `../assets/images/solidos/${solidoActual.imagen}`;
  img.onerror = () => {
    img.src = `https://via.placeholder.com/180?text=${solidoActual.nombre}`;
  };

  fase = 0;
  mostrarPregunta();
}

function mostrarPregunta() {
  if (fase >= fases.length) {
    // ¡Completó las 3 preguntas correctamente!
    document.getElementById('mensaje').innerHTML = '✨ ¡Perfecto! Has dominado los elementos del sólido.';
    Storage.completarNivel(1); // índice 1 = nivel 2
    setTimeout(() => {
      window.location.href = '../dashboard.html';
    }, 2500);
    return;
  }

  const tipo = fases[fase];
  let texto = '';
  switch (tipo) {
    case 'caras': texto = '¿Cuántas caras tiene este sólido?'; break;
    case 'aristas': texto = '¿Cuántas aristas tiene este sólido?'; break;
    case 'vertices': texto = '¿Cuántos vértices tiene este sólido?'; break;
  }

  document.getElementById('texto-pregunta').textContent = texto;
  document.getElementById('respuesta-input').value = '';
  document.getElementById('btn-enviar').onclick = verificarRespuesta;
  document.getElementById('respuesta-input').focus();
}

function verificarRespuesta() {
  const input = document.getElementById('respuesta-input');
  const valor = parseInt(input.value.trim());
  const tipo = fases[fase];
  const correcto = solidoActual[tipo];

  if (isNaN(valor)) {
    document.getElementById('mensaje').textContent = 'Por favor, escribe un número.';
    return;
  }

  if (valor === correcto) {
    document.getElementById('mensaje').textContent = '¡Correcto! 🎯';
    fase++;
    setTimeout(mostrarPregunta, 1200);
  } else {
    intentosFallidos++;
    document.getElementById('errores').textContent = intentosFallidos;
    document.getElementById('mensaje').textContent = `❌ Incorrecto. La respuesta correcta es ${correcto}.`;

    if (intentosFallidos >= 3) {
      setTimeout(() => {
        document.getElementById('mensaje').textContent = 'Has cometido 3 errores. ¡El nivel se reiniciará!';
        document.getElementById('btn-reiniciar').classList.remove('d-none');
      }, 1800);
    } else {
      // Permitir continuar con la misma fase
      setTimeout(() => {
        document.getElementById('mensaje').textContent = '';
        input.value = '';
        input.focus();
      }, 1800);
    }
  }
}

document.addEventListener('DOMContentLoaded', iniciarNivel);