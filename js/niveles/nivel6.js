// js/niveles/nivel6.js

const acertijos = [
  // 1. Identificación
  {
    tipo: "identificacion",
    generar: () => {
      const solidos = ["cubo", "esfera", "cilindro", "cono", "piramide", "prisma"];
      const solido = solidos[Math.floor(Math.random() * solidos.length)];
      const letra = solido.charAt(0).toUpperCase(); // Primera letra
      return {
        enunciado: `Acertijo 1: ¿Qué sólido es este?`,
        imagen: solido,
        respuesta: solido,
        codigo: letra
      };
    }
  },
  // 2. Elementos (vértices del cubo)
  {
    tipo: "elementos",
    generar: () => {
      const solido = "cubo";
      const vertices = 8;
      return {
        enunciado: `Acertijo 2: ¿Cuántos vértices tiene un cubo?`,
        imagen: solido,
        respuesta: vertices.toString(),
        codigo: "8"
      };
    }
  },
  // 3. Desarrollo plano (mostrar imagen del desarrollo)
  {
    tipo: "desarrollo",
    generar: () => {
      const solido = "piramide";
      return {
        enunciado: `Acertijo 3: Este desarrollo plano corresponde a una...`,
        imagenRuta: `../assets/images/desarrollos/${solido}.png`, // ✅ Ruta completa
        respuesta: "piramide",
        codigo: "P"
      };
    }
  },
  // 4. Área (cubo de lado 3 → área = 54)
  {
    tipo: "area",
    generar: () => {
      const lado = 3;
      const area = 6 * lado * lado; // 54
      return {
        enunciado: `Acertijo 4: Un cubo de 3 cm de lado. ¿Cuál es su área total?`,
        imagen: "cubo",
        respuesta: area.toString(),
        codigo: "5"
      };
    }
  },
  // 5. Volumen (esfera de radio 3 → V ≈ 113.10)
  {
    tipo: "volumen",
    generar: () => {
      const radio = 3;
      const volumen = (4 / 3) * Math.PI * Math.pow(radio, 3);
      return {
        enunciado: `Acertijo 5: Una esfera de 3 cm de radio. ¿Cuál es su volumen? (usa π=3.14)`,
        imagen: "esfera",
        respuesta: "113.04", // 4/3 * 3.14 * 27 = 113.04
        codigo: "4"
      };
    }
  }
];

let intentosFallidos = 0;
let indiceAcertijo = 0;
let codigo = ["?", "?", "?", "?", "?"];

function iniciarMision() {
  intentosFallidos = 0;
  indiceAcertijo = 0;
  codigo = ["?", "?", "?", "?", "?"];
  actualizarCodigo();
  document.getElementById('errores').textContent = intentosFallidos;
  document.getElementById('mensaje').textContent = '¡Salva el planeta Geometrix! Resuelve los 5 acertijos.';
  document.getElementById('btn-reiniciar').classList.add('d-none');
  mostrarAcertijo();
}

function mostrarAcertijo() {
  if (indiceAcertijo >= acertijos.length) {
    document.getElementById('mensaje').innerHTML = '🚀 ¡MISIÓN CUMPLIDA! Has salvado Geometrix.';
    Storage.completarNivel(5); // Nivel 6 → índice 5
    setTimeout(() => {
      window.location.href = 'diploma.html';
    }, 2500);
    return;
  }

  const acertijo = acertijos[indiceAcertijo].generar();
  const container = document.getElementById('acertijo-container');

  const img = document.createElement('img');
  // Si el acertijo proporciona una ruta completa, úsala; si no, usa la predeterminada de sólidos
  const src = acertijo.imagenRuta 
    ? acertijo.imagenRuta 
    : `../assets/images/solidos/${acertijo.imagen}.png`;
  img.src = src;
  img.onerror = () => {
    img.src = `https://via.placeholder.com/120?text=${acertijo.imagen}`;
  };

  const enunciado = document.createElement('div');
  enunciado.textContent = acertijo.enunciado;
  enunciado.style.marginBottom = '1rem';
  enunciado.style.fontWeight = 'bold';

  const input = document.createElement('input');
  input.type = 'text';
  input.id = 'respuesta-input';
  input.className = 'respuesta-input';
  input.placeholder = 'Escribe tu respuesta';

  const btn = document.createElement('button');
  btn.className = 'btn-enviar';
  btn.textContent = '✅ Verificar';
  btn.onclick = () => verificarRespuesta(acertijo.respuesta, acertijo.codigo);

  container.innerHTML = '';
  container.appendChild(enunciado);
  container.appendChild(img);
  container.appendChild(input);
  container.appendChild(btn);

  input.focus();
}

function verificarRespuesta(respuestaCorrecta, simboloCodigo) {
  const input = document.getElementById('respuesta-input');
  let respuesta = input.value.trim().toLowerCase();

  // Normalizar respuestas (quitar tildes en "pirámide")
  if (respuesta === "piramide" || respuesta === "pirámide") respuesta = "piramide";

  if (respuesta === respuestaCorrecta.toLowerCase() || respuesta === respuestaCorrecta) {
    // Correcto
    codigo[indiceAcertijo] = simboloCodigo;
    actualizarCodigo();
    indiceAcertijo++;
    document.getElementById('mensaje').textContent = '¡Correcto! 🔑';
    setTimeout(mostrarAcertijo, 1500);
  } else {
    // Incorrecto
    intentosFallidos++;
    document.getElementById('errores').textContent = intentosFallidos;
    document.getElementById('mensaje').textContent = '❌ ¡Casi! Intenta de nuevo.';

    if (intentosFallidos >= 3) {
      setTimeout(() => {
        document.getElementById('mensaje').textContent = 'La misión ha fallado. ¡Reiniciando!';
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

function actualizarCodigo() {
  const spans = document.querySelectorAll('#codigo span');
  spans.forEach((span, i) => {
    span.textContent = codigo[i];
  });
}

document.addEventListener('DOMContentLoaded', iniciarMision);