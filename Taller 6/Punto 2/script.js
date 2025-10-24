function generarRectangulo() {
    let d = document.getElementById('rectangulo');
    let caracter = document.getElementById('caracter');
    let filas = document.getElementById('filas');
    let columnas = document.getElementById('columnas');
    d.innerHTML = '';
    if (caracter.value.length === 0 || filas.value <= 0 || columnas.value <= 0) {
        d.innerHTML = 'Por favor, ingrese un caracter válido y números positivos para filas y columnas.';
        return;
    }
    else {
        if (caracter.value.length > 1) {
            d.innerHTML = 'Por favor, ingrese solo un caracter.';
            return;
        }
        else {
            for (let i = 0; i < filas.value; i++) {
                for (let j = 0; j < columnas.value; j++) {
                    d.innerHTML += caracter.value;
                }
                d.innerHTML += '<br>'; // Salto de línea después de cada fila
            }
        }
    }
}
