let index = 0;
const images = [
  "https://i.imgur.com/4QyK5Zg.png",
  "https://i.imgur.com/0XQ9Z4C.png",
  "https://i.imgur.com/F3R6v9R.png"
];

function changeImage() {
  document.getElementById("slide").src = images[index];
  index = (index + 1) % images.length;
}

setInterval(changeImage, 3000);

function zoom(img) {
    document.getElementById("popup").style.display = "flex";
    document.getElementById("popup-img").src = img.src;
}

function closeZoom() {
    document.getElementById("popup").style.display = "none";
}
