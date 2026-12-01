/**
 * PRESENTACIÓN WEB INTERACTIVA — SIMONKYS TECH & CITA CLARA
 * Navegación tipo diapositivas por botones, puntos indicadores y teclado.
 */

document.addEventListener('DOMContentLoaded', () => {
    const slides = Array.from(document.querySelectorAll('.slide'));
    const prevBtn = document.getElementById('prevSlide');
    const nextBtn = document.getElementById('nextSlide');
    const counter = document.getElementById('slideCounter');
    const progressFill = document.getElementById('progressFill');
    const dotsNav = document.getElementById('dotsNav');

    let currentIndex = 0;
    const totalSlides = slides.length;

    // 1. Generar indicadores de puntos inferiores
    slides.forEach((_, idx) => {
        const dot = document.createElement('button');
        dot.className = 'dot-btn' + (idx === 0 ? ' active' : '');
        dot.setAttribute('aria-label', `Ir a diapositiva ${idx + 1}`);
        dot.addEventListener('click', () => goToSlide(idx));
        dotsNav.appendChild(dot);
    });

    const dots = Array.from(document.querySelectorAll('.dot-btn'));

    // 2. Función central para cambiar de diapositiva
    function goToSlide(index) {
        if (index < 0) index = 0;
        if (index >= totalSlides) index = totalSlides - 1;

        slides[currentIndex].classList.remove('active');
        dots[currentIndex].classList.remove('active');

        currentIndex = index;

        slides[currentIndex].classList.add('active');
        slides[currentIndex].scrollTop = 0;
        dots[currentIndex].classList.add('active');

        // Actualizar contador y barra de progreso
        counter.textContent = `Diapositiva ${currentIndex + 1} / ${totalSlides}`;
        const percentage = ((currentIndex + 1) / totalSlides) * 100;
        progressFill.style.width = `${percentage}%`;

        // Estado de botones
        prevBtn.disabled = currentIndex === 0;
        prevBtn.style.opacity = currentIndex === 0 ? '0.45' : '1';
        nextBtn.textContent = currentIndex === totalSlides - 1 ? 'Finalizar ✓' : 'Siguiente →';
    }

    // 3. Eventos de botones
    prevBtn.addEventListener('click', () => goToSlide(currentIndex - 1));
    nextBtn.addEventListener('click', () => goToSlide(currentIndex + 1));

    // 4. Navegación por teclado (Flechas izquierda/derecha, Espacio, Inicio, Fin)
    document.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowRight' || e.key === ' ' || e.key === 'PageDown') {
            e.preventDefault();
            goToSlide(currentIndex + 1);
        } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
            e.preventDefault();
            goToSlide(currentIndex - 1);
        } else if (e.key === 'Home') {
            e.preventDefault();
            goToSlide(0);
        } else if (e.key === 'End') {
            e.preventDefault();
            goToSlide(totalSlides - 1);
        }
    });

    // Inicializar estado
    goToSlide(0);
});
