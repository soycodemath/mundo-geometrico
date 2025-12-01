// js/ui.js

// Página de inicio
function cargarRanking() {
  const list = document.getElementById('ranking-list');
  if (!list) return;

  const ranking = Storage.getRanking();
  if (ranking.length === 0) {
    list.innerHTML = '<li><span>No hay jugadores aún</span></li>';
    return;
  }

  list.innerHTML = '';
  ranking.forEach(j => {
    const li = document.createElement('li');
    li.innerHTML = `<span>${j.nombre}</span><span class="rank-badge">${j.nivelesCompletados}/6</span>`;
    list.appendChild(li);
  });
}

// Iniciar juego desde formulario
function manejarInicio(event) {
  event.preventDefault();
  const input = document.getElementById('nombre');
  const nombre = input.value.trim();
  if (nombre) {
    Storage.iniciarJugador(nombre);
    window.location.href = 'dashboard.html';
  }
}

// Dashboard
function cargarDashboard() {
  const nombreUsuario = document.getElementById('nombre-usuario');
  if (!nombreUsuario) return;

  const jugador = Storage.getJugadorActivo();
  if (!jugador) {
    window.location.href = 'index.html';
    return;
  }

  nombreUsuario.textContent = `¡Hola, ${jugador.nombre}!`;
  const progreso = Math.round((jugador.nivelesCompletados / 6) * 100);
  const barra = document.getElementById('barra-progreso');
  if (barra) {
    barra.style.width = progreso + '%';
    barra.textContent = progreso + '%';
  }

  const contenedor = document.getElementById('contenedor-niveles');
  if (!contenedor) return;

  const nombresNiveles = [
    "Exploradores del Espacio",
    "Guardianes de los Elementos",
    "Desafío del Plano",
    "Fórmulas en Acción",
    "Fábrica de Volúmenes",
    "Misión Geométrica"
  ];

  contenedor.innerHTML = '';
  for (let i = 0; i < 6; i++) {
    const completado = jugador.insignias[i];
    const desbloqueado = i === 0 || jugador.insignias[i - 1];
    const imgSrc = completado
      ? `assets/images/insignias/nivel${i + 1}color.png`
      : `assets/images/insignias/nivel${i + 1}gris.png`;

    const card = document.createElement('div');
    card.className = 'level-card';
    card.innerHTML = `
      <img src="${imgSrc}" alt="Insignia ${i + 1}" class="insignia-img" 
           onerror="this.src='https://via.placeholder.com/80?text=${completado ? '✅' : '🔒'}'">
      <h5 class="fs-6">${nombresNiveles[i]}</h5>
      <button class="btn ${desbloqueado ? 'btn-primary' : 'btn-secondary'} btn-level"
        ${desbloqueado ? `onclick="window.location.href='niveles/nivel${i + 1}.html'"` : 'disabled'}>
        ${desbloqueado ? 'JUGAR' : 'Bloqueado'}
      </button>`;
    contenedor.appendChild(card);
  }
}

// Inicializar según página
document.addEventListener('DOMContentLoaded', function () {
  if (document.getElementById('inicio-form')) {
    document.getElementById('inicio-form').addEventListener('submit', manejarInicio);
    cargarRanking();
  }

  if (document.getElementById('contenedor-niveles')) {
    cargarDashboard();
  }
});