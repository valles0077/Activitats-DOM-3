document.getElementById('formulario').addEventListener('submit', (e) => {
    let cla1 = document.getElementById('clave1')
    let cla2 = document.getElementById('clave2')
    if (cla1.value != cla2.value) {
        alert('Has de entrar dues contrasenyes iguals.')
        e.preventDefault()
        return false
    } else
        return true
})