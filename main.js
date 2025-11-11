/*
    Conecta Mudanzas - JavaScript Principal
    
    Funcionalidades implementadas:
    1. Gestión de Modales
       - Modal de autenticación (login/registro)
       - Modal de código QR para descarga de app
       - Apertura/cierre y cambio de tabs
    
    2. Formularios
       - Manejo de formularios de login
       - Manejo de formularios de registro
       - Validación básica de campos
    
    3. Calculadora de Precios
       - Cálculo de estimados basado en volumen
       - Validación de campos requeridos
       - Presentación de resultados
    
    4. Navegación
       - Scroll suave a secciones
       - Manejo de eventos de click
    
    5. FAQ Accordion
       - Toggle de preguntas/respuestas
       - Animaciones de expansión/contracción
*/

// ====== VARIABLES GLOBALES ======
// Modales
const qrModal = document.getElementById('qrModal');
const closeQrModal = document.getElementById('closeQrModal');
const qrBtn = document.getElementById('qrBtn');

// Al pulsar "Descarga la app" mostramos el modal QR (imagen QR.jpg)
qrBtn.addEventListener('click', () => {
    qrModal.style.display = 'flex';
});

// Close modals
closeQrModal.addEventListener('click', () => {
    qrModal.style.display = 'none';
});

window.addEventListener('click', (e) => {
    if (e.target === qrModal) {
        qrModal.style.display = 'none';
    }
});

// Calculate button
document.querySelector('.calculate-btn').addEventListener('click', () => {
    const origin = document.getElementById('origin').value;
    const destination = document.getElementById('destination').value;
    const volume = document.getElementById('volume').value;
    
    if (!origin || !destination || !volume) {
        alert('Por favor, completa todos los campos para calcular el precio');
        return;
    }
    
    // Simulate price calculation
    const prices = {
        'small': 'S/ 200 - S/ 400',
        'medium': 'S/ 450 - S/ 800',
        'large': 'S/ 900 - S/ 1500'
    };
    
    alert(`Precio estimado para tu mudanza: ${prices[volume]}\n\nNota: Los precios finales pueden variar según servicios adicionales y destinos específicos.`);
});

// FAQ functionality
document.querySelectorAll('.faq-question').forEach(question => {
    question.addEventListener('click', () => {
        const item = question.parentNode;
        item.classList.toggle('active');
    });
});

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 100,
                behavior: 'smooth'
            });
        }
    });
});