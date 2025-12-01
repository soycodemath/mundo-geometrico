// js/niveles/nivel4.js

const solidos = [
  {
    nombre: "cubo",
    imagen: "cubo.png",
    generarProblema: () => {
      const lado = Math.floor(Math.random() * 8) + 2; // 2 a 9 cm
      const area = 6 * lado * lado;
      return {
        enunciado: `Un cubo tiene ${lado} cm de lado. ¿Cuál es su área total?`,
        formula: "A = 6 × l²",
        respuesta: area
      };
    }
  },
  {
    nombre: "cilindro",
    imagen: "cilindro.png",
    generarProblema: () => {
      const radio = Math.floor(Math.random() * 5) + 2; // 2 a 6 cm
      const altura = Math.floor(Math.random() * 6) + 3; // 3 a 8 cm
      const area = 2 * Math.PI * radio * (radio + altura);
      return {
        enunciado: `Un cilindro tiene ${radio} cm de radio y ${altura} cm de altura. ¿Cuál es su área total?`,
        formula: "A = 2πr(r + h)",
        respuesta: parseFloat(area.toFixed(2))
      };
    }
  },
  {
    nombre: "cono",
    imagen: "cono.png",
    generarProblema: () => {
      const radio = Math.floor(Math.random() * 5) + 2;
      const generatriz = Math.floor(Math.random() * 6) + 4;
      const area = Math.PI * radio * (radio + generatriz);
      return {
        enunciado: `Un cono tiene ${radio} cm de radio y ${generatriz} cm de generatriz. ¿Cuál es su área total?`,
        formula: "A = πr(r + g)",
        respuesta: parseFloat(area.toFixed(2))
      };
    }
  },
  {
    nombre: "piramide",
    imagen: "piramide.png",
    generarProblema: () => {
      const ladoBase = Math.floor(Math.random() * 5) + 3;
      const apotema = Math.floor(Math.random() * 4) + 3;
      const areaBase = ladoBase * ladoBase;
      const areaLateral = 2 * ladoBase * apotema;
      const area = areaBase + areaLateral;
      return {
        enunciado: `Una pirámide cuadrangular tiene base de ${ladoBase} cm y apotema de ${apotema} cm. ¿Cuál es su área total?`,
        formula: "A = l² + 2×l×a",
        respuesta: area
      };
    }
  },
  {
    nombre: "prisma",
    imagen: "prisma.png",
    generarProblema: () => {
      const ladoBase = Math.floor(Math.random() * 4) + 2;
      const altura = Math.floor(Math.random() * 5) + 3;
      const areaBase = (3 * Math.sqrt(3) / 2) * ladoBase * ladoBase; // prisma hexagonal aprox
      const perimetro = 6 * ladoBase;
      const areaLateral = perimetro * altura;
      const area = areaBase * 2 + areaLateral;
      return {
        enunciado: `Un prisma hexagonal tiene lado de base ${ladoBase} cm y altura ${altura} cm. ¿Cuál es su área total?`,
        formula: "A = 2×Ab + Pb×h",
        respuesta: parseFloat(area.toFixed(2))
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
    document.getElementById('mensaje').innerHTML = '🧠 ¡Excelente! Has aplicado las fórmulas como un verdadero matemático.';
    Storage.completarNivel(3); // Nivel 4 → índice 3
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

  // Tolerancia para decimales (0.01 de margen)
  const esCorrecto = Math.abs(valor - problema.respuesta) < 0.02;

  if (esCorrecto) {
    document.getElementById('mensaje').textContent = '¡Correcto! 🎯';
    indiceProblema++;
    setTimeout(mostrarProblema, 1500);
  } else {
    intentosFallidos++;
    document.getElementById('errores').textContent = intentosFallidos;
    document.getElementById('mensaje').textContent = `❌ Incorrecto. La respuesta correcta es ${problema.respuesta} cm².`;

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