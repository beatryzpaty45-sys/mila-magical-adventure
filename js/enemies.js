
const Enemies = {

    items: [],
    particles: [],

    types: {
        snowman: { emoji: "⛄", width: 38, height: 45, speed: 1.2 },
        penguin: { emoji: "🐧", width: 35, height: 42, speed: 1.7 },
        crystal: { emoji: "💎", width: 38, height: 42, speed: 1.4 },
        cloud: { emoji: "☁️", width: 42, height: 38, speed: 1.1 },
        cherry: { emoji: "🌸", width: 38, height: 40, speed: 1.3 },
        crab: { emoji: "🦀", width: 42, height: 38, speed: 1.6 },
        shadow: { emoji: "👾", width: 40, height: 42, speed: 1.5 },
        candy: { emoji: "🍬", width: 38, height: 38, speed: 1.2 },
        cactus: { emoji: "🌵", width: 38, height: 45, speed: 1 },
        star: { emoji: "⭐", width: 38, height: 38, speed: 1.8 }
    },

    init() {
        this.items = [];
        this.particles = [];
    },

    create(type, x, y, minX, maxX) {
        const information = this.types[type];

        if (!information) return;

        this.items.push({
            type,
            x,
            y,
            width: information.width,
            height: information.height,
            speed: information.speed,
            direction: 1,
            minX: minX ?? x - 80,
            maxX: maxX ?? x + 80,
            animation: Math.random() * Math.PI * 2,
            alive: true
        });
    },

    createDefeatEffect(enemy) {
        const colors = [
            "#ffd76a",
            "#ff9ecb",
            "#ffffff",
            "#c9a5ff",
            "#ffb8d8"
        ];

        for (let i = 0; i < 12; i++) {
            const angle = (Math.PI * 2 * i) / 12;
            const speed = 1.5 + Math.random() * 2;

            this.particles.push({
                x: enemy.x + enemy.width / 2,
                y: enemy.y + enemy.height / 2,
                velocityX: Math.cos(angle) * speed,
                velocityY: Math.sin(angle) * speed - 1,
                size: 3 + Math.random() * 4,
                color: colors[Math.floor(Math.random() * colors.length)],
                life: 35,
                maxLife: 35,
                rotation: Math.random() * Math.PI,
                rotationSpeed: (Math.random() - 0.5) * 0.15
            });
        }
    },

    update() {
        this.items.forEach(enemy => {
            if (!enemy.alive) return;

            enemy.x += enemy.speed * enemy.direction;
            enemy.animation += 0.08;

            if (enemy.x >= enemy.maxX) {
                enemy.x = enemy.maxX;
                enemy.direction = -1;
            }

            if (enemy.x <= enemy.minX) {
                enemy.x = enemy.minX;
                enemy.direction = 1;
            }
        });

        this.particles.forEach(particle => {
            particle.x += particle.velocityX;
            particle.y += particle.velocityY;

            particle.velocityY += 0.08;
            particle.velocityX *= 0.98;

            particle.life--;
            particle.rotation += particle.rotationSpeed;
        });

        this.particles = this.particles.filter(
            particle => particle.life > 0
        );
    },

    checkCollisions(player, previousBottom) {
        if (!player) return;

        const playerBounds = player.getBounds();
        const playerBottom = player.y + player.height;

        this.items.forEach(enemy => {
            if (!enemy.alive) return;

            if (!Physics.checkCollision(playerBounds, enemy)) {
                return;
            }

            const horizontalOverlap =
                player.x + player.width > enemy.x &&
                player.x < enemy.x + enemy.width;

            const landedOnTop =
                horizontalOverlap &&
                player.velocityY > 0 &&
                previousBottom <= enemy.y + 8 &&
                playerBottom >= enemy.y;

            if (landedOnTop) {
                enemy.alive = false;

                this.createDefeatEffect(enemy);

                player.y = enemy.y - player.height;
                player.velocityY = -5.8;
                player.onGround = false;

                if (typeof AudioManager !== "undefined") {
                    AudioManager.playSound("collect");
                }

                return;
            }

            const damaged = player.takeDamage();

            if (
                damaged &&
                typeof GameInterface !== "undefined"
            ) {
                GameInterface.updateStats();
            }
        });
    },

    draw(ctx, cameraX = 0) {
        if (!ctx) return;

        // INIMIGOS
        this.items.forEach(enemy => {
            if (!enemy.alive) return;

            const information = this.types[enemy.type];

            if (!information) return;

            const bob = Math.sin(enemy.animation) * 3;
            const squash = 1 + Math.sin(enemy.animation * 2) * 0.035;

            const screenX = enemy.x - cameraX + enemy.width / 2;
            const screenY = enemy.y + enemy.height / 2 + bob;

            ctx.save();

            ctx.fillStyle = "rgba(70, 40, 80, 0.16)";
            ctx.beginPath();

            ctx.ellipse(
                screenX,
                enemy.y + enemy.height - 2,
                enemy.width * 0.38,
                4,
                0,
                0,
                Math.PI * 2
            );

            ctx.fill();

            ctx.translate(screenX, screenY);
            ctx.scale(enemy.direction * squash, 1 / squash);

            ctx.shadowColor = "rgba(255,255,255,0.55)";
            ctx.shadowBlur = 5;

            ctx.font = `${Math.max(30, enemy.height * 0.9)}px Arial`;
            ctx.textAlign = "center";
            ctx.textBaseline = "middle";

            ctx.fillText(information.emoji, 0, 0);

            ctx.restore();
        });

        // ESTRELINHAS DA DERROTA
        this.particles.forEach(particle => {
            const opacity = particle.life / particle.maxLife;

            ctx.save();

            ctx.globalAlpha = opacity;
            ctx.translate(
                particle.x - cameraX,
                particle.y
            );

            ctx.rotate(particle.rotation);

            ctx.fillStyle = particle.color;
            ctx.shadowColor = particle.color;
            ctx.shadowBlur = 8;

            ctx.beginPath();

            for (let i = 0; i < 10; i++) {
                const radius = i % 2 === 0
                    ? particle.size
                    : particle.size * 0.4;

                const angle = -Math.PI / 2 + i * Math.PI / 5;

                const x = Math.cos(angle) * radius;
                const y = Math.sin(angle) * radius;

                if (i === 0) {
                    ctx.moveTo(x, y);
                } else {
                    ctx.lineTo(x, y);
                }
            }

            ctx.closePath();
            ctx.fill();

            ctx.restore();
        });
    },

    clear() {
        this.items = [];
        this.particles = [];
    }

};
