function contarAnosBisiestos() {
    let d = document.getElementById('bisiestos');
    let anio = document.getElementById('anio');
    let anioFinal = document.getElementById('anioFinal');
    d.innerHTML = '';
    let contador = 0;
    for (let i = parseInt(anio.value); i <= parseInt(anioFinal.value); i++) {
        if ((i % 4 === 0 && i % 100 !== 0) || (i % 400 === 0)) {
            contador++;
        }
    }
    d.innerHTML = 'Años bisiestos: ' + contador;
}