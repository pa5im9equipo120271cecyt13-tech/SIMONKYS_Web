/**
 * SIMONKYS Tech Documentation — Script de Interacción
 * Gestión de scroll suave para la tabla de contenidos y actualización de año en footer.
 */

document.addEventListener('DOMContentLoaded', () => {
    // 1. Actualización automática del año en el footer
    const yearSpan = document.getElementById('footerYear');
    if (yearSpan) {
        yearSpan.textContent = new Date().getFullYear();
    }

    // 2. Soporte para desplazamiento suave en la tabla de contenidos lateral
    const tocLinks = document.querySelectorAll('.toc-box a');
    tocLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
});