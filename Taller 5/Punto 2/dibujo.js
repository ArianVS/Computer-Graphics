let d=document.getElementById('dibujo')
let lienzo=d.getContext('2d')

function dibujar(x1,y1,x2,y2,color){
    lienzo.beginPath()
    lienzo.strokeStyle=color
    lienzo.moveTo(x1,y1)
    lienzo.lineTo(x2,y2)
    lienzo.stroke()
    lienzo.closePath()
}
dibujar(0,500,600,500,"red")

dibujar(300,500,300,300,"black")
dibujar(300,300,600,200,"black")
dibujar(600,200,600,400,"black")
dibujar(600,400,300,500,"black")

dibujar(300,500,0,400,"red")
dibujar(0,400,0,200,"red")
dibujar(0,200,300,300,"red")

dibujar(0,200,300,100,"blue")
dibujar(300,100,600,200,"blue")

dibujar(300,110,300,290,"green")
dibujar(300,290,570,200,"green")
dibujar(570,200,300,110,"green")
dibujar(300,110,30,200,"green")
dibujar(30,200,300,290,"green")