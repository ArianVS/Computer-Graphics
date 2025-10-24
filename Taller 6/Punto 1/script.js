function generarTablas(){
    let d=document.getElementById('tablas') 
    let limite=document.getElementById('limite')
    let multiplicador=document.getElementById('numero')
    d.innerHTML=''
    for(let i=1;i<=limite.value;i++){
        d.innerHTML+='<p>' + i + ' x ' + multiplicador.value + ' = ' + (i*multiplicador.value) + '</p>'
    }
}

