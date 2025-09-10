// Preloader functionality - Your Original Code FIXED
function handlePreloader() {
    const preloader = document.querySelector('.preloader');
    
    if (preloader) {
        // Hide preloader after page is fully loaded
        window.addEventListener('load', () => {
            setTimeout(() => {
                preloader.classList.add('fade-out');
                setTimeout(() => {
                    preloader.style.display = 'none';
                }, 500); // Wait for fade transition to complete
            }, 1000); // Show preloader for at least 1 second
        });
        
        // Fallback to hide preloader if load event doesn't fire
        setTimeout(() => {
            if (!preloader.classList.contains('fade-out')) {
                preloader.classList.add('fade-out');
                setTimeout(() => {
                    preloader.style.display = 'none';
                }, 500);
            }
        }, 3000); // Maximum 3 seconds - but only if not already fading
    }
}

// Initialize preloader
handlePreloader();