// Three.js Brain Animation
function initBrain() {
    const container = document.getElementById('brain-container');
    if (!container) return;

    const scene = new THREE.Scene();
    // scene.background = new THREE.Color(0x0b1120); // Removed to show CSS background

    const camera = new THREE.PerspectiveCamera(60, container.clientWidth / container.clientHeight, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    // Main brain knot
    const geometry = new THREE.TorusKnotGeometry(1, 0.3, 200, 32);
    const material = new THREE.MeshPhongMaterial({
        color: 0x38bdf8,
        emissive: 0x0f1922,
        shininess: 30,
        transparent: true,
        opacity: 0.9
    });
    const brain = new THREE.Mesh(geometry, material);

    // Outer wireframe
    const wireframeGeo = new THREE.TorusKnotGeometry(1.05, 0.32, 200, 32);
    const wireframeMat = new THREE.MeshBasicMaterial({
        color: 0xa78bfa,
        wireframe: true,
        transparent: true,
        opacity: 0.2
    });
    const wireframe = new THREE.Mesh(wireframeGeo, wireframeMat);
    brain.add(wireframe);

    scene.add(brain);

    // Lighting
    const light1 = new THREE.PointLight(0x38bdf8, 1, 20);
    light1.position.set(3, 4, 5);
    scene.add(light1);

    const light2 = new THREE.PointLight(0xa78bfa, 0.8, 20);
    light2.position.set(-4, 2, 3);
    scene.add(light2);

    const ambientLight = new THREE.AmbientLight(0x404060);
    scene.add(ambientLight);

    // Particles background
    const particleCount = 2000;
    const particleGeo = new THREE.BufferGeometry();
    const particlePositions = new Float32Array(particleCount * 3);

    for (let i = 0; i < particleCount * 3; i += 3) {
        particlePositions[i] = (Math.random() - 0.5) * 30;
        particlePositions[i + 1] = (Math.random() - 0.5) * 30;
        particlePositions[i + 2] = (Math.random() - 0.5) * 30;
    }

    particleGeo.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));

    const particleMat = new THREE.PointsMaterial({
        color: 0x38bdf8,
        size: 0.05,
        transparent: true,
        opacity: 0.5
    });

    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    camera.position.set(2.5, 1.5, 4);
    camera.lookAt(0, 0, 0);

    // Animation
    function animate() {
        requestAnimationFrame(animate);

        brain.rotation.x += 0.002;
        brain.rotation.y += 0.005;

        particles.rotation.y += 0.0002;

        renderer.render(scene, camera);
    }

    animate();

    // Handle resize
    window.addEventListener('resize', () => {
        const width = container.clientWidth;
        const height = container.clientHeight;

        renderer.setSize(width, height);
        camera.aspect = width / height;
        camera.updateProjectionMatrix();
    });
}

// Mobile Navigation
function initMobileNav() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');

    if (!hamburger || !navMenu) return;

    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Close menu when clicking a link
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });
}

// Smooth Scrolling
function initSmoothScroll() {
    document.querySelectorAll('.nav-link, .btn.secondary[href="#contact"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            if (this.getAttribute('href').startsWith('#')) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });
}

// Scroll Reveal Animation
function initScrollReveal() {
    const reveals = document.querySelectorAll('.reveal');

    function checkReveal() {
        for (let i = 0; i < reveals.length; i++) {
            const windowHeight = window.innerHeight;
            const elementTop = reveals[i].getBoundingClientRect().top;
            const elementVisible = 150;

            if (elementTop < windowHeight - elementVisible) {
                reveals[i].classList.add('active');
            }
        }
    }

    window.addEventListener('scroll', checkReveal);
    checkReveal(); // Check on load
}

// Skill Bars Animation
function initSkillBars() {
    const skillItems = document.querySelectorAll('.skill-item');

    function checkSkills() {
        skillItems.forEach(item => {
            const rect = item.getBoundingClientRect();
            const isVisible = rect.top < window.innerHeight - 100;

            if (isVisible) {
                const level = item.getAttribute('data-level') || 75;
                item.style.setProperty('--level', `${level}%`);
            }
        });
    }

    window.addEventListener('scroll', checkSkills);
    checkSkills();
}


// Contact Form Handler
function initContactForm() {
    const form = document.getElementById('contactForm');

    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();

            // Get form data
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const message = document.getElementById('message').value;

            // Simple validation
            if (name && email && message) {
                alert(`Thank you ${name}! Your message has been sent. I'll get back to you soon.`);
                form.reset();
            } else {
                alert('Please fill in all fields.');
            }
        });
    }
}

// Active Navigation Highlight
function initActiveNav() {
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');

    window.addEventListener('scroll', () => {
        let current = '';
        const scrollPosition = window.scrollY + 100;

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionBottom = sectionTop + section.offsetHeight;

            if (scrollPosition >= sectionTop && scrollPosition < sectionBottom) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });
}

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    initBrain();
    initMobileNav();
    initSmoothScroll();
    initScrollReveal();
    initSkillBars();
    initContactForm();
    initActiveNav();
});

// Add CSS animations
const style = document.createElement('style');
style.textContent = `
    @keyframes skillFill {
        from { width: 0; }
        to { width: var(--level); }
    }

    @keyframes slideOut {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(100%); opacity: 0; }
    }

    .nav-link.active {
        color: var(--primary);
    }

    .nav-link.active::after {
        width: 100%;
    }

    .skill-item {
        position: relative;
    }

    .skill-item::after {
        content: '';
        position: absolute;
        bottom: -5px;
        left: 0;
        width: var(--level);
        height: 3px;
        background: linear-gradient(135deg, #38bdf8, #a78bfa);
        border-radius: 3px;
        animation: skillFill 1s ease-out forwards;
    }
`;
document.head.appendChild(style);