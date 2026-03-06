// Configuration du canvas
const canvas = document.getElementById('tunnel3d');
const ctx = canvas.getContext('2d');

// Redimensionner le canvas
function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

// Paramètres du tunnel
let rotation = 0;
let time = 0;

// Créer les cercles du tunnel
function drawTunnel() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;
    const maxRadius = Math.max(canvas.width, canvas.height);

    // Dessiner plusieurs cercles pour créer l'effet de tunnel
    for (let i = 0; i < 20; i++) {
        const offset = (time + i * 50) % 1000;
        const radius = (offset / 1000) * maxRadius;
        const alpha = 1 - (offset / 1000);

        // Cercle principal
        ctx.save();
        ctx.translate(centerX, centerY);
        ctx.rotate(rotation + i * 0.1);

        // Gradient pour l'effet néon
        const gradient = ctx.createRadialGradient(0, 0, radius * 0.8, 0, 0, radius);
        gradient.addColorStop(0, `rgba(212, 175, 55, 0)`);
        gradient.addColorStop(0.5, `rgba(212, 175, 55, ${alpha * 0.3})`);
        gradient.addColorStop(1, `rgba(126, 200, 80, ${alpha * 0.5})`);

        ctx.strokeStyle = gradient;
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(0, 0, radius, 0, Math.PI * 2);
        ctx.stroke();

        // Lignes radiales
        const numLines = 12;
        for (let j = 0; j < numLines; j++) {
            const angle = (Math.PI * 2 * j) / numLines;
            ctx.strokeStyle = `rgba(212, 175, 55, ${alpha * 0.2})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(0, 0);
            ctx.lineTo(Math.cos(angle) * radius, Math.sin(angle) * radius);
            ctx.stroke();
        }

        ctx.restore();
    }

    // Dessiner des codes binaires aléatoires
    drawBinaryCode();

    // Dessiner des formes géométriques
    drawGeometricShapes();
}

// Codes binaires animés
function drawBinaryCode() {
    ctx.font = '14px monospace';
    const columns = Math.floor(canvas.width / 20);

    for (let i = 0; i < columns; i++) {
        if (Math.random() > 0.98) {
            const x = i * 20;
            const y = (time * 2) % canvas.height;
            const binary = Math.random() > 0.5 ? '1' : '0';
            const alpha = Math.random() * 0.5;

            ctx.fillStyle = `rgba(212, 175, 55, ${alpha})`;
            ctx.fillText(binary, x, y);
        }
    }
}

// Formes géométriques flottantes
const shapes = [];
for (let i = 0; i < 15; i++) {
    shapes.push({
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        size: Math.random() * 30 + 10,
        speedX: (Math.random() - 0.5) * 2,
        speedY: (Math.random() - 0.5) * 2,
        rotation: Math.random() * Math.PI * 2,
        rotationSpeed: (Math.random() - 0.5) * 0.05,
        type: Math.floor(Math.random() * 3)
    });
}

function drawGeometricShapes() {
    shapes.forEach(shape => {
        ctx.save();
        ctx.translate(shape.x, shape.y);
        ctx.rotate(shape.rotation);

        const gradient = ctx.createLinearGradient(-shape.size, -shape.size, shape.size, shape.size);
        gradient.addColorStop(0, 'rgba(212, 175, 55, 0.1)');
        gradient.addColorStop(1, 'rgba(126, 200, 80, 0.1)');

        ctx.strokeStyle = 'rgba(212, 175, 55, 0.3)';
        ctx.fillStyle = gradient;
        ctx.lineWidth = 2;

        // Dessiner différentes formes
        ctx.beginPath();
        if (shape.type === 0) {
            // Carré
            ctx.rect(-shape.size / 2, -shape.size / 2, shape.size, shape.size);
        } else if (shape.type === 1) {
            // Triangle
            ctx.moveTo(0, -shape.size / 2);
            ctx.lineTo(shape.size / 2, shape.size / 2);
            ctx.lineTo(-shape.size / 2, shape.size / 2);
            ctx.closePath();
        } else {
            // Hexagone
            for (let i = 0; i < 6; i++) {
                const angle = (Math.PI * 2 * i) / 6;
                const x = Math.cos(angle) * shape.size / 2;
                const y = Math.sin(angle) * shape.size / 2;
                if (i === 0) ctx.moveTo(x, y);
                else ctx.lineTo(x, y);
            }
            ctx.closePath();
        }
        ctx.fill();
        ctx.stroke();

        ctx.restore();

        // Mise à jour de la position
        shape.x += shape.speedX;
        shape.y += shape.speedY;
        shape.rotation += shape.rotationSpeed;

        // Rebond sur les bords
        if (shape.x < 0 || shape.x > canvas.width) shape.speedX *= -1;
        if (shape.y < 0 || shape.y > canvas.height) shape.speedY *= -1;
    });
}

// Animation
function animate() {
    drawTunnel();
    rotation += 0.005;
    time += 3;
    requestAnimationFrame(animate);
}

animate();