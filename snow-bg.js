(function () {
    var canvas = document.getElementById('snow-canvas');
    if (!canvas) return;
    var ctx = canvas.getContext('2d');
    var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    function resize() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    resize();
    window.addEventListener('resize', resize);

    var MAX_FLAKES = 110;
    var flakes = [];

    function spawnFlake(fromTop) {
        return {
            x: Math.random() * canvas.width,
            y: fromTop ? -10 - Math.random() * 40 : Math.random() * canvas.height,
            r: 1 + Math.random() * 2.6,
            speed: 0.4 + Math.random() * 1.1,
            drift: (Math.random() - 0.5) * 0.6,
            life: 0,
            maxLife: 600 + Math.random() * 500,
            sway: Math.random() * Math.PI * 2,
            swaySpeed: 0.01 + Math.random() * 0.02,
            alphaBase: 0.35 + Math.random() * 0.45
        };
    }

    for (var i = 0; i < MAX_FLAKES; i++) {
        flakes.push(spawnFlake(false));
    }

    function drawGlow() {
        var g = ctx.createRadialGradient(
            canvas.width * 0.5, canvas.height * 1.05, canvas.height * 0.05,
            canvas.width * 0.5, canvas.height * 1.05, canvas.height * 0.9
        );
        g.addColorStop(0, 'rgba(150, 200, 255, 0.16)');
        g.addColorStop(0.35, 'rgba(90, 140, 210, 0.08)');
        g.addColorStop(1, 'rgba(7, 10, 16, 0)');
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, canvas.width, canvas.height);
    }

    function drawFlakes() {
        for (var i = 0; i < flakes.length; i++) {
            var f = flakes[i];
            f.life++;
            f.sway += f.swaySpeed;
            var fade = Math.max(0, 1 - f.life / f.maxLife);
            var alpha = fade * f.alphaBase;

            ctx.beginPath();
            ctx.fillStyle = 'rgba(235, 245, 255, ' + alpha.toFixed(3) + ')';
            ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
            ctx.fill();

            f.y += f.speed;
            f.x += f.drift + Math.sin(f.sway) * 0.4;

            if (f.life > f.maxLife || f.y > canvas.height + 10) {
                flakes[i] = spawnFlake(true);
            }
        }
    }

    function frame() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        drawGlow();
        drawFlakes();
        requestAnimationFrame(frame);
    }

    if (reduced) {
        drawGlow();
    } else {
        requestAnimationFrame(frame);
    }
})();
