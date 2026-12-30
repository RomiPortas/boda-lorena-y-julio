// ==========================================================
// ENVÍO DEL FORMULARIO A GOOGLE SHEETS (GOOGLE APPS SCRIPT)
// Endpoint de Google Apps Script conectado a la Google Sheet de Lorena y Julio
// Columnas configuradas: Asistencia (SI / NO), Nombre, Intolerancias / Alergias
// ==========================================================
(function () {
    var URL_SCRIPT = "https://script.google.com/macros/s/AKfycbwQBMpDglz2JKNAh9n5HMzexvB_BRrSF-cj-aAx9LmIlJd7NOp5V3g8g_PJzIbUIYSK/exec";

    var form = document.getElementById('form-rsvp');
    var btnSubmit = document.getElementById('btn-submit-rsvp');
    var mensajeBox = document.getElementById('form-mensaje');
    var mensajeTexto = document.getElementById('form-mensaje-texto');
    var errorBox = document.getElementById('form-error');

    if (!form || !btnSubmit || !mensajeBox || !mensajeTexto || !errorBox) {
        return;
    }

    var textoBotonOriginal = btnSubmit.textContent;

    function mostrarError(texto) {
        errorBox.textContent = texto;
        errorBox.hidden = false;
    }

    function ocultarError() {
        errorBox.textContent = '';
        errorBox.hidden = true;
    }

    form.addEventListener('submit', function (e) {
        e.preventDefault();
        ocultarError();

        var opcionAsistencia = form.querySelector('input[name="concurrencia"]:checked');
        var nombreValor = form.nombre.value.trim();
        var alimentosValor = form.alimentos.value.trim();

        // Validaciones explícitas de los campos requeridos
        if (!opcionAsistencia) {
            mostrarError('Por favor, indicá si vas a asistir o no.');
            var primerRadio = form.querySelector('input[name="concurrencia"]');
            if (primerRadio) {
                primerRadio.focus();
            }
            return;
        }

        if (nombreValor === '') {
            mostrarError('Por favor, escribí tu nombre y apellido.');
            form.nombre.focus();
            return;
        }

        var concurrenciaValor = opcionAsistencia.value; // "SI" o "NO"

        // Se mantienen los nombres de propiedad compatibles con el Apps Script existente
        var datos = {
            concurrencia: concurrenciaValor,
            nombre: nombreValor,
            alimentos: alimentosValor
        };

        btnSubmit.disabled = true;
        btnSubmit.textContent = 'Enviando...';

        // NOTA: con mode: 'no-cors' el navegador no expone el código HTTP de respuesta
        // de Google Apps Script; si hay un fallo de red o CORS bloqueado entra en .catch().
        fetch(URL_SCRIPT, {
            method: 'POST',
            mode: 'no-cors',
            headers: { 'Content-Type': 'text/plain' },
            body: JSON.stringify(datos)
        })
            .then(function () {
                if (concurrenciaValor === 'SI') {
                    mensajeTexto.textContent = '¡Gracias por confirmar, ' + nombreValor + '! Te esperamos.';
                } else {
                    mensajeTexto.textContent = 'Gracias por avisarnos, ' + nombreValor + '. Lamentamos que no puedas acompañarnos.';
                }

                form.hidden = true;
                mensajeBox.hidden = false;
            })
            .catch(function () {
                mostrarError('No pudimos enviar tu confirmación. Por favor, revisá tu conexión e intentá nuevamente.');
                btnSubmit.disabled = false;
                btnSubmit.textContent = textoBotonOriginal;
            });
    });
})();
