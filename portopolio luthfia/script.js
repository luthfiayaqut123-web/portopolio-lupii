function showMessage() {
    alert("semangat belajar web!");
}

var i = 0;
var txt = 'saya luthfia yaqut';
var speed = 150;

function typeWriter() {
    if (i < txt.length) {
        document.getElementById("demo").innerHTML += txt.charAt(i);
        i++;
        setTimeout(typeWritter, speed);
    }
}

window.onload = function() {
    typeWriter();
};