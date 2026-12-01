
// Select the photo element
const photo = document.getElementById("myPhoto");

// Store the two photo locations
const photos = [
    "images/habimana 1.jpeg",
    "images/habimana 2.jpeg"
];

// Start with the first photo
let currentPhoto = 0;

// Function to change photographs
function changePhoto() {

    // Switch between photo 1 and photo 2
    currentPhoto = (currentPhoto + 1) % photos.length;

    // Display the selected photo
    photo.src = photos[currentPhoto];

    // Update alternative text
    photo.alt = currentPhoto === 0
        ? "First photo of Habimana Gatera"
        : "Second photo of Habimana Gatera";

}
