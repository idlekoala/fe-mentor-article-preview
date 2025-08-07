const bubble = document.getElementById('bubble');
const share = document.getElementById('share');
const img = share.getElementsByTagName("img")[0];
const button = document.getElementsByTagName("button")[0];
function showElement() {
    img.style.filter = "brightness(0) invert(1)";
    button.style.backgroundColor = "hsl(217, 19%, 35%)";
    bubble.style.visibility = "visible";
}