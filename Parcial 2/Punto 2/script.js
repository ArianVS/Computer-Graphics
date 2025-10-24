
const canvas = document.getElementById('canvas');
const ctx = canvas.getContext('2d');
const clearBtn = document.getElementById('clearBtn');

let points = []; // guardamos los puntos en orden; cada par forma una línea

function getCanvasPos(evt) {
  // PointerEvent expone clientX/clientY para mouse y touch; simplificamos el cálculo.
  const rect = canvas.getBoundingClientRect();
  return { x: evt.clientX - rect.left, y: evt.clientY - rect.top };
}

function drawLine(a, b) {
  ctx.beginPath();
  ctx.moveTo(a.x, a.y);
  ctx.lineTo(b.x, b.y);
  ctx.strokeStyle = '#0077cc';
  ctx.lineWidth = 2;
  ctx.stroke();
}

function handlePointer(evt) {
  // Previene comportamientos por defecto (ej. scroll en touch)
  evt.preventDefault();
  const pos = getCanvasPos(evt);
  points.push(pos);

  if (points.length % 2 === 0) {
    // si hay un par, dibujamos la línea entre ellos
    const a = points[points.length - 2];
    const b = points[points.length - 1];
    drawLine(a, b);
  }
}

canvas.addEventListener('pointerdown', handlePointer);

clearBtn.addEventListener('click', () => {
  points = [];
  ctx.clearRect(0, 0, canvas.width, canvas.height);
});

