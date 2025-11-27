// --- Carousel Functionality ---

let slideIndex = 1;
showSlides(slideIndex);

/**
 * Changes the current slide by a given step (n).
 * @param {number} n - The number of steps to move (1 for next, -1 for previous).
 */
function changeSlide(n) {
    showSlides(slideIndex += n);
}

/**
 * Sets the current slide to a specific index.
 * @param {number} n - The specific slide index (1-based).
 */
function currentSlide(n) {
    showSlides(slideIndex = n);
}

/**
 * Displays the specified slide and updates the indicators.
 * @param {number} n - The slide index to display.
 */
function showSlides(n) {
    let i;
    const slides = document.getElementsByClassName("carousel-item");
    const dots = document.getElementsByClassName("dot");

    // Handle wrap-around
    if (n > slides.length) { slideIndex = 1 }
    if (n < 1) { slideIndex = slides.length }

    // Hide all slides
    for (i = 0; i < slides.length; i++) {
        slides[i].classList.remove('active');
    }

    // Deactivate all dots
    for (i = 0; i < dots.length; i++) {
        dots[i].classList.remove('active');
    }

    // Show the current slide and activate the current dot
    slides[slideIndex - 1].classList.add('active');
    dots[slideIndex - 1].classList.add('active');
}

// --- Auto-Advance Carousel (Optional) ---
// Note: This automatically cycles the slides every 5 seconds.
let autoSlideTimer = setInterval(() => {
    changeSlide(1);
}, 5000); 

// Clear timer when user manually interacts to prevent jarring jumps
document.getElementById('merchandise-carousel').addEventListener('mouseenter', () => {
    clearInterval(autoSlideTimer);
});
document.getElementById('merchandise-carousel').addEventListener('mouseleave', () => {
    autoSlideTimer = setInterval(() => {
        changeSlide(1);
    }, 5000);
});

// --- Utility Functions ---

// Set current year in the footer
document.addEventListener('DOMContentLoaded', () => {
    const yearSpan = document.getElementById('current-year');
    if (yearSpan) {
        yearSpan.textContent = new Date().getFullYear();
    }
});