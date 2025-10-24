let d=document.getElementById('dibujo')
let lienzo=d.getContext('2d')

function dibujar(x,y,d,color){
    lienzo.beginPath();
    lienzo.arc(x, y, d, 0, 2 * Math.PI);
    lienzo.lineWidth = 1;
    lienzo.strokeStyle = color;
    lienzo.stroke();
}

dibujar(200,200,200,"green")
dibujar(400,200,200,"blue")
dibujar(300,400,200,"red")