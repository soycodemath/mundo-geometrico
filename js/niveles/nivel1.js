// js/niveles/nivel1.js

const solidos = [
  { nombre: "cubo", imagen: "cubo.png" },
  { nombre: "esfera", imagen: "esfera.png" },
  { nombre: "cilindro", imagen: "cilindro.png" },
  { nombre: "cono", imagen: "cono.png" },
  { nombre: "pirámide", imagen: "piramide.png" },
  { nombre: "prisma", imagen: "prisma.png" }
];

const todosNombres = solidos.map(s => s.nombre);

let intentosFallidos = 0;
let indicePregunta = 0;
let preguntas = [];

function iniciarNivel() {
  const seleccionados = [...solidos]
    .sort(() => 0.5 - Math.random())
    .slice(0, 5);

  preguntas = seleccionados;
  indicePregunta = 0;
  intentosFallidos = 0;
  document.getElementById('errores').textContent = intentosFallidos;
  document.getElementById('mensaje').textContent = '';
  document.getElementById('btn-reiniciar').classList.add('d-none');
  mostrarPregunta();
}

function mostrarPregunta() {
  if (indicePregunta >= preguntas.length) {
    document.getElementById('mensaje').innerHTML = '🎉 ¡Felicidades! Has identificado todos los sólidos correctamente.';
    Storage.completarNivel(0);
    setTimeout(() => {
      window.location.href = '../dashboard.html';
    }, 2500);
    return;
  }

  const solido = preguntas[indicePregunta];
  const img = document.getElementById('imagen-solido');
  img.src = `../assets/images/solidos/${solido.imagen}`;
  img.onerror = () => {
    img.src = `https://via.placeholder.com/180?text=${solido.nombre}`;
  };

  let opciones = [solido.nombre];
  const distractores = todosNombres.filter(n => n !== solido.nombre);
  while (opciones.length < 4) {
    const random = distractores[Math.floor(Math.random() * distractores.length)];
    if (!opciones.includes(random)) {
      opciones.push(random);
    }
  }
  opciones = opciones.sort(() => 0.5 - Math.random());

  const contenedor = document.getElementById('opciones');
  contenedor.innerHTML = '';
  opciones.forEach(opcion => {
    const btn = document.createElement('button');
    btn.className = 'opcion-btn';
    btn.textContent = opcion.charAt(0).toUpperCase() + opcion.slice(1);
    btn.onclick = () => manejarRespuesta(opcion, solido.nombre);
    contenedor.appendChild(btn);
  });
}

function manejarRespuesta(seleccionado, correcto) {
  const botones = document.querySelectorAll('.opcion-btn');
  botones.forEach(btn => {
    btn.disabled = true;
    if (btn.textContent.toLowerCase() === correcto) {
      btn.classList.add('correcta');
    } else if (btn.textContent.toLowerCase() === seleccionado) {
      btn.classList.add('incorrecta');
    }
  });

  if (seleccionado === correcto) {
    document.getElementById('mensaje').textContent = '¡Correcto! 🎯';
    setTimeout(() => {
      indicePregunta++;
      mostrarPregunta();
      document.getElementById('mensaje').textContent = '';
    }, 1200);
  } else {
    intentosFallidos++;
    document.getElementById('errores').textContent = intentosFallidos;
    document.getElementById('mensaje').textContent = '❌ Incorrecto. ¡Intenta de nuevo!';

    if (intentosFallidos >= 3) {
      setTimeout(() => {
        document.getElementById('mensaje').textContent = 'Has cometido 3 errores. ¡El nivel se reiniciará!';
        document.getElementById('btn-reiniciar').classList.remove('d-none');
      }, 1500);
    } else {
      setTimeout(() => {
        mostrarPregunta();
      }, 1500);
    }
  }
}

document.addEventListener('DOMContentLoaded', iniciarNivel);