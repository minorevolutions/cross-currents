document.addEventListener('DOMContentLoaded', function() {
    // Fade in the content
    document.body.style.opacity = '1';

    // Add inverted class after a delay
    setTimeout(function() {
        document.body.classList.add('inverted');
    }, 2000); // Adjust the delay (in milliseconds) as needed
});

var acc = document.getElementsByClassName("accordion");
var i;

for (i = 0; i < acc.length; i++) {
  acc[i].addEventListener("click", function() {
    this.classList.toggle("active");
    var panel = this.nextElementSibling;
    if (panel.style.maxHeight) {
      panel.style.maxHeight = null;
    } else {
      panel.style.maxHeight = panel.scrollHeight + "px";
    } 
  });
}

document.addEventListener('mousemove', (e) => {
const cursor = document.querySelector('.cursor');
cursor.style.left = e.clientX - cursor.offsetWidth / 2 + 'px';
cursor.style.top = e.clientY - cursor.offsetHeight / 2 + 'px';
});
let cursorX = 0;
let cursorY = 0;
let cursorVX = 0;
let cursorVY = 0;

document.addEventListener('mousemove', (e) => {
cursorX = e.clientX;
cursorY = e.clientY;
});

function updateCursor() {
const cursor = document.querySelector('.cursor');
const dx = cursorX - cursor.offsetLeft;
const dy = cursorY - cursor.offsetTop;
const ax = dx / 2;
const ay = dy / 2;
cursorVX += ax;
cursorVY += ay;
cursorVX *= 0.9;
cursorVY *= 0.9;
cursor.style.left = cursor.offsetLeft + cursorVX + 'px';
cursor.style.top = cursor.offsetTop + cursorVY + 'px';
requestAnimationFrame(updateCursor);
}

updateCursor();

document.addEventListener('DOMContentLoaded', function() {
// Add the fade-in class after a short delay
setTimeout(function() {
document.body.classList.add('fade-in');
}, 2000); // Adjust the delay (in milliseconds) as needed
});