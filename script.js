let mostrarModal = false

function setMostrarModal(valor) {
    mostrarModal = valor

    function renderModal() {
    const modal = document.getElementById('modal-container')

    if (mostrarModal) {
       modal.classList.remove('hidden')
    } else {
        modal.classList.add('hidden')
    }
}

function abrirModal() {
    setMostrarModal(true)
}

function cerrarModal() {
    setMostrarModal(false)
}