let estado = 'gran'
document.getElementById('recuadro').addEventListener('dblclick', (e) => {
    if (estado == 'gran') {
        e.target.style.width = '250px'
        e.target.style.height = '250px'
        estado = 'petit'
    } else {
        e.target.style.width = '800px'
        e.target.style.height = '70px'
        estado = 'gran'
    }
})