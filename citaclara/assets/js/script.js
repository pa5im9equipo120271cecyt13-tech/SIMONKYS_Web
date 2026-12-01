/**
 * CITA CLARA — Script Principal de Landing Page
 * Desarrollado por SIMONKYS | Powered by Lert (lert.com.mx)
 */

document.addEventListener('DOMContentLoaded', () => {
    // 1. Año dinámico en el footer
    const yearSpan = document.getElementById('currentYear');
    if (yearSpan) {
        yearSpan.textContent = new Date().getFullYear();
    }

    // 2. Alternar Modo Claro / Modo Oscuro respetando la paleta oficial de Cita Clara
    const themeSwitch = document.getElementById('themeSwitch');
    const savedTheme = localStorage.getItem('citaclara_theme');

    if (savedTheme === 'dark') {
        document.body.classList.add('dark-mode');
    }

    if (themeSwitch) {
        themeSwitch.addEventListener('click', () => {
            document.body.classList.toggle('dark-mode');
            const isDark = document.body.classList.contains('dark-mode');
            localStorage.setItem('citaclara_theme', isDark ? 'dark' : 'light');
        });
    }

    // 3. Menú móvil desplegable
    const mobileToggle = document.getElementById('mobileToggle');
    const navLinks = document.getElementById('navLinks');

    if (mobileToggle && navLinks) {
        mobileToggle.addEventListener('click', () => {
            navLinks.classList.toggle('open');
        });

        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('open');
            });
        });
    }

    // 4. Generador de Códigos QR SVG Vectoriales para Windows, Android, Mac y iPhone
    const qrPlatforms = [
        { id: 'qr-win', seed: 101, color: '#0284C7', label: 'WIN' },
        { id: 'qr-android', seed: 202, color: '#0EA5E9', label: 'AND' },
        { id: 'qr-mac', seed: 303, color: '#0F172A', label: 'MAC' },
        { id: 'qr-iphone', seed: 404, color: '#0284C7', label: 'iOS' }
    ];

    function generateStylizedQR(seed, color, badgeText) {
        const size = 21;
        const cellSize = 6;
        let rects = '';

        // Función auxiliar para detectar las 3 esquinas de posicionamiento del QR
        const isFinderPattern = (r, c) => {
            if (r < 7 && c < 7) return true;
            if (r < 7 && c >= size - 7) return true;
            if (r >= size - 7 && c < 7) return true;
            return false;
        };

        // Centro reservado para insignia de plataforma
        const isCenterLogo = (r, c) => r >= 8 && r <= 12 && c >= 8 && c <= 12;

        // Dibujar módulos de datos deterministas según plataforma
        for (let r = 0; r < size; r++) {
            for (let c = 0; c < size; c++) {
                if (isFinderPattern(r, c) || isCenterLogo(r, c)) continue;
                const hash = ((r * 31 + c * 17 + seed) * 2654435761) % 100;
                if (hash > 42) {
                    rects += `<rect x="${c * cellSize}" y="${r * cellSize}" width="${cellSize - 0.8}" height="${cellSize - 0.8}" rx="1.5" fill="${color}" />`;
                }
            }
        }

        // Dibujar los 3 cuadros localizadores (Finder Patterns)
        const drawFinder = (x, y) => `
            <rect x="${x}" y="${y}" width="${7 * cellSize}" height="${7 * cellSize}" rx="6" fill="none" stroke="${color}" stroke-width="4" />
            <rect x="${x + 2 * cellSize}" y="${y + 2 * cellSize}" width="${3 * cellSize}" height="${3 * cellSize}" rx="3" fill="${color}" />
        `;

        const totalPx = size * cellSize;
        return `
            <svg viewBox="-4 -4 ${totalPx + 8} ${totalPx + 8}" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
                ${drawFinder(0, 0)}
                ${drawFinder((size - 7) * cellSize, 0)}
                ${drawFinder(0, (size - 7) * cellSize)}
                ${rects}
                <rect x="${8 * cellSize}" y="${8 * cellSize}" width="${5 * cellSize}" height="${5 * cellSize}" rx="6" fill="#F59E0B" />
                <text x="${10.5 * cellSize}" y="${11.2 * cellSize}" text-anchor="middle" fill="#0F172A" font-size="9" font-weight="800" font-family="sans-serif">${badgeText}</text>
            </svg>
        `;
    }

    qrPlatforms.forEach(p => {
        const container = document.getElementById(p.id);
        if (container) {
            container.innerHTML = generateStylizedQR(p.seed, p.color, p.label);
        }
    });

    // 5. Notificación interactiva al pulsar botones de descarga
    const downloadBtns = document.querySelectorAll('.btn-download-os');
    const toast = document.getElementById('downloadToast');
    const toastMessage = document.getElementById('toastMessage');
    let toastTimeout;

    downloadBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const os = btn.getAttribute('data-os');
            if (toast && toastMessage) {
                toastMessage.textContent = `Preparando instalador oficial de Cita Clara para ${os}...`;
                toast.classList.add('show');
                clearTimeout(toastTimeout);
                toastTimeout = setTimeout(() => {
                    toast.classList.remove('show');
                }, 3500);
            }
        });
    });
});
