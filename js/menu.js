
const Menu = {
    startButton: null,
    menuScreen: null,

    init() {
        this.menuScreen = document.getElementById("menu-screen");
        this.startButton = document.getElementById("start-button");
        this.bindButtons();
    },

    bindButtons() {
        if (this.startButton) {
            this.startButton.addEventListener("click", async () => {
    await AudioManager.unlock();
    this.startGame();
});
        }

        const buttons = {
            "levels-button": () => GameInterface.showLevels(),
            "collection-button": () => GameInterface.showCollection(),
            "settings-button": () => GameInterface.showSettings()
        };

        Object.entries(buttons).forEach(([id, action]) => {
            const button = document.getElementById(id);
            if (button) {
                button.addEventListener("click", action);
            }
        });
    },

    startGame(levelIndex = 0) {
        if (typeof Game === "undefined") {
            console.error("O sistema do jogo ainda não foi carregado.");
            return;
        }

        Game.start(levelIndex);
    },

    show() {
        GameInterface.showMenu();
    }
};
