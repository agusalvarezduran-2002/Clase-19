let mostrarModal = false

function renderModal() {
    const modal = document.getElementById('modal-container')

    if (mostrarModal) {
        modal.classList.remove('hidden')
    } else {
        modal.classList.add('hidden')
    }
}

function setMostrarModal(valor) {
    mostrarModal = valor
    renderModal()
}

function abrirModal() {
    setMostrarModal(true)
}

function cerrarModal() {
    setMostrarModal(false)
}

function addEventListeners() {
    const abrirBtn = document.getElementById('btn-abrir')
    const cerrarBtn = document.getElementById('btn-cerrar')
    renderModal()