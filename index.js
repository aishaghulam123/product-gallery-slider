let images =[
    "https://www.azureofficial.pk/cdn/shop/files/102.webp?v=1769593539",
     "https://www.azureofficial.pk/cdn/shop/files/104.webp?v=1769593539",
    "https://www.azureofficial.pk/cdn/shop/files/106.webp?v=1769593539",
    "https://www.azureofficial.pk/cdn/shop/files/101.webp?v=1769593539"
   
]
let currentIndex = 0;
 let image = document.getElementById('img');
 
function next() {
    if (currentIndex === images.length-1) {
        currentIndex = 0;
    } else {
        currentIndex++;
    }
   
  image.src = images[currentIndex];

}



function prev() {
  if (currentIndex === 0) {
    currentIndex = images.length - 1;
  } else {
    currentIndex--;
  }
 
  image.src = images[currentIndex];

}

function one() {
    image.src = images[0];
}
function two() {
    image.src = images[1];
}
function three() {
    image.src = images[2];
}
function four() {
    image.src = images[3];
}