
const Physics = {

    gravity: 0.55,
    maxFallSpeed: 12,

    applyGravity(object) {
        if (!object || object.onGround) return;

        object.velocityY += this.gravity;

        if (object.velocityY > this.maxFallSpeed) {
            object.velocityY = this.maxFallSpeed;
        }

        object.y += object.velocityY;
    },

    moveHorizontal(object, direction, speed) {
        if (!object) return;

        object.x += direction * speed;
    },

    jump(object, force) {
        if (!object || !object.onGround) return false;

        object.velocityY = -force;
        object.onGround = false;

        return true;
    },

    checkCollision(a, b) {
        return (
            a.x < b.x + b.width &&
            a.x + a.width > b.x &&
            a.y < b.y + b.height &&
            a.y + a.height > b.y
        );
    },

    resolvePlatformCollision(player, platform, previousBottom) {
        if (!player || !platform) return false;

        const overlapsHorizontally =
            player.x + player.width > platform.x &&
            player.x < platform.x + platform.width;

        const crossedPlatform =
            previousBottom <= platform.y &&
            player.y + player.height >= platform.y;

        if (
            overlapsHorizontally &&
            crossedPlatform &&
            player.velocityY >= 0
        ) {
            player.y = platform.y - player.height;
            player.velocityY = 0;
            player.onGround = true;

            return true;
        }

        return false;
    },

    keepInsideWorld(object, worldWidth) {
        if (!object) return;

        if (object.x < 0) {
            object.x = 0;
        }

        if (object.x + object.width > worldWidth) {
            object.x = worldWidth - object.width;
        }
    },

    distance(a, b) {
        const centerAX = a.x + a.width / 2;
        const centerAY = a.y + a.height / 2;

        const centerBX = b.x + b.width / 2;
        const centerBY = b.y + b.height / 2;

        const dx = centerAX - centerBX;
        const dy = centerAY - centerBY;

        return Math.sqrt(dx * dx + dy * dy);
    }

};
