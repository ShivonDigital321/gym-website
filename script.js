// Navbar Scroll Effect
const navbar = document.querySelector('.navbar');
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Mobile Menu Toggle
if (hamburger) {
    hamburger.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        hamburger.classList.toggle('active');
    });

    // Close menu when link is clicked
    const navItems = document.querySelectorAll('.nav-links a');
    navItems.forEach(item => {
        item.addEventListener('click', () => {
            navLinks.classList.remove('active');
            hamburger.classList.remove('active');
        });
    });
}

// Hero Canvas Image Sequence Player
const canvas = document.getElementById('hero-canvas');
if (canvas) {
    const ctx = canvas.getContext('2d');

    // Set canvas dimensions
    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();

    // The frames are named ezgif-frame-001.png through ezgif-frame-169.png
    const frameCount = 169;
    const images = [];
    const imagePath = (index) => {
        // format to 3 digits
        const idx = index.toString().padStart(3, '0');
        return `./hero_frames/ezgif-frame-${idx}.png`;
    };

    // Preload images
    let loadedImages = 0;
    for (let i = 1; i <= frameCount; i++) {
        const img = new Image();
        img.src = imagePath(i);
        img.onload = () => {
            loadedImages++;
            // Draw first frame immediately when it loads
            if (loadedImages === 1 && i === 1) {
                drawFrame(img);
            }
        };
        images.push(img);
    }

    let currentFrameIndex = 0;
    let fps = 24;
    let lastTime = 0;

    function drawFrame(img) {
        if (!img || !img.complete || img.naturalWidth === 0) return;

        // Cover aspect ratio
        const scale = Math.max(canvas.width / img.width, canvas.height / img.height);
        const x = (canvas.width / 2) - (img.width / 2) * scale;
        const y = (canvas.height / 2) - (img.height / 2) * scale;

        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(img, x, y, img.width * scale, img.height * scale);
    }

    function renderSequence(time) {
        if (loadedImages > 0) {
            if (time - lastTime > 1000 / fps) {
                // Next frame
                currentFrameIndex = (currentFrameIndex + 1) % frameCount;
                drawFrame(images[currentFrameIndex]);
                lastTime = time;
            }
        }
        requestAnimationFrame(renderSequence);
    }

    // Start playback
    requestAnimationFrame(renderSequence);
}

// Form Submission (Prevent Default for demo)
const contactForm = document.querySelector('.contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        alert('Thank you for reaching out! We will contact you soon.');
        contactForm.reset();
    });
}
