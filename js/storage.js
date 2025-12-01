// js/storage.js (versión compatible con file://)

window.Storage = (function () {
  function iniciarJugador(nombre) {
    if (!nombre) return null;
    let jugadores = JSON.parse(localStorage.getItem('jugadores')) || [];
    let jugador = jugadores.find(j => j.nombre === nombre);
    if (!jugador) {
      jugador = {
        nombre: nombre,
        nivelesCompletados: 0,
        insignias: [false, false, false, false, false, false],
        fechaInicio: new Date().toISOString()
      };
      jugadores.push(jugador);
      localStorage.setItem('jugadores', JSON.stringify(jugadores));
    }
    localStorage.setItem('jugadorActivo', nombre);
    return jugador;
  }

  function getJugadorActivo() {
    const nombre = localStorage.getItem('jugadorActivo');
    if (!nombre) return null;
    const jugadores = JSON.parse(localStorage.getItem('jugadores')) || [];
    return jugadores.find(j => j.nombre === nombre) || null;
  }

  function completarNivel(nivelIndex) {
    const nombre = localStorage.getItem('jugadorActivo');
    if (!nombre) return false;
    let jugadores = JSON.parse(localStorage.getItem('jugadores')) || [];
    const jugador = jugadores.find(j => j.nombre === nombre);
    if (!jugador) return false;
    jugador.insignias[nivelIndex] = true;
    jugador.nivelesCompletados = jugador.insignias.filter(Boolean).length;
    localStorage.setItem('jugadores', JSON.stringify(jugadores));
    return true;
  }

  function getRanking() {
    let jugadores = JSON.parse(localStorage.getItem('jugadores')) || [];
    return jugadores
      .sort((a, b) => b.nivelesCompletados - a.nivelesCompletados)
      .slice(0, 5);
  }

  return {
    iniciarJugador,
    getJugadorActivo,
    completarNivel,
    getRanking
  };
})();