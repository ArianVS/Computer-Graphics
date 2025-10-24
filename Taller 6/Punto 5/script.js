function verificarCorreo() {
    let d = document.getElementById('resultado');
    let correo = document.getElementById('correo');
    d.innerHTML = '';

    // Expresión regular para validar el formato del correo electrónico
    let regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (regex.test(correo.value)) {
        d.innerHTML = 'El correo electrónico es válido.';
    } else {
        d.innerHTML = 'El correo electrónico no es válido.';
    }
}
