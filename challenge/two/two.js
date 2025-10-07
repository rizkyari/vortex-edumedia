const openBtn = document.getElementById('openModalBtn')
const modal = document.getElementById('modal')
const closeBtn = document.getElementById('closeModalBtn')
const modalContent = modal.querySelector('.modal-content')

// Open modal
openBtn.addEventListener('click', () => {
    modal.removeAttribute('hidden')
    modalContent.focus()
})

// Close modal
closeBtn.addEventListener('click', () => {
    modal.setAttribute('hidden', true)
    openBtn.focus()
})

// Close with ESC
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !modal.hasAttribute('hidden')) {
        modal.setAttribute('hidden', true)
        openBtn.focus()
    }
})