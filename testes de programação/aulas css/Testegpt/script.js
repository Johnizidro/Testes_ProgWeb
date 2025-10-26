function moveSlide(carouselId, direction) {
    const carousel = document.getElementById(carouselId);
    const container = carousel.querySelector('.carousel-container');
    const images = container.querySelectorAll('img');

    let index = parseInt(container.getAttribute('data-index')) || 0;
    index += direction;

    // Loop infinito
    if (index < 0) {
        index = images.length - 1;
    } else if (index >= images.length) {
        index = 0;
    }

    container.style.transform = `translateX(-${index * 100}%)`;
    container.setAttribute('data-index', index);
}

// Inicializa carrosséis
document.addEventListener("DOMContentLoaded", function() {
    document.querySelectorAll('.carousel-container').forEach(container => {
        container.setAttribute('data-index', 0);
    });
});
