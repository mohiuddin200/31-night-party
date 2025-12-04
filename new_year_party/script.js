document.addEventListener('DOMContentLoaded', () => {
    // 1. Countdown Logic
    const countdownContainer = document.getElementById('countdown');

    // Set the date we're counting down to (Dec 31, 2024 23:59:59)
    // Note: In a real scenario, you might want to auto-detect the next upcoming New Year.
    const currentYear = new Date().getFullYear();
    const newYearDate = new Date(`January 1, ${currentYear + 1} 00:00:00`).getTime();

    function updateCountdown() {
        const now = new Date().getTime();
        const distance = newYearDate - now;

        if (distance < 0) {
            countdownContainer.innerHTML = "<h3>শুভ নববর্ষ! 🎉</h3>";
            return;
        }

        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);

        // Convert to Bangla digits if preferred, or keep English digits for clarity.
        // Let's keep English digits for now as they are universally understood,
        // or we can map them. Let's map them for extra polish.
        const toBanglaDigit = (num) => {
            return num.toString().replace(/\d/g, d => "০১২৩৪৫৬৭৮৯"[d]);
        };

        document.getElementById('days').innerText = toBanglaDigit(days < 10 ? '0' + days : days);
        document.getElementById('hours').innerText = toBanglaDigit(hours < 10 ? '0' + hours : hours);
        document.getElementById('minutes').innerText = toBanglaDigit(minutes < 10 ? '0' + minutes : minutes);
        document.getElementById('seconds').innerText = toBanglaDigit(seconds < 10 ? '0' + seconds : seconds);
    }

    setInterval(updateCountdown, 1000);
    updateCountdown();

    // 2. RSVP Form Logic
    const rsvpForm = document.getElementById('rsvpForm');
    const modal = document.getElementById('successModal');
    const closeBtn = document.querySelector('.close-btn');

    rsvpForm.addEventListener('submit', (e) => {
        e.preventDefault();

        // Simple validation visualization
        const name = document.getElementById('name').value;
        const phone = document.getElementById('phone').value;

        if(name && phone) {
            // Simulate API call
            console.log(`RSVP: Name=${name}, Phone=${phone}, Guests=${document.getElementById('guests').value}`);

            // Show success modal
            modal.style.display = 'flex';

            // Trigger extra fireworks
            launchRapidFireworks();

            // Reset form
            rsvpForm.reset();
        }
    });

    closeBtn.addEventListener('click', () => {
        modal.style.display = 'none';
    });

    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.style.display = 'none';
        }
    });

    // 3. Fireworks Animation (Canvas)
    const canvas = document.getElementById('fireworksCanvas');
    const ctx = canvas.getContext('2d');

    let canvasWidth = window.innerWidth;
    let canvasHeight = window.innerHeight;

    canvas.width = canvasWidth;
    canvas.height = canvasHeight;

    window.addEventListener('resize', () => {
        canvasWidth = window.innerWidth;
        canvasHeight = window.innerHeight;
        canvas.width = canvasWidth;
        canvas.height = canvasHeight;
    });

    class Particle {
        constructor(x, y, color) {
            this.x = x;
            this.y = y;
            this.color = color;
            this.radius = Math.random() * 2 + 1;
            this.velocity = {
                x: (Math.random() - 0.5) * 6,
                y: (Math.random() - 0.5) * 6
            };
            this.alpha = 1;
            this.friction = 0.95;
            this.gravity = 0.05;
        }

        draw() {
            ctx.save();
            ctx.globalAlpha = this.alpha;
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2, false);
            ctx.fillStyle = this.color;
            ctx.fill();
            ctx.restore();
        }

        update() {
            this.velocity.x *= this.friction;
            this.velocity.y *= this.friction;
            this.velocity.y += this.gravity;
            this.x += this.velocity.x;
            this.y += this.velocity.y;
            this.alpha -= 0.01;
        }
    }

    let particles = [];
    const colors = ['#ff0055', '#ffd700', '#00ffcc', '#ff4400', '#ffffff'];

    function createFirework(x, y) {
        const particleCount = 50;
        const color = colors[Math.floor(Math.random() * colors.length)];
        for (let i = 0; i < particleCount; i++) {
            particles.push(new Particle(x, y, color));
        }
    }

    function animate() {
        requestAnimationFrame(animate);
        ctx.fillStyle = 'rgba(10, 10, 26, 0.2)'; // Trail effect
        ctx.fillRect(0, 0, canvasWidth, canvasHeight);

        particles.forEach((particle, index) => {
            if (particle.alpha > 0) {
                particle.update();
                particle.draw();
            } else {
                particles.splice(index, 1);
            }
        });

        // Randomly launch fireworks occasionally
        if (Math.random() < 0.03) {
            createFirework(Math.random() * canvasWidth, Math.random() * canvasHeight / 2);
        }
    }

    function launchRapidFireworks() {
        let count = 0;
        const interval = setInterval(() => {
            createFirework(Math.random() * canvasWidth, Math.random() * canvasHeight / 2);
            count++;
            if(count > 10) clearInterval(interval);
        }, 200);
    }

    animate();
});
