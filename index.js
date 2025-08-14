// Создаем <h1> с текстом
const heading = document.createElement('h1');
heading.textContent = 'I love JavaScript';
document.body.appendChild(heading);


import jsLogo from './assets/car.png';

const img = document.createElement('img');
img.src = jsLogo;
img.alt = 'JavaScript Logo';
img.style.maxWidth = '200px';
document.body.appendChild(img);