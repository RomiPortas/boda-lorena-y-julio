// ==========================================================
// CUENTA REGRESIVA EN TIEMPO REAL
// Reutilizada del proyecto anterior (RSVP_Boda.zip)
// Fecha/hora: 5 de febrero de 2027, 19:00 hs (Uruguay, UTC-3)
// ==========================================================
(function () {
    var fechaBoda = new Date('2027-02-05T19:00:00-03:00').getTime();

    var elDias = document.getElementById('cd-dias');
    var elHoras = document.getElementById('cd-horas');
    var elMinutos = document.getElementById('cd-minutos');
    var elSegundos = document.getElementById('cd-segundos');

    if (!elDias || !elHoras || !elMinutos || !elSegundos) {
        return;
    }

    function dosDigitos(n) {
        return String(n).padStart(2, '0');
    }

    function actualizarCountdown() {
        var ahora = new Date().getTime();
        var restante = fechaBoda - ahora;

        if (restante <= 0) {
            elDias.textContent = '00';
            elHoras.textContent = '00';
            elMinutos.textContent = '00';
            elSegundos.textContent = '00';
            clearInterval(intervalo);
            return;
        }

        var dias = Math.floor(restante / (1000 * 60 * 60 * 24));
        var horas = Math.floor((restante % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        var minutos = Math.floor((restante % (1000 * 60 * 60)) / (1000 * 60));
        var segundos = Math.floor((restante % (1000 * 60)) / 1000);

        elDias.textContent = dosDigitos(dias);
        elHoras.textContent = dosDigitos(horas);
        elMinutos.textContent = dosDigitos(minutos);
        elSegundos.textContent = dosDigitos(segundos);
    }

    actualizarCountdown();
    var intervalo = setInterval(actualizarCountdown, 1000);
})();
