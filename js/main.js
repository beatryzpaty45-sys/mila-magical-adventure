
document.addEventListener("DOMContentLoaded", () => {
    console.log("♡ MILA — A Magical Adventure ♡");

    try {
        // Inicializar o sistema de áudio
        AudioManager.init();

        // Inicializar o jogo
        Game.init();

        // Inicializar a interface
        GameInterface.init();

        // Inicializar o menu
        Menu.init();

        // Mostrar o menu inicial
        GameInterface.showMenu();

        console.log("Mila foi carregado com sucesso! 🎀");

    } catch (error) {
        console.error("Erro ao iniciar o Mila:", error);
    }
});
