const element = document.getElementById('output');
let firstKey = true;
document.addEventListener('keydown', (event) => {
        const upperChar = event.key.toUpperCase();
        element.textContent += upperChar;
});