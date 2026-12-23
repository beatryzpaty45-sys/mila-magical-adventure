
const AudioManager = {

    musicEnabled: true,
    soundEnabled: true,

    musicVolume: 0.35,
    soundVolume: 0.65,

    audioContext: null,
    masterGain: null,
    musicGain: null,
    soundGain: null,

    musicTimer: null,
    musicStep: 0,

    initialized: false,

    init() {
        if (this.initialized) return;

        const AudioContextClass =
            window.AudioContext || window.webkitAudioContext;

        if (!AudioContextClass) {
            console.warn("Áudio não suportado neste navegador.");
            return;
        }

        this.audioContext = new AudioContextClass();

        this.masterGain = this.audioContext.createGain();
        this.musicGain = this.audioContext.createGain();
        this.soundGain = this.audioContext.createGain();

        this.musicGain.connect(this.masterGain);
        this.soundGain.connect(this.masterGain);
        this.masterGain.connect(this.audioContext.destination);

        this.musicGain.gain.value = this.musicVolume;
        this.soundGain.gain.value = this.soundVolume;

        this.initialized = true;
    },

    async unlock() {
        this.init();

        if (!this.audioContext) return;

        try {
            if (this.audioContext.state !== "running") {
                await this.audioContext.resume();
                console.log("Estado do áudio:", this.audioContext.state);
            }

            if (this.audioContext.state === "running") {
                const oscillator = this.audioContext.createOscillator();
                const gain = this.audioContext.createGain();

                gain.gain.setValueAtTime(
                    0.001,
                    this.audioContext.currentTime
                );

                oscillator.connect(gain);
                gain.connect(this.masterGain);

                oscillator.start();
                oscillator.stop(
                    this.audioContext.currentTime + 0.05
                );
            }

        } catch (error) {
            console.warn("Erro ao ativar áudio:", error);
        }
    },

    playTone(frequency, duration = 0.15, type = "sine", volume = 0.3) {
        if (!this.soundEnabled) return;

        this.init();

        if (!this.audioContext || this.audioContext.state !== "running") {
            return;
        }

        const oscillator = this.audioContext.createOscillator();
        const gain = this.audioContext.createGain();

        oscillator.type = type;
        oscillator.frequency.value = frequency;

        const now = this.audioContext.currentTime;

        gain.gain.setValueAtTime(volume, now);
        gain.gain.exponentialRampToValueAtTime(
            0.001,
            now + duration
        );

        oscillator.connect(gain);
        gain.connect(this.soundGain);

        oscillator.start(now);
        oscillator.stop(now + duration);
    },

    playSound(name) {
        if (!this.soundEnabled) return;

        const sounds = {
            start: [523, 659, 784],
            jump: [440, 660],
            collect: [660, 880, 1100],
            damage: [220, 160],
            victory: [523, 659, 784, 1047],
            defeat: [392, 330, 262],
            gameover: [392, 330, 262],
            click: [700],
            unlock: [523, 784, 1047]
        };

        const notes = sounds[name];

        if (!notes) return;

        notes.forEach((frequency, index) => {
            setTimeout(() => {
                this.playTone(frequency, 0.13, "sine", 0.22);
            }, index * 100);
        });
    },

    startMusic() {
        if (!this.musicEnabled) return;

        this.init();

        if (!this.audioContext || this.audioContext.state !== "running") {
            return;
        }

        this.stopMusic();

        const melody = [
            523, 659, 784, 659,
            587, 698, 880, 698,
            523, 659, 784, 1047,
            880, 784, 659, 523
        ];

        this.musicStep = 0;

        this.musicTimer = setInterval(() => {
            if (!this.musicEnabled) {
                this.stopMusic();
                return;
            }

            const frequency = melody[
                this.musicStep % melody.length
            ];

            this.playMusicNote(frequency);
            this.musicStep++;
        }, 350);
    },

    playMusicNote(frequency) {
        if (
            !this.audioContext ||
            !this.musicEnabled ||
            this.audioContext.state !== "running"
        ) return;

        const oscillator = this.audioContext.createOscillator();
        const gain = this.audioContext.createGain();

        oscillator.type = "sine";
        oscillator.frequency.value = frequency;

        const now = this.audioContext.currentTime;

        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.exponentialRampToValueAtTime(0.08, now + 0.04);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.3);

        oscillator.connect(gain);
        gain.connect(this.musicGain);

        oscillator.start(now);
        oscillator.stop(now + 0.32);
    },

    stopMusic() {
        if (this.musicTimer) {
            clearInterval(this.musicTimer);
            this.musicTimer = null;
        }
    },

    toggleMusic() {
        this.musicEnabled = !this.musicEnabled;

        if (this.musicEnabled) {
            this.startMusic();
        } else {
            this.stopMusic();
        }

        return this.musicEnabled;
    },

    toggleSound() {
        this.soundEnabled = !this.soundEnabled;
        return this.soundEnabled;
    },

    setMusicVolume(value) {
        this.musicVolume = Math.max(0, Math.min(1, value));

        if (this.musicGain) {
            this.musicGain.gain.value = this.musicVolume;
        }
    },

    setSoundVolume(value) {
        this.soundVolume = Math.max(0, Math.min(1, value));

        if (this.soundGain) {
            this.soundGain.gain.value = this.soundVolume;
        }
    }
};
