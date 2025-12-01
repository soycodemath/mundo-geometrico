// js/niveles/nivel5.js

const solidos = [
  {
    nombre: "cubo",
    imagen: "cubo.png",
    generarProblema: () => {
      const lado = Math.floor(Math.random() * 8) + 2; // 2 a 9 cm
      const volumen = lado * lado * lado;
      return {
        enunciado: `Una caja cúbica tiene ${lado} cm de lado. ¿Cuánto líquido cabe en su interior?`,
        formula: "V = l³",
        respuesta: volumen
      };
    }
  },
  {
    nombre: "cilindro",
    imagen: "cilindro.png",
    generarProblema: () => {
      const radio = Math.floor(Math.random() * 5) + 2; // 2 a 6 cm
      const altura = Math.floor(Math.random() * 6) + 3; // 3 a 8 cm
      const volumen = Math.PI * radio * radio * altura;
      return {
        enunciado: `Un tanque cilíndrico tiene ${radio} cm de radio y ${altura} cm de altura. ¿Cuál es su capacidad?`,
        formula: "V = π × r² × h",
        respuesta: parseFloat(volumen.toFixed(2))
      };
    }
  },
  {
    nombre: "cono",
    imagen: "cono.png",
    generarProblema: () => {
      const radio = Math.floor(Math.random() * 5) + 2;
      const altura = Math.floor(Math.random() * 6) + 4;
      const volumen = (Math.PI * radio * radio * altura) / 3;
      return {
        enunciado: `Un embudo cónico tiene ${radio} cm de radio y ${altura} cm de altura. ¿Cuánto líquido puede contener?`,
        formula: "V = (π × r² × h) / 3",
        respuesta: parseFloat(volumen.toFixed(2))
      };
    }
  },
  {
    nombre: "esfera",
    imagen: "esfera.png",
    generarProblema: () => {
      const radio = Math.floor(Math.random() * 5) + 2;
      const volumen = (4 / 3) * Math.PI * Math.pow(radio, 3);
      return {
        enunciado: `Una bola de almacenamiento tiene ${radio} cm de radio. ¿Cuál es su volumen?`,
        formula: "V = (4/3) × π × r³",
        respuesta: parseFloat(volumen.toFixed(2))
      };
    }
  },
  {
    nombre: "prisma",
    imagen: "prisma.png",
    generarProblema: () => {
      const ladoBase = Math.floor(Math.random() * 4) + 2;
      const altura = Math.floor(Math.random() * 5) + 3;
      // Base hexagonal
      const areaBase = (3 * Math.sqrt(3) / 2) * ladoBase * ladoBase;
      const volumen = areaBase * altura;
      return {
        enunciado: `Un contenedor prismático (base hexagonal) tiene lado de base ${ladoBase} cm y altura ${altura} cm. ¿Cuál es su volumen?`,
        formula: "V = Ab × h",
        respuesta: parseFloat(volumen.toFixed(2))
      };
    }
  }
];

let intentosFallidos = 0;
let problemas = [];
let indiceProblema = 0;

function iniciarNivel() {
  intentosFallidos = 0;
  document.getElementById('errores').textContent = intentosFallidos;
  document.getElementById('mensaje').textContent = '';
  document.getElementById('btn-reiniciar').classList.add('d-none');

  // Seleccionar 3 sólidos aleatorios
  const seleccionados = [...solidos]
    .sort(() => 0.5 - Math.random())
    .slice(0, 3);

  problemas = seleccionados.map(s => {
    const problema = s.generarProblema();
    return { ...problema, solido: s };
  });

  indiceProblema = 0;
  mostrarProblema();
}

function mostrarProblema() {
  if (indiceProblema >= problemas.length) {
    document.getElementById('mensaje').innerHTML = '🧪 ¡Increíble! Has calculado todos los volúmenes. ¡La fábrica te agradece!';
    Storage.completarNivel(4); // Nivel 5 → índice 4
    setTimeout(() => {
      window.location.href = '../dashboard.html';
    }, 2500);
    return;
  }

  const problema = problemas[indiceProblema];
  const img = document.getElementById('imagen-solido');
  img.src = `../assets/images/solidos/${problema.solido.imagen}`;
  img.onerror = () => {
    img.src = `https://via.placeholder.com/160?text=${problema.solido.nombre}`;
  };

  document.getElementById('datos-problema').textContent = problema.enunciado;
  document.getElementById('formula-ayuda').textContent = problema.formula;
  document.getElementById('respuesta-input').value = '';
  document.getElementById('btn-enviar').onclick = verificarRespuesta;
  document.getElementById('respuesta-input').focus();
}

function verificarRespuesta() {
  const input = document.getElementById('respuesta-input');
  const valor = parseFloat(input.value.trim());
  const problema = problemas[indiceProblema];

  if (isNaN(valor)) {
    document.getElementById('mensaje').textContent = 'Por favor, escribe un número.';
    return;
  }

  // Tolerancia para decimales
  const esCorrecto = Math.abs(valor - problema.respuesta) < 0.02;

  if (esCorrecto) {
    document.getElementById('mensaje').textContent = '¡Correcto! 💧';
    indiceProblema++;
    setTimeout(mostrarProblema, 1500);
  } else {
    intentosFallidos++;
    document.getElementById('errores').textContent = intentosFallidos;
    document.getElementById('mensaje').textContent = `❌ Incorrecto. El volumen correcto es ${problema.respuesta} cm³.`;

    if (intentosFallidos >= 3) {
      setTimeout(() => {
        document.getElementById('mensaje').textContent = 'Has cometido 3 errores. ¡El nivel se reiniciará!';
        document.getElementById('btn-reiniciar').classList.remove('d-none');
      }, 2000);
    } else {
      setTimeout(() => {
        document.getElementById('mensaje').textContent = '';
        input.value = '';
        input.focus();
      }, 2000);
    }
  }
}

document.addEventListener('DOMContentLoaded', iniciarNivel);