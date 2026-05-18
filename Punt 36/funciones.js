document.getElementById('b1').addEventListener('click', presionBoton)
document.getElementById('b2').addEventListener('click', presionBoton)

function presionBoton(e) {
    let boton = e.target
    e.target.style.background = '#ff4545'
}