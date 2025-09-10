document.addEventListener("DOMContentLoaded", () => {
    const slides = document.querySelectorAll(".hero-slide");
    const prevBtn = document.querySelector(".hero-prev");
    const nextBtn = document.querySelector(".hero-next");

    let currentSlide = 0;
    const slideInterval = 5000; // 5 seconds per slide
    let autoSlide;

    // Function to show a slide
    function showSlide(index) {
        slides.forEach((slide, i) => {
            slide.classList.toggle("active", i === index);
        });
    }

    // Go to next slide
    function nextSlide() {
        currentSlide = (currentSlide + 1) % slides.length;
        showSlide(currentSlide);
    }

    // Go to previous slide
    function prevSlide() {
        currentSlide = (currentSlide - 1 + slides.length) % slides.length;
        showSlide(currentSlide);
    }

    // Event listeners for buttons
    nextBtn.addEventListener("click", () => {
        nextSlide();
        resetAutoSlide();
    });

    prevBtn.addEventListener("click", () => {
        prevSlide();
        resetAutoSlide();
    });

    // Auto slide
    function startAutoSlide() {
        autoSlide = setInterval(nextSlide, slideInterval);
    }

    function resetAutoSlide() {
        clearInterval(autoSlide);
        startAutoSlide();
    }

    // Initialize slider
    showSlide(currentSlide);
    startAutoSlide();
});


// CART CONTROL FUNCTIONALITY
document.querySelectorAll('.menu-card').forEach(card => {
    const minusBtn = card.querySelector('.minus-btn');
    const plusBtn = card.querySelector('.plus-btn');
    const itemCount = card.querySelector('.item-count');
    let count = 0;

    minusBtn.addEventListener('click', () => {
        if (count > 0) count--;
        itemCount.textContent = count;
    });

    plusBtn.addEventListener('click', () => {
        count++;
        itemCount.textContent = count;
    });
});

