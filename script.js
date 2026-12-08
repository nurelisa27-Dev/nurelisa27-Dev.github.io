const button = document.getElementById('helloButton');
const intro = document.getElementById('intro');

const sayThaks = function() {
    intro.textContent = 'Thank you for visiting my page!';
}

button.addEventListener('click', sayThaks);