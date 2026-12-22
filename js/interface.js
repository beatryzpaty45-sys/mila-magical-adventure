
const GameInterface = {
    unlockedLevels: [0],
    completedLevels: [],
    savedLevel: 0,
    hasStarted: false,

    init() {
        this.loadProgress();
        this.renderLevels();
        this.updateHUD();
        this.bindButtons();
        this.loadSettings();
        this.updateContinueButton();
    },

    // PROGRESSO
    loadProgress() {
        try {
            const saved = localStorage.getItem("helloKittyProgress");

            if (saved) {
                const progress = JSON.parse(saved);

                if (Array.isArray(progress.unlockedLevels)) {
                    this.unlockedLevels = [...new Set(
                        progress.unlockedLevels.filter(index =>
                            Number.isInteger(index) &&
                            index >= 0 &&
                            index < Levels.getTotalLevels()
                        )
                    )];
                }

                if (Array.isArray(progress.completedLevels)) {
                    this.completedLevels = [...new Set(
                        progress.completedLevels.filter(index =>
                            Number.isInteger(index) &&
                            index >= 0 &&
                            index < Levels.getTotalLevels()
                        )
                    )];
                }

                if (
                    Number.isInteger(progress.savedLevel) &&
                    progress.savedLevel >= 0 &&
                    progress.savedLevel < Levels.getTotalLevels()
                ) {
                    this.savedLevel = progress.savedLevel;
                }

                this.hasStarted = progress.hasStarted === true;
            }
        } catch (error) {
            console.warn("Erro ao carregar progresso:", error);
        }

        if (!this.unlockedLevels.includes(0)) {
            this.unlockedLevels.unshift(0);
        }

        // O mundo secreto exige a conclusão dos quatro mundos sazonais.
        if (this.completedLevels.includes(3)) {
            if (!this.unlockedLevels.includes(4)) {
                this.unlockedLevels.push(4);
            }
        } else {
            this.unlockedLevels = this.unlockedLevels.filter(
                index => index !== 4
            );
        }

        if (!this.isLevelUnlocked(this.savedLevel)) {
            this.savedLevel = 0;
            this.hasStarted = false;
        }

        this.saveProgress();
    },

    saveProgress() {
        try {
            localStorage.setItem(
                "helloKittyProgress",
                JSON.stringify({
                    unlockedLevels: this.unlockedLevels,
                    completedLevels: this.completedLevels,
                    savedLevel: this.savedLevel,
                    hasStarted: this.hasStarted
                })
            );
        } catch (error) {
            console.warn("Erro ao guardar progresso:", error);
        }
    },

    // GUARDAR O NÍVEL ATUAL
    saveCurrentLevel(index) {
        if (
            !Number.isInteger(index) ||
            index < 0 ||
            index >= Levels.getTotalLevels() ||
            !this.isLevelUnlocked(index)
        ) {
            return;
        }

        this.savedLevel = index;
        this.hasStarted = true;

        this.saveProgress();
        this.updateContinueButton();
    },

    // CONTINUAR A AVENTURA
    continueAdventure() {
        if (!this.hasStarted) return;

        if (!this.isLevelUnlocked(this.savedLevel)) {
            this.savedLevel = 0;
            this.hasStarted = false;
            this.saveProgress();
            this.updateContinueButton();
            return;
        }

        Game.start(this.savedLevel);
    },

    updateContinueButton() {
        const button = document.getElementById("continue-button");

        if (!button) {
            console.error("Botão continuar não encontrado!");
            return;
        }

        const unlocked = this.isLevelUnlocked(this.savedLevel);
        const canContinue = this.hasStarted && unlocked;

        button.style.display = canContinue ? "inline-flex" : "none";
        button.style.visibility = "visible";
        button.style.opacity = "1";

        console.log("Estado do progresso:", {
            savedLevel: this.savedLevel,
            hasStarted: this.hasStarted,
            unlocked: unlocked,
            canContinue: canContinue
        });
    },

    isLevelUnlocked(index) {
        return this.unlockedLevels.includes(index);
    },

    unlockLevel(index) {
        if (
            Number.isInteger(index) &&
            index >= 0 &&
            index < Levels.getTotalLevels() &&
            !this.isLevelUnlocked(index)
        ) {
            this.unlockedLevels.push(index);
            this.saveProgress();
            this.renderLevels();
        }
    },

    completeCurrentLevel() {
        const completedIndex = Levels.currentLevel;
        const nextIndex = completedIndex + 1;

        if (!this.completedLevels.includes(completedIndex)) {
            this.completedLevels.push(completedIndex);
        }

        if (nextIndex < Levels.getTotalLevels()) {
            this.unlockLevel(nextIndex);

            this.savedLevel = nextIndex;
            this.hasStarted = true;
        } else {
            this.savedLevel = completedIndex;
            this.hasStarted = true;
        }

        this.saveProgress();
        this.updateContinueButton();
    },

    // SELEÇÃO DE NÍVEIS
    renderLevels() {
        const container = document.getElementById("levels-container");

        if (!container) return;

        container.innerHTML = "";

        const worldIcons = ["🌸", "🏖️", "🍂", "❄️", "💗"];

        Levels.data.forEach((level, index) => {
            const unlocked = this.isLevelUnlocked(index);

            const card = document.createElement("button");
            card.type = "button";
            card.className = "level-card";

            if (!unlocked) card.classList.add("locked");
            if (level.secret) card.classList.add("secret-level");

            card.disabled = !unlocked;

            const icon = document.createElement("span");
            icon.className = "level-icon";
            icon.textContent = worldIcons[index] || "✨";

            const title = document.createElement("h3");
            title.className = "level-title";
            title.textContent = level.name;

            const description = document.createElement("p");
            description.className = "level-description";
            description.textContent = level.description;

            const status = document.createElement("span");
            status.className = "level-status";

            if (unlocked) {
                status.textContent = "Jogar agora";
            } else if (level.secret) {
                status.textContent = "🔒 Completa os quatro mundos!";
            } else {
                status.textContent = "🔒 Completa o mundo anterior!";
            }

            card.append(icon, title, description, status);

            card.addEventListener("click", () => {
                if (!this.isLevelUnlocked(index)) return;

                Levels.select(index);
                Game.start(index);
            });

            container.appendChild(card);
        });
    },

    // SAIR DO MODO DE JOGO
    async leaveGameMode() {
        try {
            if (document.fullscreenElement) {
                await document.exitFullscreen();
            }
        } catch (error) {
            console.warn("Não foi possível sair do ecrã inteiro:", error);
        }

        try {
            if (
                screen.orientation &&
                typeof screen.orientation.unlock === "function"
            ) {
                screen.orientation.unlock();
            }
        } catch (error) {
            console.warn("Não foi possível desbloquear a orientação:", error);
        }
    },

    // MUDANÇA DE TELAS
    showScreen(screenId) {
        document.querySelectorAll(".screen").forEach(screen => {
            const isTarget = screen.id === screenId;

            screen.classList.toggle("active", isTarget);
            screen.classList.toggle("hidden", !isTarget);
        });
    },

    showGame() {
        this.hideMessage();
        this.showScreen("game-screen");
    },

    showMenu() {
        if (typeof Game !== "undefined" && Game.running) {
            Game.stop();
        }

        this.hideMessage();
        this.updateContinueButton();
        this.leaveGameMode();
        this.showScreen("menu-screen");
    },

    showLevels() {
        this.renderLevels();
        this.showScreen("levels-screen");
    },

    showCollection() {
        this.renderCollection();
        this.showScreen("collection-screen");
    },

    showSettings() {
        this.loadSettings();
        this.showScreen("settings-screen");
    },

    // HUD
    updateHUD(data = {}) {
        const score = document.getElementById("score-count");
        const lives = document.getElementById("lives-count");
        const gifts = document.getElementById("gifts-count");
        const currentLevel = document.getElementById("current-level");

        if (score) {
            score.textContent = data.score ??
                (typeof Collectibles !== "undefined"
                    ? Collectibles.score
                    : 0);
        }

        if (lives) {
            lives.textContent = data.lives ??
                (typeof Player !== "undefined"
                    ? Player.lives
                    : 3);
        }

        if (gifts) {
            gifts.textContent = data.gifts ??
                (typeof Collectibles !== "undefined"
                    ? Collectibles.giftsCollected
                    : 0);
        }

        if (currentLevel && typeof Levels !== "undefined") {
            const level = Levels.getCurrent();

            if (level) {
                currentLevel.textContent = level.name;
            }
        }
    },

    updateStats() {
        this.updateHUD();
    },

    // PAUSA E MENSAGENS
    showMessage(title, description) {
        const message = document.getElementById("game-message");
        const messageTitle = document.getElementById("game-message-title");
        const messageDescription = document.getElementById(
            "game-message-description"
        );

        if (messageTitle) {
            messageTitle.textContent = title;
        }

        if (messageDescription) {
            messageDescription.textContent = description;
        }

        if (message) {
            message.classList.remove("hidden");
            message.style.display = "flex";
        }
    },

    hideMessage() {
        const message = document.getElementById("game-message");

        if (message) {
            message.classList.add("hidden");
            message.style.display = "none";
        }
    },

    // VITÓRIA
    showVictory(finalScore = 0) {
        this.completeCurrentLevel();

        const scoreElement = document.getElementById("final-score");
        const nextButton = document.getElementById("next-level-button");

        if (scoreElement) {
            scoreElement.textContent = finalScore;
        }

        if (nextButton) {
            const nextIndex = Levels.currentLevel + 1;
            const hasNextLevel =
                nextIndex < Levels.getTotalLevels();

            const unlocked =
                hasNextLevel && this.isLevelUnlocked(nextIndex);

            nextButton.style.display = unlocked
                ? "inline-flex"
                : "none";
        }

        this.leaveGameMode();
        this.showScreen("victory-screen");
    },

    // FIM DE JOGO
    showGameOver() {
        this.leaveGameMode();
        this.showScreen("gameover-screen");
    },

    // COLEÇÃO
    renderCollection() {
        const container = document.getElementById("collection-items");
        const count = document.getElementById("collection-count");

        if (!container) return;

        const items = [
            { name: "Estrela", icon: "⭐" },
            { name: "Presente", icon: "🎁" },
            { name: "Sino", icon: "🔔" },
            { name: "Doce", icon: "🍬" },
            { name: "Laço", icon: "🎀" },
            { name: "Floco de neve", icon: "❄️" }
        ];

        container.innerHTML = "";

        items.forEach(item => {
            const element = document.createElement("div");
            element.className = "collection-item";

            const icon = document.createElement("span");
            icon.textContent = item.icon;

            const name = document.createElement("span");
            name.textContent = item.name;

            element.append(icon, name);
            container.appendChild(element);
        });

        if (count) {
            count.textContent = items.length;
        }
    },

    // CONFIGURAÇÕES
    loadSettings() {
        const musicToggle = document.getElementById("music-toggle");
        const soundToggle = document.getElementById("sound-toggle");
        const snowToggle = document.getElementById("snow-toggle");

        if (musicToggle) {
            musicToggle.textContent =
                AudioManager.musicEnabled ? "Ligada" : "Desligada";
        }

        if (soundToggle) {
            soundToggle.textContent =
                AudioManager.soundEnabled ? "Ligados" : "Desligados";
        }

        if (snowToggle) {
            snowToggle.textContent =
                document.body.classList.contains("no-snow")
                    ? "Desligada"
                    : "Ligada";
        }
    },

    // BOTÕES
    bindButtons() {
        const pauseButton = document.getElementById("pause-button");
        const resumeButton = document.getElementById("resume-button");
        const restartButton = document.getElementById("restart-button");
        const gameMenuButton = document.getElementById("game-menu-button");

        const nextLevelButton = document.getElementById("next-level-button");
        const victoryMenuButton = document.getElementById("victory-menu-button");
        const tryAgainButton = document.getElementById("try-again-button");
        const gameoverMenuButton = document.getElementById("gameover-menu-button");
        const continueButton = document.getElementById("continue-button");

        const musicToggle = document.getElementById("music-toggle");
        const soundToggle = document.getElementById("sound-toggle");
        const snowToggle = document.getElementById("snow-toggle");

        pauseButton?.addEventListener("click", () => {
            Game.pause();
            this.showMessage("Pausa", "A tua aventura está em pausa.");
        });

        resumeButton?.addEventListener("click", () => {
            this.hideMessage();
            Game.resume();
        });

        restartButton?.addEventListener("click", () => {
            this.hideMessage();
            Game.restart();
        });

        gameMenuButton?.addEventListener("click", () => {
            Game.stop();
            this.showMenu();
        });

        continueButton?.addEventListener("click", () => {
            this.continueAdventure();
        });

        nextLevelButton?.addEventListener("click", () => {
            const nextIndex = Levels.currentLevel + 1;

            if (
                nextIndex < Levels.getTotalLevels() &&
                this.isLevelUnlocked(nextIndex)
            ) {
                Game.start(nextIndex);
            }
        });

        victoryMenuButton?.addEventListener("click", () => {
            this.showMenu();
        });

        tryAgainButton?.addEventListener("click", () => {
            Game.restart();
        });

        gameoverMenuButton?.addEventListener("click", () => {
            Game.stop();
            this.showMenu();
        });

        // MÚSICA
        musicToggle?.addEventListener("click", async () => {
            await AudioManager.unlock();
            AudioManager.toggleMusic();
            this.loadSettings();
        });

        // EFEITOS SONOROS
        soundToggle?.addEventListener("click", async () => {
            await AudioManager.unlock();

            const enabled = AudioManager.toggleSound();

            if (enabled) {
                AudioManager.playSound("click");
            }

            this.loadSettings();
        });

        // NEVE
        snowToggle?.addEventListener("click", () => {
            document.body.classList.toggle("no-snow");
            this.loadSettings();
        });

        // BOTÕES DE VOLTAR
        document.querySelectorAll("[data-back]").forEach(button => {
            button.addEventListener("click", () => {
                this.showScreen(button.dataset.back);
            });
        });
    }
};
