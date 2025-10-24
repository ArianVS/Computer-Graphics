// Variables de estado (estilo clásico)
var suma = 0;
var anterior;
var objetivo;
var contador;

function iniciarProceso() {
	var cantidadInput = document.getElementById('cantidad');
	var numerosDiv = document.getElementById('numeros');
	var resultadoDiv = document.getElementById('resultado');
	var mensajeP = document.getElementById('mensaje');
	var etiquetaNumero = document.getElementById('etiquetaNumero');
	var numeroInput = document.getElementById('numero');

	var cantidad = parseInt(cantidadInput.value, 10);
	if (isNaN(cantidad) || cantidad <= 0) {
		mensajeP.textContent = 'Ingrese un número entero positivo en "¿Cuántos valores va a introducir?"';
		return;
	}

	// Reiniciar estado previo pero respetar la cantidad que el usuario acaba de ingresar
	reiniciar(true);

	objetivo = cantidad;
	suma = 0;
	anterior = undefined;
	contador = 0;
	mensajeP.textContent = '';

	// Mostrar la sección de ingreso
	numerosDiv.style.display = 'block';
	resultadoDiv.style.display = 'none';
	etiquetaNumero.textContent = 'Escriba un número:';
	numeroInput.value = '';
	numeroInput.focus();
    
}

function agregarNumero() {
	var numeroInput = document.getElementById('numero');
	var mensajeP = document.getElementById('mensaje');
	var numerosDiv = document.getElementById('numeros');
	var resultadoDiv = document.getElementById('resultado');
	var sumatoriaP = document.getElementById('sumatoria');
	var etiquetaNumero = document.getElementById('etiquetaNumero');

	var valor = numeroInput.value;
	var numero = parseInt(valor, 10);

	if (valor === '' || isNaN(numero)) {
		mensajeP.textContent = 'Ingrese un número válido.';
		numeroInput.focus();
		return;
	}

	if (anterior !== undefined && numero === anterior) {
		mensajeP.textContent = numero + ' no es distinto de ' + anterior + '!';
		numeroInput.select();
		return;
	}

	// Aceptar número
	suma = suma + numero;
	anterior = numero;
	contador = contador + 1;
	mensajeP.textContent = '';

	if (contador >= objetivo) {
		// Mostrar resultado
		numerosDiv.style.display = 'none';
		resultadoDiv.style.display = 'block';
		sumatoriaP.textContent = 'La sumatoria de todos los números es: ' + suma;
	} else {
		etiquetaNumero.textContent = 'Escriba un número distinto de ' + anterior + ':';
		numeroInput.value = '';
		numeroInput.focus();
	}
}

function reiniciar() {
	var preserve = false;
	if (arguments.length > 0) preserve = arguments[0];

	var cantidadInput = document.getElementById('cantidad');
	var numerosDiv = document.getElementById('numeros');
	var resultadoDiv = document.getElementById('resultado');
	var mensajeP = document.getElementById('mensaje');

	if (!preserve) {
		cantidadInput.value = '';
	}
	numerosDiv.style.display = 'none';
	resultadoDiv.style.display = 'none';
	mensajeP.textContent = '';
	suma = 0;
	anterior = undefined;
	objetivo = undefined;
	contador = undefined;
}

