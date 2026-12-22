
const Game = {
    canvas: null,
    ctx: null,

    running: false,
    paused: false,
    animationId: null,

    cameraX: 0,
    currentLevel: 0,
    levelData: null,

    canvasWidth: 960,
    canvasHeight: 540,

    checkpointX: 80,
    checkpointY: 300,

    keys: {
        left: false,
        right: false
    },

    init() {
        this.canvas = document.getElementById("game-canvas");

        if (!this.canvas) {
            console.error("Canvas do jogo não encontrado.");
            return;
        }

        this.ctx = this.canvas.getContext("2d");

        this.resizeCanvas();
        this.bindControls();

        window.addEventListener("resize", () => {
            this.resizeCanvas();
        });

        window.addEventListener("blur", () => {
            this.releaseControls();
        });

        document.addEventListener("visibilitychange", () => {
            if (document.hidden) {
                this.releaseControls();
            }
        });
    },

    resizeCanvas() {
        if (!this.canvas) return;

        if (
            this.canvas.width !== this.canvasWidth ||
            this.canvas.height !== this.canvasHeight
        ) {
            this.canvas.width = this.canvasWidth;
            this.canvas.height = this.canvasHeight;
        }
    },

    async enterFullscreen() {
        const gameScreen = document.getElementById("game-screen");

        if (!gameScreen) return;

        try {
            if (!document.fullscreenElement) {
                await gameScreen.requestFullscreen();
            }
        } catch (error) {
            console.warn("Ecrã inteiro indisponível:", error);
        }

        try {
            if (screen.orientation?.lock) {
                await screen.orientation.lock("landscape");
            }
        } catch (error) {
            console.warn("Não foi possível bloquear a orientação.");
        }
    },

    bindControls() {
        window.addEventListener("keydown", event => {
            const key = event.key.toLowerCase();

            if (
                ["arrowleft", "arrowright", "arrowup", " "].includes(key)
            ) {
                event.preventDefault();
            }

            if (!this.running || this.paused) return;

            if (key === "arrowleft" || key === "a") {
                this.keys.left = true;
                Player.setControl("left", true);
            }

            if (key === "arrowright" || key === "d") {
                this.keys.right = true;
                Player.setControl("right", true);
            }

            if (
                key === "arrowup" ||
                key === " " ||
                key === "w"
            ) {
                this.jump();
            }
        });

        window.addEventListener("keyup", event => {
            const key = event.key.toLowerCase();

            if (key === "arrowleft" || key === "a") {
                this.keys.left = false;
                Player.setControl("left", false);
            }

            if (key === "arrowright" || key === "d") {
                this.keys.right = false;
                Player.setControl("right", false);
            }
        });

        this.bindTouchButton("left-button", "left");
        this.bindTouchButton("right-button", "right");

        const jumpButton = document.getElementById("jump-button");

        if (jumpButton) {
            jumpButton.addEventListener("pointerdown", event => {
                event.preventDefault();

                if (!this.running || this.paused) return;

                this.jump();
            });
        }
    },

    bindTouchButton(id, direction) {
        const button = document.getElementById(id);

        if (!button) return;

        button.addEventListener("pointerdown", event => {
            event.preventDefault();

            if (!this.running || this.paused) return;

            this.keys[direction] = true;
            Player.setControl(direction, true);

            if (button.setPointerCapture) {
                button.setPointerCapture(event.pointerId);
            }
        });

        const release = event => {
            if (
                event &&
                button.hasPointerCapture &&
                button.hasPointerCapture(event.pointerId)
            ) {
                button.releasePointerCapture(event.pointerId);
            }

            this.keys[direction] = false;
            Player.setControl(direction, false);
        };

        button.addEventListener("pointerup", release);
        button.addEventListener("pointercancel", release);
        button.addEventListener("lostpointercapture", release);
    },

    releaseControls() {
        this.keys.left = false;
        this.keys.right = false;

        if (typeof Player !== "undefined") {
            Player.setControl("left", false);
            Player.setControl("right", false);
        }
    },

    getStartingPosition() {
        const platforms = this.levelData?.platforms || [];
        const startX = 80;

        const platform = platforms.find(item => {
            return (
                startX + Player.width > item.x &&
                startX < item.x + item.width
            );
        });

        if (!platform) {
            return { x: startX, y: 300 };
        }

        return {
            x: Math.max(
                platform.x + 8,
                Math.min(
                    startX,
                    platform.x + platform.width - Player.width - 8
                )
            ),
            y: platform.y - Player.height
        };
    },

    start(levelIndex = 0) {
        if (!this.canvas) {
            this.init();
        }

        if (!this.canvas || !this.ctx) return;

        const audioUnlock = AudioManager.unlock();

        this.stop();

        this.currentLevel = levelIndex;

        // GUARDAR AUTOMATICAMENTE O NÍVEL ATUAL
        if (
            typeof GameInterface !== "undefined" &&
            typeof GameInterface.saveCurrentLevel === "function"
        ) {
            GameInterface.saveCurrentLevel(levelIndex);
        }

        this.cameraX = 0;
        this.paused = false;

        this.releaseControls();

        this.levelData = Levels.load(levelIndex);

        if (!this.levelData) {
            console.error("Não foi possível carregar o nível.");
            return;
        }

        Player.init(80, 300);

        const spawn = this.getStartingPosition();

        Player.x = spawn.x;
        Player.y = spawn.y;

        Player.velocityX = 0;
        Player.velocityY = 0;
        Player.onGround = false;

        this.checkpointX = spawn.x;
        this.checkpointY = spawn.y;

        this.running = true;

        GameInterface.hideMessage();
        GameInterface.showGame();

        this.resizeCanvas();
        GameInterface.updateHUD();

        audioUnlock.then(() => {
            if (this.running && !this.paused) {
                if (AudioManager.soundEnabled) {
                    AudioManager.playSound("start");
                }

                AudioManager.startMusic();
            }
        }).catch(error => {
            console.warn("Não foi possível iniciar o áudio:", error);
        });

        this.enterFullscreen();

        this.draw();
        this.loop();
    },

    stop() {
        this.running = false;
        this.paused = false;

        this.releaseControls();

        if (typeof Player !== "undefined") {
            Player.stopMovement();
        }

        if (this.animationId !== null) {
            cancelAnimationFrame(this.animationId);
            this.animationId = null;
        }
    },

    pause() {
        if (!this.running || this.paused) return;

        this.paused = true;
        this.releaseControls();

        if (this.animationId !== null) {
            cancelAnimationFrame(this.animationId);
            this.animationId = null;
        }
    },

    resume() {
        if (!this.running || !this.paused) return;

        this.paused = false;
        this.loop();
    },

    restart() {
        this.start(this.currentLevel);
    },

    jump() {
        if (!this.running || this.paused) return;

        if (Player.onGround) {
            Player.jump();
        }
    },

    loop() {
        if (!this.running || this.paused) return;

        this.update();

        if (!this.running || this.paused) return;

        this.draw();

        this.animationId = requestAnimationFrame(() => {
            this.loop();
        });
    },

    update() {
        if (!this.running || this.paused || !this.levelData) return;

        const previousBottom = Player.y + Player.height;

        Player.onGround = false;
        Player.update();

        this.resolveCollisions(previousBottom);

        Collectibles.update();
        Collectibles.checkCollisions(Player);

        if (!this.running) return;

        Enemies.update();
        Enemies.checkCollisions(Player, previousBottom);

        if (!this.running) return;

        Physics.keepInsideWorld(Player, this.levelData.worldWidth);

        this.updateCheckpoint();

        if (Player.y > this.canvasHeight + 80) {
            this.respawn();

            if (!this.running) return;
        }

        this.updateCamera();
        GameInterface.updateHUD();

        if (Player.lives <= 0) {
            this.gameOver();
            return;
        }

        if (Player.x >= this.levelData.worldWidth - 80) {
            this.completeLevel();
        }
    },

    resolveCollisions(previousBottom) {
        const platforms = this.levelData.platforms || [];

        for (const platform of platforms) {
            Physics.resolvePlatformCollision(
                Player,
                platform,
                previousBottom
            );
        }
    },

    updateCheckpoint() {
        if (!Player.onGround) return;

        const platforms = this.levelData.platforms || [];

        const currentPlatform = platforms.find(platform => {
            const playerBottom = Player.y + Player.height;

            const horizontalOverlap =
                Player.x + Player.width > platform.x &&
                Player.x < platform.x + platform.width;

            const touchingTop =
                Math.abs(playerBottom - platform.y) < 3;

            return horizontalOverlap && touchingTop;
        });

        if (!currentPlatform) return;

        const safeX = Math.max(
            currentPlatform.x + 8,
            Math.min(
                Player.x,
                currentPlatform.x +
                currentPlatform.width -
                Player.width -
                8
            )
        );

        this.checkpointX = safeX;
        this.checkpointY = currentPlatform.y - Player.height;
    },

    respawn() {
        Player.takeDamage();

        if (Player.lives <= 0) {
            this.gameOver();
            return;
        }

        Player.x = this.checkpointX;
        Player.y = this.checkpointY - 2;

        Player.velocityX = 0;
        Player.velocityY = 0;

        Player.onGround = false;
        Player.stopMovement();

        this.releaseControls();

        this.cameraX = Math.max(
            0,
            Math.min(
                Player.x - this.canvasWidth * 0.35,
                this.levelData.worldWidth - this.canvasWidth
            )
        );

        GameInterface.updateHUD();
    },

    updateCamera() {
        const target = Player.x - this.canvas.width * 0.35;

        this.cameraX += (target - this.cameraX) * 0.08;

        const maxCamera = Math.max(
            0,
            this.levelData.worldWidth - this.canvas.width
        );

        this.cameraX = Math.max(
            0,
            Math.min(this.cameraX, maxCamera)
        );
    },

    draw() {
        if (!this.ctx || !this.levelData) return;

        const ctx = this.ctx;

        ctx.clearRect(
            0,
            0,
            this.canvas.width,
            this.canvas.height
        );

        this.drawBackground();
        this.drawPlatforms();

        Collectibles.draw(ctx, this.cameraX);
        Enemies.draw(ctx, this.cameraX);
        Player.draw(ctx, this.cameraX);
    },

    drawBackground() {
        const ctx = this.ctx;
        const background = this.levelData.background;

        const gradient = ctx.createLinearGradient(
            0,
            0,
            0,
            this.canvas.height
        );

        gradient.addColorStop(0, background.sky);
        gradient.addColorStop(1, background.accent);

        ctx.fillStyle = gradient;

        ctx.fillRect(
            0,
            0,
            this.canvas.width,
            this.canvas.height
        );

        ctx.fillStyle = background.mountain;

        for (let i = 0; i < 7; i++) {
            const x =
                (i * 230 - this.cameraX * 0.25) %
                (this.canvas.width + 230);

            ctx.beginPath();
            ctx.arc(x, 350, 120, Math.PI, 0);
            ctx.fill();
        }

        this.drawDecorations();
    },

    drawDecorations() {
        const ctx = this.ctx;
        const levelName = this.levelData.name;
        const background = this.levelData.background;

        const start = Math.floor(this.cameraX / 180) - 1;
        const end = start + 9;

        const drawCircle = (x, y, radius, color) => {
            ctx.fillStyle = color;
            ctx.beginPath();
            ctx.arc(x, y, radius, 0, Math.PI * 2);
            ctx.fill();
        };

        const drawStar = (x, y, size, color) => {
            ctx.fillStyle = color;
            ctx.beginPath();

            for (let i = 0; i < 10; i++) {
                const radius = i % 2 === 0 ? size : size * 0.4;
                const angle = -Math.PI / 2 + i * Math.PI / 5;

                const px = x + Math.cos(angle) * radius;
                const py = y + Math.sin(angle) * radius;

                if (i === 0) ctx.moveTo(px, py);
                else ctx.lineTo(px, py);
            }

            ctx.closePath();
            ctx.fill();
        };

        const drawCloud = (x, y, scale = 1, color = "#ffffff") => {
            ctx.fillStyle = color;
            ctx.beginPath();
            ctx.arc(x, y, 18 * scale, 0, Math.PI * 2);
            ctx.arc(x + 20 * scale, y - 12 * scale, 23 * scale, 0, Math.PI * 2);
            ctx.arc(x + 43 * scale, y, 17 * scale, 0, Math.PI * 2);
            ctx.fill();
        };

        const drawCrystal = (x, y, color) => {
            ctx.fillStyle = color;
            ctx.beginPath();
            ctx.moveTo(x, y - 38);
            ctx.lineTo(x + 17, y);
            ctx.lineTo(x + 9, y + 32);
            ctx.lineTo(x - 9, y + 32);
            ctx.lineTo(x - 17, y);
            ctx.closePath();
            ctx.fill();

            ctx.fillStyle = "rgba(255,255,255,0.45)";
            ctx.beginPath();
            ctx.moveTo(x, y - 30);
            ctx.lineTo(x + 3, y + 20);
            ctx.lineTo(x - 9, y + 20);
            ctx.closePath();
            ctx.fill();
        };

        const drawTree = (x, y, color) => {
            ctx.fillStyle = "#795548";
            ctx.fillRect(x - 5, y, 10, 40);

            drawCircle(x, y - 12, 23, color);
            drawCircle(x - 15, y, 15, color);
            drawCircle(x + 15, y, 15, color);
        };

        const drawCandy = (x, y) => {
            ctx.save();
            ctx.translate(x, y);
            ctx.rotate(-0.3);

            ctx.fillStyle = "#ffffff";
            ctx.fillRect(-5, -17, 10, 34);

            ctx.fillStyle = "#ff75b5";
            ctx.fillRect(-5, -17, 10, 8);
            ctx.fillRect(-5, 0, 10, 8);

            drawCircle(0, -20, 12, "#ff8fc8");

            ctx.restore();
        };

        ctx.save();

        for (let i = start; i <= end; i++) {
            const worldX = i * 180 + 80;
            const x = worldX - this.cameraX * 0.65;
            const y = 390 + Math.sin(i * 2) * 15;

            if (x < -100 || x > this.canvas.width + 100) continue;

            if (levelName === "Floresta dos Cristais") {
                drawTree(x - 35, 355, "#69a99b");
                drawCrystal(x + 25, 370, "#80d9ed");
                drawCrystal(x + 65, 390, "#c5a5ff");
                drawCircle(x + 20, 300, 3, "#ffffff");
            }

            else if (levelName === "Montanhas de Algodão") {
                drawCloud(x, y, 1.3, "#ffffff");
                drawCloud(x + 65, y + 45, 0.8, "#f5eaff");
                drawStar(x + 35, 245, 7, "#fff4b8");
            }

            else if (levelName === "Vale das Cerejeiras") {
                drawTree(x, 355, "#e99cbd");
                drawCircle(x - 20, 320, 5, "#ffd5e8");
                drawCircle(x + 25, 335, 5, "#fff0f5");
                drawCircle(x + 10, 275, 3, "#ffffff");
            }

            else if (levelName === "Praia das Pérolas") {
                drawCloud(x, 105 + Math.sin(i) * 15, 0.8);
                drawCircle(x + 35, 245, 9, "#fff5d5");
                drawCircle(x + 35, 245, 4, "#ffffff");

                ctx.strokeStyle = "#ffffff";
                ctx.lineWidth = 3;
                ctx.beginPath();
                ctx.arc(x + 80, 410, 18, 0, Math.PI);
                ctx.stroke();
            }

            else if (levelName === "Bosque das Sombras") {
                drawTree(x, 360, "#42435f");
                drawTree(x + 45, 375, "#55516f");
                drawCircle(x + 20, 270, 8, "#e4d5ff");
                drawCircle(x + 20, 270, 4, "#ffffff");
            }

            else if (levelName === "Castelo de Doces") {
                drawCandy(x, 355);
                drawCandy(x + 65, 380);
                drawCircle(x + 35, 290, 12, "#ffb5d8");
                drawCircle(x + 35, 290, 5, "#ffffff");

                ctx.fillStyle = "#d78ac9";
                ctx.fillRect(x + 85, 335, 18, 55);
                ctx.fillStyle = "#f9c4e7";
                ctx.fillRect(x + 80, 325, 28, 12);
            }

            else if (levelName === "Deserto das Estrelas") {
                drawStar(x, 140 + (i % 3) * 35, 8, "#fff3ae");
                drawStar(x + 65, 205, 5, "#ffffff");

                ctx.fillStyle = "#e7b77d";
                ctx.beginPath();
                ctx.ellipse(x + 25, 430, 65, 18, 0, 0, Math.PI * 2);
                ctx.fill();
            }

            else if (levelName === "Reino Congelado") {
                drawCrystal(x, 365, "#d5f5ff");
                drawCrystal(x + 45, 390, "#9ed5f5");
                drawCircle(x + 25, 250, 4, "#ffffff");
                drawCircle(x + 70, 190, 3, "#ffffff");
            }

            else if (levelName === "Torre das Estrelas") {
                drawStar(x, 150, 10, "#fff2ad");
                drawStar(x + 55, 220, 6, "#ffffff");
                drawStar(x + 95, 110, 5, "#e6caff");
                drawCircle(x + 35, 310, 3, "#ffffff");
            }

            else if (levelName === "O Último Desafio") {
                drawStar(x, 130, 12, "#ffe8a6");
                drawStar(x + 55, 205, 8, "#ffffff");
                drawStar(x + 100, 110, 6, "#ffb5e5");
                drawCircle(x + 35, 285, 8, "#ffb5e5");
                drawCircle(x + 35, 285, 3, "#ffffff");
                drawCircle(x + 85, 350, 5, "#d7aaff");
            }

            else if (levelName === "Reino dos Unicórnios") {
                drawCloud(x, 350, 1.1, "#fffaff");
                drawStar(x + 25, 180, 13, "#fff1a8");
                drawStar(x + 75, 235, 8, "#ffffff");
                drawCircle(x + 35, 285, 13, "#e9c5ff");
                drawCircle(x + 55, 300, 9, "#ffb9df");
                drawCircle(x + 90, 160, 5, "#b8eaff");
            }

            else if (levelName === "Jardim das Borboletas") {
                drawTree(x, 355, "#75b88b");
                drawCircle(x + 35, 270, 8, "#ffb6d9");
                drawCircle(x + 50, 260, 8, "#ffb6d9");
                drawCircle(x + 80, 310, 7, "#fff0a8");
                drawCircle(x - 25, 240, 7, "#c8b4ff");
                drawStar(x + 70, 190, 5, "#ffffff");
            }

            else if (levelName === "Cidade dos Brinquedos") {
                ctx.fillStyle = "#ffb6cf";
                ctx.fillRect(x, 325, 45, 65);
                ctx.fillStyle = "#fff0a8";
                ctx.fillRect(x + 8, 340, 12, 12);
                ctx.fillRect(x + 27, 340, 12, 12);
                ctx.fillStyle = "#a9a0e8";
                ctx.fillRect(x + 60, 350, 35, 40);
                drawCircle(x + 77, 345, 15, "#ffffff");
                drawStar(x + 45, 250, 8, "#fff1a8");
            }

            else if (levelName === "Lago das Sereias") {
                drawCircle(x + 25, 330, 25, "#8de1e8");
                drawCircle(x + 25, 330, 15, "#b8f5ef");
                drawCircle(x + 70, 280, 6, "#ffffff");
                drawCircle(x + 90, 245, 4, "#ffffff");
                drawStar(x + 55, 170, 8, "#ffe9a8");
                drawCloud(x + 100, 120, 0.7);
            }

            else if (levelName === "Vulcão de Cristal") {
                ctx.fillStyle = "#9c657f";
                ctx.beginPath();
                ctx.moveTo(x - 30, 390);
                ctx.lineTo(x + 20, 290);
                ctx.lineTo(x + 75, 390);
                ctx.closePath();
                ctx.fill();
                drawCrystal(x + 20, 315, "#ff9dba");
                drawCircle(x + 65, 280, 7, "#ffcf8a");
                drawStar(x + 90, 190, 7, "#fff1a8");
            }

            else if (levelName === "Labirinto de Espelhos") {
                ctx.strokeStyle = "#b9d8ed";
                ctx.lineWidth = 5;
                ctx.strokeRect(x, 300, 35, 85);
                ctx.strokeRect(x + 55, 270, 35, 115);
                ctx.fillStyle = "rgba(255,255,255,0.45)";
                ctx.fillRect(x + 5, 305, 25, 75);
                ctx.fillRect(x + 60, 275, 25, 105);
                drawStar(x + 45, 220, 7, "#ffffff");
            }

            else if (levelName === "Floresta dos Cogumelos") {
                ctx.fillStyle = "#f4d8c8";
                ctx.fillRect(x + 15, 345, 15, 45);
                drawCircle(x + 22, 340, 27, "#ed8eaa");
                drawCircle(x + 12, 330, 4, "#ffffff");
                drawCircle(x + 32, 340, 4, "#ffffff");
                ctx.fillStyle = "#f4d8c8";
                ctx.fillRect(x + 65, 360, 12, 30);
                drawCircle(x + 71, 355, 19, "#b9a2e8");
            }

            else if (levelName === "Reino dos Doces Gelados") {
                drawCandy(x, 350);
                drawCircle(x + 50, 350, 22, "#bcecff");
                drawCircle(x + 50, 350, 12, "#ffffff");
                drawStar(x + 75, 230, 9, "#fff1a8");
                drawCloud(x + 95, 130, 0.7, "#ffffff");
            }

            else if (levelName === "Céu dos Balões") {
                drawCloud(x, 350, 1, "#ffffff");
                drawCircle(x + 35, 180, 17, "#ffabc9");
                drawCircle(x + 75, 230, 15, "#b8a5f5");
                drawCircle(x + 110, 150, 18, "#ffe49e");

                ctx.strokeStyle = "#ffffff";
                ctx.lineWidth = 2;
                ctx.beginPath();
                ctx.moveTo(x + 35, 197);
                ctx.lineTo(x + 35, 230);
                ctx.moveTo(x + 75, 245);
                ctx.lineTo(x + 75, 275);
                ctx.stroke();
            }

            else if (levelName === "Gruta dos Diamantes") {
                drawCrystal(x, 370, "#8ee5f0");
                drawCrystal(x + 45, 390, "#c5a5ff");
                drawCrystal(x + 85, 365, "#ffb6dc");
                drawStar(x + 30, 220, 7, "#ffffff");
                drawCircle(x + 75, 260, 5, "#fff1a8");
            }

            else if (levelName === "Ilha dos Dragões") {
                ctx.fillStyle = "#78a98a";
                ctx.beginPath();
                ctx.ellipse(x + 35, 390, 65, 20, 0, 0, Math.PI * 2);
                ctx.fill();
                drawTree(x + 35, 355, "#559b78");
                drawCircle(x + 85, 270, 10, "#ffad91");
                drawStar(x + 100, 200, 8, "#ffe5a0");
            }

            else if (levelName === "Relógio Encantado") {
                drawCircle(x + 35, 300, 42, "#e8d5ff");
                drawCircle(x + 35, 300, 33, "#fff7e8");
                drawCircle(x + 35, 300, 4, "#a58acb");

                ctx.strokeStyle = "#a58acb";
                ctx.lineWidth = 4;
                ctx.beginPath();
                ctx.moveTo(x + 35, 300);
                ctx.lineTo(x + 35, 275);
                ctx.moveTo(x + 35, 300);
                ctx.lineTo(x + 55, 310);
                ctx.stroke();

                drawStar(x + 90, 190, 7, "#fff1a8");
            }

            else if (levelName === "Pântano Luminoso") {
                drawTree(x + 20, 365, "#557b70");
                drawCircle(x + 60, 300, 9, "#b6ffd8");
                drawCircle(x + 60, 300, 4, "#ffffff");
                drawCircle(x + 95, 250, 7, "#d5b5ff");
                drawCircle(x - 15, 220, 5, "#b6ffd8");
            }

            else if (levelName === "Palácio das Nuvens") {
                drawCloud(x, 350, 1.4, "#ffffff");
                drawCloud(x + 70, 385, 0.9, "#f5eaff");

                ctx.fillStyle = "#d6c1f5";
                ctx.fillRect(x + 35, 285, 12, 65);
                ctx.fillRect(x + 25, 275, 32, 12);

                drawStar(x + 90, 180, 8, "#fff1a8");
            }

            else if (levelName === "Mina das Estrelas") {
                drawCrystal(x, 370, "#a88be8");
                drawCrystal(x + 55, 385, "#f2c5ff");
                drawStar(x + 25, 220, 10, "#fff1a8");
                drawStar(x + 85, 180, 7, "#ffffff");
            }

            else if (levelName === "Dimensão Neon") {
                ctx.shadowBlur = 18;
                ctx.shadowColor = "#ff65d5";
                ctx.strokeStyle = "#ff65d5";
                ctx.lineWidth = 4;
                ctx.strokeRect(x, 300, 45, 45);

                ctx.shadowColor = "#71eaff";
                ctx.strokeStyle = "#71eaff";
                ctx.strokeRect(x + 60, 340, 35, 35);

                ctx.shadowBlur = 0;
                drawStar(x + 45, 220, 9, "#ffffff");
            }

            else if (levelName === "Ruínas da Lua") {
                ctx.fillStyle = "#77718f";
                ctx.fillRect(x, 335, 22, 55);
                ctx.fillRect(x + 35, 310, 22, 80);
                ctx.fillRect(x + 70, 350, 22, 40);

                drawCircle(x + 100, 150, 25, "#f4e9ff");
                drawCircle(x + 110, 140, 23, background.sky);
                drawStar(x + 35, 190, 6, "#ffffff");
            }

            else if (levelName === "Templo das Fadas") {
                drawTree(x, 365, "#83b994");
                drawStar(x + 30, 230, 11, "#fff1a8");
                drawStar(x + 75, 280, 7, "#ffffff");
                drawCircle(x + 55, 190, 8, "#ffc4e4");
                drawCircle(x + 90, 220, 6, "#cdbaff");
            }

            else if (levelName === "Portal do Caos") {
                ctx.strokeStyle = "#d6a4ff";
                ctx.lineWidth = 9;
                ctx.beginPath();
                ctx.ellipse(x + 40, 320, 28, 65, 0, 0, Math.PI * 2);
                ctx.stroke();

                ctx.strokeStyle = "#ff9ed8";
                ctx.lineWidth = 3;
                ctx.beginPath();
                ctx.ellipse(x + 40, 320, 17, 52, 0, 0, Math.PI * 2);
                ctx.stroke();

                drawStar(x + 90, 180, 10, "#ffffff");
                drawCircle(x - 5, 250, 5, "#b8eaff");
            }

            else if (levelName === "A Coroa Mágica") {
                drawStar(x + 35, 140, 14, "#fff0a8");
                drawStar(x + 80, 210, 9, "#ffffff");

                ctx.fillStyle = "#f5d477";
                ctx.beginPath();
                ctx.moveTo(x, 350);
                ctx.lineTo(x + 10, 300);
                ctx.lineTo(x + 30, 325);
                ctx.lineTo(x + 50, 285);
                ctx.lineTo(x + 70, 325);
                ctx.lineTo(x + 90, 300);
                ctx.lineTo(x + 100, 350);
                ctx.closePath();
                ctx.fill();

                drawCircle(x + 50, 340, 5, "#ff8fc8");
            }

            else {
                drawStar(
                    x,
                    90 + (i * 37) % 190,
                    4,
                    "rgba(255,255,255,0.8)"
                );
            }
        }

        ctx.restore();
    },

    drawPlatforms() {
        const ctx = this.ctx;
        const platforms = this.levelData.platforms || [];
        const levelName = this.levelData.name;

        const styles = {
            "Floresta dos Cristais": {
                top: "#b8f1e7",
                detail: "#76cfc8",
                edge: "#579c9b"
            },
            "Montanhas de Algodão": {
                top: "#ffffff",
                detail: "#eadcff",
                edge: "#c5a9df"
            },
            "Vale das Cerejeiras": {
                top: "#ffd6e8",
                detail: "#f29cbd",
                edge: "#d77da8"
            },
            "Praia das Pérolas": {
                top: "#fff1c9",
                detail: "#f4d18c",
                edge: "#d4a967"
            },
            "Bosque das Sombras": {
                top: "#77718f",
                detail: "#b9a2d9",
                edge: "#48435f"
            },
            "Castelo de Doces": {
                top: "#ffd0ed",
                detail: "#ff91c9",
                edge: "#d779b0"
            },
            "Deserto das Estrelas": {
                top: "#f6d29b",
                detail: "#e5aa6b",
                edge: "#bd8151"
            },
            "Reino Congelado": {
                top: "#e7faff",
                detail: "#a5e3f7",
                edge: "#79b9d8"
            },
            "Torre das Estrelas": {
                top: "#d9c4ff",
                detail: "#a98ae8",
                edge: "#7960b7"
            },
            "O Último Desafio": {
                top: "#e8c5ff",
                detail: "#ff9ed8",
                edge: "#a66cc7"
            },

            "Reino dos Unicórnios": {
                top: "#f5d7ff",
                detail: "#ffb6dc",
                edge: "#b98bd8"
            },
            "Jardim das Borboletas": {
                top: "#c9f0c9",
                detail: "#ffb6d9",
                edge: "#7bb88a"
            },
            "Cidade dos Brinquedos": {
                top: "#ffc4d8",
                detail: "#ffe59e",
                edge: "#c879a0"
            },
            "Lago das Sereias": {
                top: "#a8eee9",
                detail: "#d6ffff",
                edge: "#5baeb2"
            },
            "Vulcão de Cristal": {
                top: "#d69ab6",
                detail: "#ffbd91",
                edge: "#92536f"
            },
            "Labirinto de Espelhos": {
                top: "#c9e8ff",
                detail: "#ffffff",
                edge: "#779fc4"
            },
            "Floresta dos Cogumelos": {
                top: "#f5c2c9",
                detail: "#fff0d9",
                edge: "#b66d83"
            },
            "Reino dos Doces Gelados": {
                top: "#c8eaff",
                detail: "#ffffff",
                edge: "#83b5dc"
            },
            "Céu dos Balões": {
                top: "#d8d0ff",
                detail: "#ffcae5",
                edge: "#9b8bd5"
            },
            "Gruta dos Diamantes": {
                top: "#a8e7f2",
                detail: "#e8caff",
                edge: "#659db5"
            },
            "Ilha dos Dragões": {
                top: "#a9d6a0",
                detail: "#f3d0a1",
                edge: "#628d62"
            },
            "Relógio Encantado": {
                top: "#e8d8ff",
                detail: "#fff0b5",
                edge: "#a58acb"
            },
            "Pântano Luminoso": {
                top: "#a4c7a6",
                detail: "#c8ffd8",
                edge: "#587f69"
            },
            "Palácio das Nuvens": {
                top: "#ffffff",
                detail: "#e9d8ff",
                edge: "#b6a4d5"
            },
            "Mina das Estrelas": {
                top: "#cbb5f5",
                detail: "#fff0a8",
                edge: "#8970b8"
            },
            "Dimensão Neon": {
                top: "#9e8ce8",
                detail: "#ff8de0",
                edge: "#5d4baf"
            },
            "Ruínas da Lua": {
                top: "#aaa6c7",
                detail: "#e8ddff",
                edge: "#66617f"
            },
            "Templo das Fadas": {
                top: "#c5edce",
                detail: "#ffe2f2",
                edge: "#7fae8a"
            },
            "Portal do Caos": {
                top: "#c7a1ee",
                detail: "#ff9ed8",
                edge: "#8057b5"
            },
            "A Coroa Mágica": {
                top: "#f7df9d",
                detail: "#ffffff",
                edge: "#c49a52"
            }
        };

        const style = styles[levelName] || {
            top: this.levelData.background.accent,
            detail: "#ffffff",
            edge: this.levelData.background.ground
        };

        platforms.forEach(platform => {
            const x = platform.x - this.cameraX;
            const y = platform.y;

            if (
                x + platform.width < 0 ||
                x > this.canvas.width
            ) {
                return;
            }

            ctx.save();

            ctx.fillStyle = this.levelData.background.ground;

            ctx.beginPath();

            if (ctx.roundRect) {
                ctx.roundRect(
                    x,
                    y,
                    platform.width,
                    platform.height,
                    8
                );
            } else {
                ctx.rect(
                    x,
                    y,
                    platform.width,
                    platform.height
                );
            }

            ctx.fill();

            ctx.fillStyle = style.edge;

            ctx.fillRect(
                x + 3,
                y + platform.height - 5,
                Math.max(0, platform.width - 6),
                5
            );

            ctx.fillStyle = style.top;

            ctx.beginPath();

            if (ctx.roundRect) {
                ctx.roundRect(
                    x,
                    y,
                    platform.width,
                    9,
                    [8, 8, 2, 2]
                );
            } else {
                ctx.rect(x, y, platform.width, 9);
            }

            ctx.fill();

            ctx.fillStyle = style.detail;

            const detailY = y + 14;

            if (platform.width > 55 && platform.height > 15) {
                for (
                    let detailX = x + 16;
                    detailX < x + platform.width - 8;
                    detailX += 35
                ) {
                    ctx.beginPath();
                    ctx.arc(detailX, detailY, 2, 0, Math.PI * 2);
                    ctx.fill();
                }
            }

            ctx.fillStyle = "rgba(255,255,255,0.35)";

            ctx.fillRect(
                x + 8,
                y + 2,
                Math.max(0, platform.width - 16),
                2
            );

            ctx.restore();
        });
    },

    completeLevel() {
        if (!this.running) return;

        this.stop();
        AudioManager.stopMusic();

        if (AudioManager.soundEnabled) {
            AudioManager.playSound("victory");
        }

        GameInterface.showVictory(Collectibles.score);
    },

    gameOver() {
        if (!this.running) return;

        this.stop();
        AudioManager.stopMusic();

        if (AudioManager.soundEnabled) {
            AudioManager.playSound("gameover");
        }

        GameInterface.showGameOver();
    }
};
