
const image = document.querySelector("#gallery-image");

const nextBtn = document.querySelector("#next-btn");
const prevBtn = document.querySelector("#prev-btn");

let images = [];
let currentIndex = 0;

// Load images from JSON
async function loadGallery() {
    try {
        image.alt = "Loading gallery...";

        const response = await fetch("/api/gallery");

        if (!response.ok) {
            throw new Error("Failed to load gallery");
        }

        const data = await response.json();

        if (!Array.isArray(data.images) || data.images.length === 0) {
            throw new Error("Gallery is empty");
        }

        images = data.images;
        currentIndex = 0;

        image.src = images[currentIndex];
        image.alt = "Coffee shop gallery";

    } catch (error) {
        console.error(error);
        image.alt = "Gallery could not be loaded";
    }
}

loadGallery();

// Next image
function nextImage() {
    if (images.length === 0) {
        return;
    }

    currentIndex++;

    if (currentIndex >= images.length) {
        currentIndex = 0;
    }

    image.src = images[currentIndex];
}

// Previous image
function prevImage() {
    if (images.length === 0) {
        return;
    }

    currentIndex--;

    if (currentIndex < 0) {
        currentIndex = images.length - 1;
    }

    image.src = images[currentIndex];
}

// Button events
nextBtn.addEventListener("click", nextImage);
prevBtn.addEventListener("click", prevImage);

// Keyboard events
document.addEventListener("keydown", function(event) {
    if (event.key === "ArrowRight") {
        nextImage();
    }

    if (event.key === "ArrowLeft") {
        prevImage();
    }
});





// Get modal elements
const modal = document.querySelector("#principle-modal");
const modalTitle = document.querySelector("#modal-title");
const modalDescription = document.querySelector("#modal-description");
const closeBtn = document.querySelector("#modal-close");

const principleCards = document.querySelectorAll(".principle-card");

// Store descriptions for each principle
const descriptions = [
    "We pay close attention to the selection of coffee beans and ingredients so that every drink pleases with its rich taste and aroma.",

    "From the proper preparation of espresso to the beautiful design on the milk foam, every cup is prepared with care for the guest.",

    "We create a space where it’s pleasant to start the day, meet with friends, work, or simply enjoy the moment."
];

// Open modal with information from the selected card
function openModal(card, index) {
    const title = card.querySelector("h3").textContent;

    modalTitle.textContent = title;
    modalDescription.textContent = descriptions[index];

    modal.classList.add("show");
}

// Close modal window
function closeModal() {
    modal.classList.remove("show");
}

// Add click events to principle cards
principleCards.forEach(function(card, index) {
    card.addEventListener("click", function() {
        openModal(card, index);
    });
});

// Close modal with the close button
closeBtn.addEventListener("click", closeModal);

// Close modal when clicking outside the content
modal.addEventListener("click", function(event) {
    if (event.target === modal) {
        closeModal();
    }
});

// Close modal when pressing Escape
document.addEventListener("keydown", function(event) {
    if (event.key === "Escape") {
        closeModal();
    }
});