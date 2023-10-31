window.addEventListener("load", addListeners);
var images = new Array("alligator.jpg", "beware.jpg", "fatBoy.jpg", "gatorEyes.jpg", "gatorGoing.jpg", "gatorRain.jpg");
var index = 0; // Initialize the index variable
var timer;

function addListeners() {
    document.getElementById("next").addEventListener("click", nextImage);
    document.getElementById("play").addEventListener("click", function () {
        timer = setInterval(nextImage, 1000);
    });
    document.getElementById("pause").addEventListener("click", pauseSlideShow);
    document.getElementById("prev").addEventListener("click", prevImage);
}

function prevImage() {
    index--; // Decrement the index
    if (index < 0) {
        index = images.length - 1; // Set to the last index if it's less than 0
    }
    updateImageAndCaption(); // Call the updateImageAndCaption function to update the image and caption
}

function nextImage() {
    index++; // Increment the index
    if (index >= images.length) {
        index = 0; // Reset index to 0 if it exceeds the array length
    }
    updateImageAndCaption(); // Call the updateImageAndCaption function to update the image and caption
}

function updateImageAndCaption() {
    var picture = document.getElementById("picture");
    picture.src = images[index]; // Change the image source

    // Update the caption
    var caption = document.getElementById("caption");
    var captions = ["Alligator", "Alligator in Water", "Big Boy", "Alligator Head in Water", "Alligator by Dirt Road", "Alligator in Water"];
    caption.innerHTML = captions[index];
}

function pauseSlideShow() {
    clearInterval(timer);
}



