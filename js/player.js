
const Player = {

    x: 100,
    y: 100,

    width: 48,
    height: 58,

    velocityX: 0,
    velocityY: 0,

    speed: 4.2,
    jumpForce: 11,

    onGround: false,
    facing: 1,

    lives: 3,
    invulnerable: false,
    invulnerabilityTimer: 0,

    moving: false,
    animationFrame: 0,

    controls: {
        left: false,
        right: false
    },

    init(x = 100, y = 100) {
        this.x = x;
        this.y = y;

        this.velocityX = 0;
        this.velocityY = 0;

        this.onGround = false;
        this.facing = 1;

        this.moving = false;
        this.animationFrame = 0;

        this.lives = 3;
        this.invulnerable = false;
        this.invulnerabilityTimer = 0;

        this.controls.left = false;
        this.controls.right = false;
    },

    update() {
        this.updateMovement();
        this.updateAnimation();
        this.updateInvulnerability();
    },

    updateMovement() {
        this.velocityX = 0;

        if (this.controls.left) {
            this.velocityX = -this.speed;
            this.facing = -1;
        }

        if (this.controls.right) {
            this.velocityX = this.speed;
            this.facing = 1;
        }

        this.moving = this.velocityX !== 0;

        this.x += this.velocityX;
        this.y += this.velocityY;

        this.velocityY += 0.55;

        if (this.velocityY > 12) {
            this.velocityY = 12;
        }
    },

    updateAnimation() {
        if (this.moving) {
            this.animationFrame += 0.2;
        } else {
            this.animationFrame = 0;
        }
    },

    updateInvulnerability() {
        if (!this.invulnerable) return;

        this.invulnerabilityTimer--;

        if (this.invulnerabilityTimer <= 0) {
            this.invulnerable = false;
        }
    },

    jump() {
        if (!this.onGround) return;

        this.velocityY = -this.jumpForce;
        this.onGround = false;

        if (typeof AudioManager !== "undefined") {
            AudioManager.playSound("jump");
        }
    },

    setControl(direction, pressed) {
        if (direction === "left") {
            this.controls.left = pressed;
        }

        if (direction === "right") {
            this.controls.right = pressed;
        }
    },

    stopMovement() {
        this.controls.left = false;
        this.controls.right = false;
        this.moving = false;
    },

    takeDamage() {
        if (this.invulnerable) return false;

        this.lives--;

        this.invulnerable = true;
        this.invulnerabilityTimer = 100;

        if (typeof AudioManager !== "undefined") {
            AudioManager.playSound("damage");
        }

        return true;
    },

    isAlive() {
        return this.lives > 0;
    },

    getBounds() {
        return {
            x: this.x,
            y: this.y,
            width: this.width,
            height: this.height
        };
    },

    draw(ctx, cameraX = 0) {
        if (!ctx) return;

        if (
            this.invulnerable &&
            Math.floor(this.invulnerabilityTimer / 7) % 2 === 0
        ) {
            return;
        }

        ctx.save();

        ctx.translate(
            this.x - cameraX + this.width / 2,
            this.y + this.height / 2
        );

        ctx.scale(this.facing, 1);

        const bob = this.moving
            ? Math.sin(this.animationFrame) * 2
            : 0;

        ctx.translate(0, bob);

        // SOMBRA
        ctx.fillStyle = "rgba(90, 70, 90, 0.15)";
        ctx.beginPath();
        ctx.ellipse(0, 29, 19, 5, 0, 0, Math.PI * 2);
        ctx.fill();

        // ORELHAS
        ctx.fillStyle = "#ffffff";

        ctx.beginPath();
        ctx.moveTo(-17, -14);
        ctx.lineTo(-19, -31);
        ctx.lineTo(-5, -23);
        ctx.closePath();
        ctx.fill();

        ctx.beginPath();
        ctx.moveTo(5, -23);
        ctx.lineTo(19, -31);
        ctx.lineTo(17, -14);
        ctx.closePath();
        ctx.fill();

        // INTERIOR DAS ORELHAS
        ctx.fillStyle = "#f3a5c1";

        ctx.beginPath();
        ctx.moveTo(-15, -20);
        ctx.lineTo(-16, -27);
        ctx.lineTo(-8, -23);
        ctx.closePath();
        ctx.fill();

        ctx.beginPath();
        ctx.moveTo(8, -23);
        ctx.lineTo(16, -27);
        ctx.lineTo(15, -20);
        ctx.closePath();
        ctx.fill();

        // CABEÇA
        ctx.fillStyle = "#ffffff";
        ctx.strokeStyle = "#d9c6ce";
        ctx.lineWidth = 1.5;

        ctx.beginPath();
        ctx.ellipse(0, -8, 22, 21, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        // OLHOS
        ctx.fillStyle = "#51434b";

        ctx.beginPath();
        ctx.ellipse(-8, -9, 2, 4, 0, 0, Math.PI * 2);
        ctx.fill();

        ctx.beginPath();
        ctx.ellipse(8, -9, 2, 4, 0, 0, Math.PI * 2);
        ctx.fill();

        // NARIZ
        ctx.fillStyle = "#e9c34e";

        ctx.beginPath();
        ctx.ellipse(0, -3, 3, 2, 0, 0, Math.PI * 2);
        ctx.fill();

        // BIGODES
        ctx.strokeStyle = "#8b8185";
        ctx.lineWidth = 1;

        ctx.beginPath();
        ctx.moveTo(-15, -5);
        ctx.lineTo(-23, -8);
        ctx.moveTo(-15, -1);
        ctx.lineTo(-23, 0);
        ctx.moveTo(15, -5);
        ctx.lineTo(23, -8);
        ctx.moveTo(15, -1);
        ctx.lineTo(23, 0);
        ctx.stroke();

        // LAÇO VERMELHO
        ctx.fillStyle = "#e74f69";

        ctx.beginPath();
        ctx.ellipse(-11, -25, 7, 5, -0.5, 0, Math.PI * 2);
        ctx.fill();

        ctx.beginPath();
        ctx.ellipse(-2, -25, 7, 5, 0.5, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = "#f5c96b";
        ctx.beginPath();
        ctx.arc(-7, -25, 3, 0, Math.PI * 2);
        ctx.fill();

        // CORPO COM VESTIDO ROSA
        ctx.fillStyle = "#ee91b5";

        ctx.beginPath();
        ctx.moveTo(-13, 9);
        ctx.lineTo(13, 9);
        ctx.lineTo(19, 26);
        ctx.lineTo(-19, 26);
        ctx.closePath();
        ctx.fill();

        // GOLA
        ctx.fillStyle = "#ffffff";

        ctx.beginPath();
        ctx.moveTo(-7, 8);
        ctx.lineTo(0, 14);
        ctx.lineTo(7, 8);
        ctx.closePath();
        ctx.fill();

        // LAÇO DO VESTIDO
        ctx.fillStyle = "#ffffff";

        ctx.beginPath();
        ctx.arc(0, 19, 3, 0, Math.PI * 2);
        ctx.fill();

        // SAPATINHOS
        ctx.fillStyle = "#d94d65";

        ctx.beginPath();
        ctx.ellipse(-10, 28, 8, 4, 0, 0, Math.PI * 2);
        ctx.fill();

        ctx.beginPath();
        ctx.ellipse(10, 28, 8, 4, 0, 0, Math.PI * 2);
        ctx.fill();

        ctx.restore();
    }

};
