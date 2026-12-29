// ==========================================================
// INTERACCIÓN DEL MODAL DEL MENÚ GASTRONÓMICO
// ==========================================================
(function () {
    var btnOpen = document.getElementById('btn-open-menu');
    var btnClose = document.getElementById('btn-close-menu');
    var modal = document.getElementById('menu-modal');

    if (!btnOpen || !btnClose || !modal) {
        return;
    }

    function abrirModal() {
        modal.hidden = false;
        document.body.classList.add('modal-open');
        btnClose.focus();
    }

    function cerrarModal() {
        modal.hidden = true;
        document.body.classList.remove('modal-open');
        btnOpen.focus();
    }

    btnOpen.addEventListener('click', abrirModal);
    btnClose.addEventListener('click', cerrarModal);

    // Cerrar al tocar fuera del contenido del modal (en el fondo oscuro)
    modal.addEventListener('click', function (e) {
        if (e.target.hasAttribute('data-close-modal')) {
            cerrarModal();
        }
    });

    // Cerrar con la tecla Escape
    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && !modal.hidden) {
            cerrarModal();
        }
    });
})();
