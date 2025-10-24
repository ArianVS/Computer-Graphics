// Script simple para Punto 6
// No usar const/let, estilo clásico

function generarCampos() {
    var cantidadInput = document.getElementById('cantidad');
    var camposDiv = document.getElementById('campos');
    var accionesDiv = document.getElementById('acciones');
    var resultadoDiv = document.getElementById('resultado');

    var n = parseInt(cantidadInput.value, 10);
    if (isNaN(n) || n <= 0) {
        alert('Ingrese un número entero positivo en "¿Cuántas cadenas va a introducir?"');
        return;
    }

    // Limpiar
    camposDiv.innerHTML = '';
    accionesDiv.innerHTML = '';
    resultadoDiv.innerHTML = '';

    // Crear n campos de texto
    for (var i = 0; i < n; i++) {
        var label = document.createElement('label');
        label.htmlFor = 'cadena_' + i;
        label.appendChild(document.createTextNode('Cadena ' + (i + 1) + ': '));

        var input = document.createElement('input');
        input.type = 'text';
        input.id = 'cadena_' + i;
        input.style.width = '100%';
        input.style.marginBottom = '6px';

        camposDiv.appendChild(label);
        camposDiv.appendChild(document.createElement('br'));
        camposDiv.appendChild(input);
        camposDiv.appendChild(document.createElement('br'));
    }

    // Botón para calcular
    var boton = document.createElement('button');
    boton.appendChild(document.createTextNode('Calcular longitudes'));
    boton.onclick = calcularLongitudes;

    accionesDiv.appendChild(boton);
}

function calcularLongitudes() {
    var cantidadInput = document.getElementById('cantidad');
    var resultadoDiv = document.getElementById('resultado');

    var n = parseInt(cantidadInput.value, 10);
    if (isNaN(n) || n <= 0) {
        alert('Número de cadenas inválido.');
        return;
    }

    resultadoDiv.innerHTML = '';

    var suma = 0;

    for (var i = 0; i < n; i++) {
        var input = document.getElementById('cadena_' + i);
        var valor = '';
        if (input) {
            valor = input.value || '';
        }
        var len = valor.length;
        suma = suma + len;

        var p = document.createElement('p');
        p.appendChild(document.createTextNode('Cadena ' + (i + 1) + ' longitud: ' + len));
        resultadoDiv.appendChild(p);
    }

    var totalP = document.createElement('h3');
    totalP.appendChild(document.createTextNode('Sumatoria de longitudes: ' + suma));
    resultadoDiv.appendChild(totalP);
}
