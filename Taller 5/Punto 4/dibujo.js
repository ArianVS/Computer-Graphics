let d=document.getElementById('dibujo')
let lienzo=d.getContext('2d')

// 1. RECTÁNGULOS RELLENOS
lienzo.fillStyle ="red"
lienzo.fillRect(50, 50, 100, 80)

lienzo.fillStyle = "green"
lienzo.fillRect(200, 50, 80, 100)

// 2. CÍRCULOS Y ARCOS
lienzo.beginPath()
lienzo.arc(100, 250, 40, 0, 2 * Math.PI)
lienzo.fillStyle = "blue"
lienzo.fill()

// Semicírculo
lienzo.beginPath()
lienzo.arc(250, 250, 35, 0, Math.PI)
lienzo.strokeStyle = "green"
lienzo.lineWidth = 3
lienzo.stroke()

// Arco parcial
lienzo.beginPath()
lienzo.arc(350, 250, 30, Math.PI/4, 3*Math.PI/2)
lienzo.strokeStyle = "yellow"
lienzo.lineWidth = 4
lienzo.stroke()

// 3. TEXTO
lienzo.font = "24px Arial"
lienzo.fillStyle = "black"
lienzo.fillText("Arial", 50, 200)

lienzo.font = "16px Times New Roman"
lienzo.strokeStyle = "purple"
lienzo.lineWidth = 2
lienzo.strokeText("Texto", 300, 200)

// 4. GRADIENTES LINEALES
let gradienteLineal = lienzo.createLinearGradient(0, 350, 200, 350)
gradienteLineal.addColorStop(0, "red")
gradienteLineal.addColorStop(0.5, "yellow")
gradienteLineal.addColorStop(1, "purple")

lienzo.fillStyle = gradienteLineal
lienzo.fillRect(0, 350, 200, 60)

// 5. GRADIENTE RADIAL
let gradienteRadial = lienzo.createRadialGradient(400, 380, 10, 400, 380, 50)
gradienteRadial.addColorStop(0, "green")
gradienteRadial.addColorStop(0.7, "blue")
gradienteRadial.addColorStop(1, "darkblue")

lienzo.fillStyle = gradienteRadial
lienzo.beginPath()
lienzo.arc(400, 380, 50, 0, 2 * Math.PI)
lienzo.fill()

// 6. CURVAS CUADRÁTICAS
lienzo.beginPath()
lienzo.moveTo(50, 480)
lienzo.quadraticCurveTo(150, 420, 250, 480)
lienzo.strokeStyle = "red"
lienzo.lineWidth = 3
lienzo.stroke()

// 7. CURVAS BÉZIER CÚBICAS
lienzo.beginPath()
lienzo.moveTo(300, 480)
lienzo.bezierCurveTo(350, 420, 400, 520, 450, 480)
lienzo.strokeStyle = "purple"
lienzo.lineWidth = 3
lienzo.stroke()

// 8. TRANSFORMACIONES
lienzo.save() // Guardar estado actual

// Rotar y dibujar un rectángulo
lienzo.translate(500, 100)
lienzo.rotate(Math.PI / 4) // 45 grados
lienzo.fillStyle = "red"
lienzo.fillRect(-25, -15, 50, 30)

lienzo.restore() // Restaurar estado

// 9. ESCALADO
lienzo.save()
lienzo.translate(500, 200)
lienzo.scale(1.5, 0.8)
lienzo.fillStyle = "yellow"
lienzo.beginPath()
lienzo.arc(0, 0, 20, 0, 2 * Math.PI)
lienzo.fill()
lienzo.restore()

// 10. SOMBRAS
lienzo.shadowColor = "black"
lienzo.shadowBlur = 10
lienzo.shadowOffsetX = 5
lienzo.shadowOffsetY = 5

lienzo.fillStyle = "green"
lienzo.fillRect(400, 450, 80, 50)

// Resetear sombras
lienzo.shadowColor = "transparent"
lienzo.shadowBlur = 0
lienzo.shadowOffsetX = 0
lienzo.shadowOffsetY = 0

// 11. LÍNEAS CON DIFERENTES ESTILOS
lienzo.lineWidth = 8
lienzo.lineCap = "round"
lienzo.strokeStyle = "pink"
lienzo.beginPath()
lienzo.moveTo(50, 550)
lienzo.lineTo(150, 550)
lienzo.stroke()

lienzo.lineCap = "square"
lienzo.strokeStyle = "green"
lienzo.beginPath()
lienzo.moveTo(200, 550)
lienzo.lineTo(300, 550)
lienzo.stroke()

// 12. LÍNEAS DISCONTINUAS
lienzo.setLineDash([10, 5])
lienzo.strokeStyle = "purple"
lienzo.lineWidth = 3
lienzo.beginPath()
lienzo.moveTo(350, 550)
lienzo.lineTo(550, 550)
lienzo.stroke()

// Resetear líneas discontinuas
lienzo.setLineDash([])

// 13. COMPOSICIÓN Y TRANSPARENCIA
lienzo.globalAlpha = 0.7
lienzo.fillStyle = "red"
lienzo.fillRect(480, 300, 60, 60)

lienzo.globalCompositeOperation = "multiply"
lienzo.fillStyle = "blue"
lienzo.fillRect(510, 330, 60, 60)

// Resetear configuración global
lienzo.globalAlpha = 1
lienzo.globalCompositeOperation = "source-over"

