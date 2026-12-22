
const Collectibles = {

    items: [],

    score: 0,
    giftsCollected: 0,

    types: {
        gift: {
            emoji: "🎁",
            points: 100
        },
        star: {
            emoji: "⭐",
            points: 50
        },
        bell: {
            emoji: "🔔",
            points: 75
        },
        candy: {
            emoji: "🍬",
            points: 25
        }
    },

    init() {
        this.items = [];
        this.score = 0;
        this.giftsCollected = 0;
    },

    create(type, x, y) {
        if (!this.types[type]) return;

        this.items.push({
            type,
            x,
            y,
            width: 30,
            height: 30,
            collected: false,
            animation: Math.random() * Math.PI * 2
        });
    },

    update() {
        this.items.forEach(item => {
            if (item.collected) return;

            item.animation += 0.06;
        });
    },

    checkCollisions(player) {
        if (!player) return;

        this.items.forEach(item => {
            if (item.collected) return;

            const collision = Physics.checkCollision(
                player.getBounds(),
                item
            );

            if (collision) {
                this.collect(item);
            }
        });
    },

    collect(item) {
        if (item.collected) return;

        item.collected = true;

        const information = this.types[item.type];

        this.score += information.points;

        if (item.type === "gift") {
            this.giftsCollected++;
        }

        if (typeof AudioManager !== "undefined") {
            AudioManager.playSound("collect");
        }

        if (typeof GameInterface !== "undefined") {
            GameInterface.updateStats();
        }
    },

    draw(ctx, cameraX = 0) {
        if (!ctx) return;

        this.items.forEach(item => {
            if (item.collected) return;

            const information = this.types[item.type];

            const bob = Math.sin(item.animation) * 5;

            const screenX = item.x - cameraX;

            ctx.save();

            ctx.font = "27px Arial";
            ctx.textAlign = "center";
            ctx.textBaseline = "middle";

            ctx.shadowColor = "rgba(255,255,255,0.8)";
            ctx.shadowBlur = 12;

            ctx.fillText(
                information.emoji,
                screenX + item.width / 2,
                item.y + item.height / 2 + bob
            );

            ctx.restore();
        });
    },

    getScore() {
        return this.score;
    },

    getGiftsCollected() {
        return this.giftsCollected;
    },

    getRemaining() {
        return this.items.filter(item => !item.collected).length;
    },

    clear() {
        this.items = [];
    }

};
