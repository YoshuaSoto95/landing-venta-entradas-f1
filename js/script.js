// Variables globales
let currentTestimonial = 0;
let currentStep = 1;
const totalSteps = 3;

// Inicialización cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', function () {
    initApp();
});

function initApp() {
    // Inicializar Three.js
    initThreeJS();

    // Inicializar eventos
    initEvents();

    // Inicializar Intersection Observer para animaciones al hacer scroll
    initScrollAnimations();

    // Inicializar el carrusel de testimonios
    initTestimonialSlider();
}

// Three.js - Animaciones decorativas de fondo
function initThreeJS() {
    const canvas = document.querySelector('.three-canvas');
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true });

    renderer.setSize(window.innerWidth, window.innerHeight);

    // Crear partículas decorativas (estilo chispas o estrellas)
    const particlesGeometry = new THREE.BufferGeometry();
    const particlesCount = 1000;

    const posArray = new Float32Array(particlesCount * 3);
    const colorArray = new Float32Array(particlesCount * 3);

    for (let i = 0; i < particlesCount * 3; i++) {
        posArray[i] = (Math.random() - 0.5) * 10;
        // Colores rojos y naranjas (temática F1)
        colorArray[i] = Math.random() > 0.5 ? 0.9 : 0.6; // Rojos y naranjas
    }

    particlesGeometry.setAttribute('position', new THREE.BufferAttribute(posArray, 3));
    particlesGeometry.setAttribute('color', new THREE.BufferAttribute(colorArray, 3));

    const particlesMaterial = new THREE.PointsMaterial({
        size: 0.05,
        vertexColors: true,
        transparent: true,
        opacity: 0.8
    });

    const particlesMesh = new THREE.Points(particlesGeometry, particlesMaterial);
    scene.add(particlesMesh);

    camera.position.z = 5;

    // Animación
    function animate() {
        requestAnimationFrame(animate);

        particlesMesh.rotation.x += 0.0005;
        particlesMesh.rotation.y += 0.001;

        renderer.render(scene, camera);
    }



    // Ajustar en resize
    window.addEventListener('resize', () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
    });
}

// Inicializar eventos de la aplicación
function initEvents() {
    // Menu hamburguesa
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('navLinks');

    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('open');
        navLinks.classList.toggle('active');
    });

    // Cerrar menú al hacer clic en un enlace
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('open');
            navLinks.classList.remove('active');
        });
    });

    // Modal de formulario
    const modal = document.getElementById('formModal');
    const thankYouModal = document.getElementById('thankYouModal');
    const openModalButtons = document.querySelectorAll('.open-modal');
    const closeModalButton = document.getElementById('closeModal');
    const closeThankYouButton = document.getElementById('closeThankYou');
    const form = document.getElementById('ticketForm');
    const progressBar = document.getElementById('progressBar');

    // Abrir modal
    openModalButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            e.preventDefault();
            modal.classList.add('active');
            document.body.style.overflow = 'hidden';
        });
    });

    // Cerrar modal
    closeModalButton.addEventListener('click', () => {
        modal.classList.remove('active');
        document.body.style.overflow = 'auto';
        resetForm();
    });

    // Cerrar modal de agradecimiento
    closeThankYouButton.addEventListener('click', () => {
        thankYouModal.classList.remove('active');
        document.body.style.overflow = 'auto';
    });

    // Navegación entre pasos del formulario
    const nextStepButtons = document.querySelectorAll('.next-step');
    const prevStepButtons = document.querySelectorAll('.prev-step');

    nextStepButtons.forEach(button => {
        button.addEventListener('click', () => {
            if (validateStep(currentStep)) {
                goToStep(currentStep + 1);
            }
        });
    });

    prevStepButtons.forEach(button => {
        button.addEventListener('click', () => {
            goToStep(currentStep - 1);
        });
    });

    // Enviar formulario
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        if (validateStep(currentStep)) {
            // Simular envío exitoso
            setTimeout(() => {
                modal.classList.remove('active');
                thankYouModal.classList.add('active');

                // Aquí podríamos activar una animación más elaborada de fuegos artificiales
                // Por simplicidad, mostramos el modal de agradecimiento
            }, 1000);
        }
    });

    // Header scroll effect
    window.addEventListener('scroll', () => {
        const header = document.getElementById('header');
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });
}

// Validar paso actual del formulario
function validateStep(step) {
    let isValid = true;
    const currentStepElement = document.getElementById(`step${step}`);
    const inputs = currentStepElement.querySelectorAll('input[required], select[required]');

    inputs.forEach(input => {
        if (!input.value.trim()) {
            isValid = false;
            input.style.borderColor = 'var(--primary)';
        } else {
            input.style.borderColor = '';
        }
    });

    return isValid;
}

// Navegar entre pasos del formulario
function goToStep(step) {
    // Ocultar paso actual
    document.getElementById(`step${currentStep}`).classList.remove('active');

    // Mostrar nuevo paso
    document.getElementById(`step${step}`).classList.add('active');

    // Actualizar barra de progreso
    progressBar.style.width = `${(step / totalSteps) * 100}%`;

    // Actualizar paso actual
    currentStep = step;
}

// Resetear formulario
function resetForm() {
    document.getElementById('ticketForm').reset();
    goToStep(1);
    progressBar.style.width = '0%';
}

// Inicializar Intersection Observer para animaciones al hacer scroll
function initScrollAnimations() {
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    // Observar tarjetas de beneficios y precios
    document.querySelectorAll('.benefit-card, .pricing-card').forEach(card => {
        observer.observe(card);
    });
}

// Inicializar carrusel de testimonios
function initTestimonialSlider() {
    const track = document.getElementById('testimonialTrack');
    const slides = document.querySelectorAll('.testimonial-slide');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const slideWidth = slides[0].getBoundingClientRect().width;

    // Posicionar slides
    slides.forEach((slide, index) => {
        slide.style.left = `${slideWidth * index}px`;
    });

    // Mover al slide específico
    function moveToSlide(index) {
        track.style.transform = `translateX(-${slideWidth * index}px)`;
        currentTestimonial = index;
    }

    // Slide anterior
    prevBtn.addEventListener('click', () => {
        let newIndex = currentTestimonial - 1;
        if (newIndex < 0) newIndex = slides.length - 1;
        moveToSlide(newIndex);
    });

    // Slide siguiente
    nextBtn.addEventListener('click', () => {
        let newIndex = currentTestimonial + 1;
        if (newIndex >= slides.length) newIndex = 0;
        moveToSlide(newIndex);
    });

    // Auto slide cada 5 segundos
    setInterval(() => {
        let newIndex = currentTestimonial + 1;
        if (newIndex >= slides.length) newIndex = 0;
        moveToSlide(newIndex);
    }, 5000);
}