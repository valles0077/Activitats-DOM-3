let vec = document.getElementsByTagName('td')
for (let f = 0; f < vec.length; f++) {
    vec[f].addEventListener('mouseover', dinsCasella)
    vec[f].addEventListener('mouseout', foraCasella)
}

function dinsCasella(e) {
    e.target.style.backgroundColor = 'rgb(86, 67, 253)'
}

function foraCasella(e) {
    e.target.style.backgroundColor = '#ffffff'
}