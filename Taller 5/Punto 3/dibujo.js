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

dibujar(0,300,300,300,"red")
dibujar(300,300,150,0,"red")
dibujar(150,0,0,300,"red")

dibujar(350,100,550,100,"black")
dibujar(550,100,550,200,"black")
dibujar(550,200,350,200,"black")
dibujar(350,200,350,100,"black")

dibujar(50,350,250,350,"blue")
dibujar(250,350,300,550,"blue")
dibujar(300,550,0,550,"blue")
dibujar(0,550,50,350,"blue")

dibujar(400,379,500,379,"green")
dibujar(500,379,571,450,"green")
dibujar(571,450,500,521,"green")
dibujar(500,521,400,521,"green")
dibujar(400,521,329,450,"green")
dibujar(329,450,400,379,"green")