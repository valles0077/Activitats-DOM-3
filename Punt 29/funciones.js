let estado = 'gran'

function canviarTamany(objeto) {
    if (estado == 'gran') {
        objeto.style.width = '250px'
        objeto.style.height = '250px'
        estado = 'petit'
    } else {
        objeto.style.width = '800px'
        objeto.style.height = '70px'
        estado = 'gran'
    }
}