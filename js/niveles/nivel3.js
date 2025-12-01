// js/niveles/nivel3.js

const solidos = [
  { nombre: "cubo", imagen: "cubo.png" },
  { nombre: "cilindro", imagen: "cilindro.png" },
  { nombre: "cono", imagen: "cono.png" },
  { nombre: "piramide", imagen: "piramide.png" },
  { nombre: "prisma", imagen: "prisma.png" }
  // Esfera excluida: no tiene desarrollo plano
];

let intentosFallidos = 0;
let parejasCorrectas = 0;
let totalParejas = 0;
let desarrollos = [];
let solidosMostrados = [];

function iniciarNivel() {
  intentosFallidos = 0;
  parejasCorrectas = 0;
  document.getElementById('errores').textContent = intentosFallidos;
  document.getElementById('mensaje').textContent = '';
  document.getElementById('btn-reiniciar').classList.add('d-none');

  // Seleccionar 3 sólidos aleatorios
  const seleccionados = [...solidos]
    .sort(() => 0.5 - Math.random())
    .slice(0, 3);

  desarrollos = seleccionados;
  solidosMostrados = [...seleccionados].sort(() => 0.5 - Math.random());
  totalParejas = desarrollos.length;

  renderizarDesarrollos();
  renderizarSolidos();
}

function renderizarDesarrollos() {
  const contenedor = document.getElementById('desarrollos');
  contenedor.innerHTML = '';
  desarrollos.forEach(s => {
    const img = document.createElement('img');
    img.src = `../assets/images/desarrollos/${s.imagen}`;
    img.alt = `Desarrollo de ${s.nombre}`;
    img.draggable = true;
    img.dataset.solido = s.nombre;
    img.ondragstart = (e) => {
      e.dataTransfer.setData('text/plain', s.nombre);
      e.dataTransfer.effectAllowed = 'move';
    };
    img.onerror = () => {
      img.src = `https://via.placeholder.com/100?text=Desarrollo`;
    };
    contenedor.appendChild(img);
  });
}

function renderizarSolidos() {
  const contenedor = document.getElementById('solidos');
  contenedor.innerHTML = '';
  solidosMostrados.forEach(s => {
    const div = document.createElement('div');
    div.className = 'solido-destino';
    div.dataset.solido = s.nombre;

    const img = document.createElement('img');
    img.src = `../assets/images/solidos/${s.imagen}`;
    img.alt = s.nombre;
    img.onerror = () => {
      img.src = `https://via.placeholder.com/80?text=${s.nombre}`;
    };

    div.appendChild(img);

    // Eventos de drop
    div.ondragover = (e) => {
      e.preventDefault();
      div.classList.add('sobre');
    };
    div.ondragleave = () => {
      div.classList.remove('sobre');
    };
    div.ondrop = (e) => {
      e.preventDefault();
      div.classList.remove('sobre');
      const solidoArrastrado = e.dataTransfer.getData('text/plain');
      const solidoDestino = s.nombre;

      if (solidoArrastrado === solidoDestino) {
        // Correcto
        div.classList.add('correcto');
        parejasCorrectas++;
        // Deshabilitar el desarrollo arrastrado
        const imgDesarrollo = document.querySelector(`img[data-solido="${solidoArrastrado}"]`);
        if (imgDesarrollo) imgDesarrollo.style.opacity = '0.3';
        imgDesarrollo.draggable = false;

        if (parejasCorrectas === totalParejas) {
          document.getElementById('mensaje').innerHTML = '🎉 ¡Fantástico! Has emparejado todos los desarrollos.';
          Storage.completarNivel(2); // Nivel 3 → índice 2
          setTimeout(() => {
            window.location.href = '../dashboard.html';
          }, 2500);
        }
      } else {
        // Incorrecto
        intentosFallidos++;
        document.getElementById('errores').textContent = intentosFallidos;
        document.getElementById('mensaje').textContent = '❌ ¡Esa no es la pareja correcta!';

        if (intentosFallidos >= 3) {
          setTimeout(() => {
            document.getElementById('mensaje').textContent = 'Has cometido 3 errores. ¡El nivel se reiniciará!';
            document.getElementById('btn-reiniciar').classList.remove('d-none');
          }, 1800);
        } else {
          setTimeout(() => {
            document.getElementById('mensaje').textContent = '';
          }, 1800);
        }
      }
    };

    contenedor.appendChild(div);
  });
}

document.addEventListener('DOMContentLoaded', iniciarNivel);