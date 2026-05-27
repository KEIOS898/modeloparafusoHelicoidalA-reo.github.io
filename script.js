// ==================== NAVEGACIÓN ACTIVA ====================
document.addEventListener('DOMContentLoaded', () => {
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section');

    // Scroll activo en navbar
    window.addEventListener('scroll', () => {
        let current = '';

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (pageYOffset >= sectionTop - 200) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').slice(1) === current) {
                link.classList.add('active');
            }
        });
    });

    // Actualizar clase activa al hacer click
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navLinks.forEach(l => l.classList.remove('active'));
            link.classList.add('active');
        });
    });
});

// ==================== BOTÓN EXPLORAR ====================
document.getElementById('explorar-btn').addEventListener('click', () => {
    const especificaciones = document.getElementById('especificaciones');
    especificaciones.scrollIntoView({ behavior: 'smooth' });
});

// ==================== ESPECIFICACIONES - ACCORDION ====================
function toggleSpec(element) {
    const content = element.nextElementSibling;
    const icon = element.querySelector('.toggle-icon');

    // Cerrar otros items
    document.querySelectorAll('.spec-content.active').forEach(item => {
        if (item !== content) {
            item.classList.remove('active');
            item.previousElementSibling.querySelector('.toggle-icon').textContent = '+';
        }
    });

    // Toggle del item actual
    content.classList.toggle('active');
    icon.textContent = content.classList.contains('active') ? '−' : '+';
}

// ==================== GALERÍA - MODAL ====================
function openModal(element) {
    const modal = document.getElementById('modal');
    const modalImage = document.querySelector('.modal-image');
    const modalTitle = document.querySelector('.modal-title');
    const galleryImage = element.querySelector('.gallery-image');

    // Copiar estilo del gradient
    const computedStyle = window.getComputedStyle(galleryImage);
    modalImage.style.background = computedStyle.background;

    // Copiar título
    modalTitle.textContent = element.querySelector('h3').textContent;

    modal.style.display = 'block';
    document.body.style.overflow = 'hidden';
}

function closeModal(event) {
    const modal = document.getElementById('modal');

    // Solo cerrar si se hace click en el fondo o el botón de cerrar
    if (event.target === modal || event.target.classList.contains('close')) {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
}

// Cerrar modal con tecla ESC
document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
        const modal = document.getElementById('modal');
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
});

// ==================== FORMULARIO DE CONTACTO ====================
document.getElementById('contactForm').addEventListener('submit', function(e) {
    e.preventDefault();

    // Obtener valores
    const nombre = this.querySelector('input[type="text"]').value;
    const email = this.querySelector('input[type="email"]').value;
    const mensaje = this.querySelector('textarea').value;

    // Validación básica
    if (!nombre || !email || !mensaje) {
        mostrarNotificacion('Por favor completa todos los campos', 'error');
        return;
    }

    // Simular envío
    const boton = this.querySelector('button');
    const textoOriginal = boton.textContent;
    boton.textContent = 'Enviando...';
    boton.disabled = true;

    // Simular delay de envío
    setTimeout(() => {
        // Aquí iría la lógica real de envío a servidor
        console.log('Mensaje enviado:', { nombre, email, mensaje });

        // Mostrar confirmación
        mostrarNotificacion('¡Mensaje enviado correctamente!', 'exito');

        // Limpiar formulario
        this.reset();

        // Restaurar botón
        boton.textContent = textoOriginal;
        boton.disabled = false;
    }, 1500);
});

// ==================== SISTEMA DE NOTIFICACIONES ====================
function mostrarNotificacion(mensaje, tipo = 'info') {
    // Crear elemento de notificación
    const notificacion = document.createElement('div');
    notificacion.className = `notificacion notificacion-${tipo}`;
    notificacion.textContent = mensaje;

    // Estilos en línea (alternativa si quieres mantener solo CSS externo)
    notificacion.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        padding: 15px 25px;
        border-radius: 8px;
        font-size: 0.95rem;
        font-weight: 500;
        z-index: 3000;
        animation: slideInRight 0.3s ease;
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
    `;

    // Color según tipo
    const colores = {
        exito: '#43e97b',
        error: '#f5576c',
        info: '#667eea'
    };

    notificacion.style.backgroundColor = colores[tipo] || colores.info;
    notificacion.style.color = 'white';

    document.body.appendChild(notificacion);

    // Eliminar después de 3 segundos
    setTimeout(() => {
        notificacion.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => notificacion.remove(), 300);
    }, 3000);
}

// ==================== ANIMACIONES DE ENTRADA ====================
const observador = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'slideUp 0.6s ease forwards';
            observador.unobserve(entry.target);
        }
    });
}, { threshold: 0.1 });

// Aplicar observador a elementos
document.querySelectorAll('.feature-card, .spec-item, .gallery-item').forEach(el => {
    el.style.opacity = '0';
    observador.observe(el);
});

// ==================== EFECTO PARALLAX ====================
window.addEventListener('scroll', () => {
    const parallax = document.querySelector('.hero::before');
    if (parallax) {
        const scrollPosition = window.pageYOffset;
        // Efecto suave de parallax
        document.documentElement.style.setProperty(
            '--scroll-position',
            `${scrollPosition * 0.5}px`
        );
    }
});

// ==================== SMOOTH SCROLL PARA NAVEGACIÓN ====================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        // No prevenir si es el cierre del modal
        if (this.classList.contains('close')) return;

        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// ==================== VALIDACIÓN DE EMAIL ====================
function validarEmail(email) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
}

// Mejorar validación del formulario
document.getElementById('contactForm').addEventListener('change', function(e) {
    if (e.target.type === 'email') {
        if (!validarEmail(e.target.value)) {
            e.target.style.borderColor = '#f5576c';
        } else {
            e.target.style.borderColor = '#43e97b';
        }
    }
});

// ==================== CONTADOR DE CARACTERES (OPCIONAL) ====================
const textarea = document.querySelector('textarea');
if (textarea) {
    textarea.addEventListener('input', function() {
        const caracteres = this.value.length;
        const maximo = 500;
        const restantes = maximo - caracteres;

        // Cambiar color si se aproxima al límite
        if (restantes < 50) {
            this.style.borderColor = '#f5576c';
        } else if (restantes < 100) {
            this.style.borderColor = '#fee140';
        } else {
            this.style.borderColor = 'var(--border-color)';
        }
    });
}

// ==================== ANIMACIÓN DE CARGA INICIAL ====================
window.addEventListener('load', () => {
    document.body.style.animation = 'fadeIn 0.5s ease';
});

// ==================== EVENTOS DE TECLADO ====================
document.addEventListener('keydown', (e) => {
    // Cerrar modal con ESC
    if (e.key === 'Escape') {
        const modal = document.getElementById('modal');
        if (modal.style.display === 'block') {
            closeModal({ target: modal });
        }
    }

    // Navegar con Alt + número (accesibilidad)
    if (e.altKey) {
        const navLinks = document.querySelectorAll('.nav-link');
        const index = parseInt(e.key) - 1;
        if (index >= 0 && index < navLinks.length) {
            navLinks[index].click();
        }
    }
});

// ==================== INFORMACIÓN DE DEPURACIÓN ====================
console.log('%c Sistema Académico Escolar - Maqueta', 'color: #667eea; font-size: 16px; font-weight: bold;');
console.log('%c Versión 1.0 | 2024', 'color: #764ba2; font-size: 12px;');
