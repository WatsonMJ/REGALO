
const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");

const WIDTH = 960;
const HEIGHT = 540;

canvas.width = WIDTH;
canvas.height = HEIGHT;

const WORLD = {
    width: 1224,
    height: 800
};

// =====================================
// CONFIGURACIÓN
// =====================================

const CONFIG = {
    playerSpeed: 3,
    playerRadius: 13,
    cameraOffsetY: 45,
    animationSpeed: 12,
    interactionDistance: 105
};

// =====================================
// PROTAGONISTA
// =====================================

const player = {
    x: 420,
    y: 400,
    speed: CONFIG.playerSpeed,
    direction: "down",
    moving: false,
    width: 48,
    height: 64
};

// =====================================
// CÁMARA
// =====================================

const camera = {
    x: 0,
    y: 0
};

// =====================================
// IMÁGENES
// =====================================

function loadImage(src) {
    const image = new Image();
    image.src = src;
    return image;
}

const witchSprite = loadImage(
    "assets/characters/witch.png"
);

const mapImage = loadImage(
    "assets/maps/garden.png"
);

const objectImages = {};

const objectTypes = [
    "arbol",
    "arbusto",
    "arbusto2",
    "banca",
    "bancaconpajaro",
    "buzon",
    "carta",
    "corazondflores",
    "farola",
    "flor",
    "flores",
    "letrero",
    "piedra",
    "rocaspequenas",
    "trebol",
    "vallademadera",
    "vallademadera2"
];

for (const type of objectTypes) {
    objectImages[type] = loadImage(
        `assets/objects/${type}.png`
    );
}

// =====================================
// OBJETOS DEL MAPA
// =====================================

const objects = [

    // ÁRBOLES

    {
        type: "arbol",
        x: 0, y: 10,
        width: 190, height: 240,
        depthY: 235,
        collision: {
            x: 65, y: 180,
            width: 60, height: 55
        }
    },

    {
        type: "arbol",
        x: 1020, y: 5,
        width: 190, height: 240,
        depthY: 230,
        collision: {
            x: 65, y: 180,
            width: 60, height: 55
        }
    },

    {
        type: "arbol",
        x: 10, y: 405,
        width: 170, height: 215,
        depthY: 610,
        collision: {
            x: 55, y: 165,
            width: 60, height: 45
        }
    },

    {
        type: "arbol",
        x: 1110, y: 500,
        width: 150, height: 190,
        depthY: 680,
        collision: {
            x: 45, y: 145,
            width: 55, height: 40
        }
    },

    // ARBUSTOS

    {
        type: "arbusto",
        x: 155, y: 80,
        width: 100, height: 85,
        collision: {
            x: 10, y: 45,
            width: 80, height: 35
        }
    },

    {
        type: "arbusto2",
        x: 735, y: 225,
        width: 100, height: 85,
        collision: {
            x: 10, y: 45,
            width: 80, height: 35
        }
    },

    {
        type: "arbusto",
        x: 330, y: 575,
        width: 100, height: 85,
        collision: {
            x: 10, y: 45,
            width: 80, height: 35
        }
    },

    {
        type: "arbusto",
        x: 730, y: 585,
        width: 100, height: 85,
        collision: {
            x: 10, y: 45,
            width: 80, height: 35
        }
    },

    {
        type: "arbusto2",
        x: 320, y: 260,
        width: 100, height: 85,
        collision: {
            x: 10, y: 45,
            width: 80, height: 35
        }
    },

    // GRUPOS DE FLORES

    {
        type: "flores",
        x: 315, y: 140,
        width: 75, height: 65
    },

    {
        type: "flores",
        x: 375, y: 380,
        width: 75, height: 65
    },

    {
        type: "flores",
        x: 865, y: 360,
        width: 75, height: 65
    },

    {
        type: "flores",
        x: 820, y: 545,
        width: 75, height: 65
    },

    // FLORES INDIVIDUALES

    {
        type: "flor",
        x: 450, y: 120,
        width: 30, height: 30
    },

    {
        type: "flor",
        x: 780, y: 120,
        width: 30, height: 30
    },

    {
        type: "flor",
        x: 470, y: 500,
        width: 30, height: 30
    },

    {
        type: "flor",
        x: 900, y: 650,
        width: 30, height: 30
    },

    // TRÉBOL

    {
        type: "trebol",
        x: 680, y: 610,
        width: 45, height: 45
    },

    // FAROLAS

    {
        type: "farola",
        x: 360, y: 155,
        width: 45, height: 90,
        collision: {
            x: 10, y: 65,
            width: 25, height: 25
        }
    },

    {
        type: "farola",
        x: 885, y: 155,
        width: 45, height: 90,
        collision: {
            x: 10, y: 65,
            width: 25, height: 25
        }
    },

    // BANCAS

    {
        type: "banca",
        x: 265, y: 305,
        width: 110, height: 65,
        collision: {
            x: 7, y: 30,
            width: 95, height: 35
        }
    },

    {
        type: "bancaconpajaro",
        x: 930, y: 330,
        width: 110, height: 75,
        collision: {
            x: 7, y: 35,
            width: 95, height: 35
        }
    },

    // LETRERO

    {
        type: "letrero",
        x: 175, y: 275,
        width: 75, height: 90,
        collision: {
            x: 15, y: 55,
            width: 45, height: 30
        }
    },

    // BUZÓN

    {
        type: "buzon",
        x: 1060, y: 320,
        width: 65, height: 75,
        collision: {
            x: 12, y: 35,
            width: 40, height: 40
        }
    },

    // CORAZÓN CENTRAL

    {
        type: "corazondflores",
        x: 521,
        y: 345,
        width: 180,
        height: 120,
        depthY: 465,
        collision: {
            x: 15,
            y: 40,
            width: 150,
            height: 75
        }
    },

    // VALLAS

    {
        type: "vallademadera",
        x: 240, y: 590,
        width: 180, height: 65,
        collision: {
            x: 0, y: 15,
            width: 180, height: 40
        }
    },

    {
        type: "vallademadera2",
        x: 970, y: 585,
        width: 180, height: 65,
        collision: {
            x: 0, y: 15,
            width: 180, height: 40
        }
    },

    // ROCAS SUPERIORES

    {
        type: "piedra",
        x: 490, y: 75,
        width: 55, height: 45
    },

    {
        type: "piedra",
        x: 810, y: 75,
        width: 55, height: 45
    },

    // ROCAS INFERIORES

    {
        type: "piedra",
        x: 55, y: 685,
        width: 75, height: 65,
        collision: {
            x: 5, y: 20,
            width: 65, height: 40
        }
    },

    {
        type: "piedra",
        x: 980, y: 695,
        width: 75, height: 65,
        collision: {
            x: 5, y: 20,
            width: 65, height: 40
        }
    },

    // ROCAS PEQUEÑAS

    {
        type: "rocaspequenas",
        x: 255, y: 715,
        width: 75, height: 55
    }
];

// =====================================
// OBJETOS INTERACTIVOS
// =====================================

const letter = {
    x: 800,
    y: 560
};

let message = "";
let messageTitle = "";
let messageOpen = false;

let messagePages = [];
let currentMessagePage = 0;

let signRead = false;
let mailboxRead = false;
let letterRead = false;

const interactiveObjects = [

    {
        type: "letrero",
        x: 175,
        y: 275,
        width: 75,
        height: 90,

        messageTitle: "Bienvenido a Love World",

        message: "Quería regalarte esto,ya que no se me ocurria otra cosa y creo que de tantas veces que te digo que te amo no sabia que escribir en una carta asi que se me ocurrio esto espero que te guste. sigue explorando."
    },

    {
        type: "buzon",
        x: 1060,
        y: 320,
        width: 65,
        height: 75,

        messageTitle: "El buzón",

        message: "Eres lo mejor que me pudo haber pasado este año, y no se si te lo digo lo suficiente pero te amo, te adoro, te quiero, me enamoras cada dia más y más"
    },

    {
        type: "carta",
        x: letter.x - 20,
        y: letter.y - 20,
        width: 40,
        height: 40,

        messageTitle: "Una carta especial",

        message: "El dia que empezamos a ser novios estaba muy cardeaco pero a la vez feliz es algo loco xd y poco a poco me diste la confianza y me encanta hablar contigo, escucharte, ver series juntos, que me digas lo mucho que me amas, compartir mis anecdotas pendejas contigo, si hablamos de algo importante o cualquier otra brutada siempre termino feliz y pensar que ya casi cumpliomos un mes no me lo creo jajaja pero aunque casi siempre peleamos es por que quien ama mas al otro y creo siempre empatamos. Se que no explique bien seguro pero no sabia como explicarte lo feliz que me haces y lo mucho que te amooooooooooooooooo"
    }
];

// =====================================
// DETECTAR OBJETO CERCANO
// =====================================

function getNearbyObject() {

    let nearestObject = null;
    let nearestDistance = Infinity;

    for (const object of interactiveObjects) {

        const closestX = Math.max(
            object.x,
            Math.min(player.x, object.x + object.width)
        );

        const closestY = Math.max(
            object.y,
            Math.min(player.y, object.y + object.height)
        );

        const distance = Math.hypot(
            player.x - closestX,
            player.y - closestY
        );

        if (
            distance <= CONFIG.interactionDistance &&
            distance < nearestDistance
        ) {
            nearestDistance = distance;
            nearestObject = object;
        }
    }

    return nearestObject;
}

// =====================================
// ANIMACIÓN
// =====================================

let witchFrame = 0;
let witchTimer = 0;

function updateAnimation() {

    if (player.moving) {

        witchTimer++;

        if (witchTimer >= CONFIG.animationSpeed) {
            witchFrame = (witchFrame + 1) % 5;
            witchTimer = 0;
        }

    } else {
        witchFrame = 0;
        witchTimer = 0;
    }
}

// =====================================
// CONTROLES
// =====================================

const keys = {};

window.addEventListener("keydown", (e) => {

    const key = e.key.toLowerCase();

    if ([
        "arrowup",
        "arrowdown",
        "arrowleft",
        "arrowright",
        " "
    ].includes(key)) {
        e.preventDefault();
    }

    // CONTROLES CUANDO EL MENSAJE ESTÁ ABIERTO

    if (messageOpen) {

        if (key === "escape") {
            closeMessage();
            return;
        }

        if (key === "e" || key === " ") {

            if (!keys[key]) {

                if (currentMessagePage < messagePages.length - 1) {
                    currentMessagePage++;
                } else {
                    closeMessage();
                }
            }

            keys[key] = true;
            return;
        }

        return;
    }

    // INTERACCIÓN

    if (key === "e") {

        if (!keys["e"]) {
            interact();
        }

        keys["e"] = true;
        return;
    }

    keys[key] = true;
});

window.addEventListener("keyup", (e) => {
    keys[e.key.toLowerCase()] = false;
});

window.addEventListener("blur", () => {

    for (const key in keys) {
        keys[key] = false;
    }
});

// =====================================
// INTERACCIÓN
// =====================================

function interact() {

    if (messageOpen) return;

    const object = getNearbyObject();

    if (!object) return;

    openMessage(
        object.messageTitle,
        object.message
    );

    if (object.type === "letrero") {
        signRead = true;
    }

    if (object.type === "buzon") {
        mailboxRead = true;
    }

    if (object.type === "carta") {
        letterRead = true;
    }
}

// =====================================
// CREAR PÁGINAS DEL MENSAJE
// =====================================

function createMessagePages(text) {

    const maxWidth = 620;
    const maxLines = 3;

    ctx.font = "17px Arial";

    const words = text.split(/\s+/);
    const lines = [];

    let line = "";

    for (const word of words) {

        const testLine = line
            ? line + " " + word
            : word;

        if (
            ctx.measureText(testLine).width > maxWidth &&
            line !== ""
        ) {
            lines.push(line);
            line = word;
        } else {
            line = testLine;
        }
    }

    if (line) {
        lines.push(line);
    }

    const pages = [];

    for (let i = 0; i < lines.length; i += maxLines) {
        pages.push(lines.slice(i, i + maxLines));
    }

    return pages;
}

// =====================================
// ABRIR MENSAJE
// =====================================

function openMessage(title, text) {

    messageTitle = title;
    message = text;
    messageOpen = true;

    currentMessagePage = 0;
    messagePages = createMessagePages(text);

    for (const key in keys) {
        keys[key] = false;
    }

    player.moving = false;
    updateAnimation();
}

// =====================================
// CERRAR MENSAJE
// =====================================

function closeMessage() {

    messageOpen = false;
    message = "";
    messageTitle = "";

    messagePages = [];
    currentMessagePage = 0;

    for (const key in keys) {
        keys[key] = false;
    }
}

// =====================================
// CERRAR MENSAJE CON CLIC
// =====================================

canvas.addEventListener("click", (e) => {

    if (!messageOpen) return;

    const rect = canvas.getBoundingClientRect();

    const mouseX =
        (e.clientX - rect.left) *
        (canvas.width / rect.width);

    const mouseY =
        (e.clientY - rect.top) *
        (canvas.height / rect.height);

    const closeX = 140 + 680 - 48;
    const closeY = 350 + 12;

    if (
        mouseX >= closeX &&
        mouseX <= closeX + 32 &&
        mouseY >= closeY &&
        mouseY <= closeY + 32
    ) {
        closeMessage();
    }
});

// =====================================
// COLISIONES
// =====================================

function checkCollision(x, y) {

    const radius = CONFIG.playerRadius;

    for (const object of objects) {

        if (!object.collision) continue;

        const col = object.collision;

        const left = object.x + col.x;
        const top = object.y + col.y;
        const right = left + col.width;
        const bottom = top + col.height;

        const closestX = Math.max(
            left,
            Math.min(x, right)
        );

        const closestY = Math.max(
            top,
            Math.min(y, bottom)
        );

        const distanceX = x - closestX;
        const distanceY = y - closestY;

        if (
            distanceX * distanceX +
            distanceY * distanceY <
            radius * radius
        ) {
            return true;
        }
    }

    return false;
}

// =====================================
// MOVIMIENTO
// =====================================

function updatePlayer() {

    if (messageOpen) {
        player.moving = false;
        return;
    }

    let dx = 0;
    let dy = 0;

    if (keys["w"] || keys["arrowup"]) dy--;
    if (keys["s"] || keys["arrowdown"]) dy++;
    if (keys["a"] || keys["arrowleft"]) dx--;
    if (keys["d"] || keys["arrowright"]) dx++;

    if (dx < 0) player.direction = "left";
    else if (dx > 0) player.direction = "right";
    else if (dy < 0) player.direction = "up";
    else if (dy > 0) player.direction = "down";

    const length = Math.hypot(dx, dy);

    if (length > 0) {
        dx /= length;
        dy /= length;
    }

    const moveX = dx * player.speed;
    const moveY = dy * player.speed;

    let movedX = false;
    let movedY = false;

    // MOVIMIENTO HORIZONTAL

    const nextX = player.x + moveX;

    if (
        nextX >= CONFIG.playerRadius &&
        nextX <= WORLD.width - CONFIG.playerRadius &&
        !checkCollision(nextX, player.y)
    ) {
        player.x = nextX;
        movedX = moveX !== 0;
    }

    // MOVIMIENTO VERTICAL

    const nextY = player.y + moveY;

    if (
        nextY >= CONFIG.playerRadius &&
        nextY <= WORLD.height - CONFIG.playerRadius &&
        !checkCollision(player.x, nextY)
    ) {
        player.y = nextY;
        movedY = moveY !== 0;
    }

    player.moving = movedX || movedY;

    updateAnimation();
}

// =====================================
// CÁMARA
// =====================================

function updateCamera() {

    camera.x = player.x - WIDTH / 2;

    camera.y =
        player.y -
        HEIGHT / 2 -
        CONFIG.cameraOffsetY;

    camera.x = Math.max(
        0,
        Math.min(WORLD.width - WIDTH, camera.x)
    );

    camera.y = Math.max(
        0,
        Math.min(WORLD.height - HEIGHT, camera.y)
    );
}

// =====================================
// DIBUJAR MAPA BASE
// =====================================

function drawWorld() {

    if (
        mapImage.complete &&
        mapImage.naturalWidth > 0
    ) {
        ctx.drawImage(
            mapImage,
            0,
            0,
            WORLD.width,
            WORLD.height
        );
    }
}

// =====================================
// DIBUJAR OBJETO
// =====================================

function drawObject(object) {

    const image = objectImages[object.type];

    if (
        !image ||
        !image.complete ||
        !image.naturalWidth
    ) {
        return;
    }

    ctx.drawImage(
        image,
        object.x,
        object.y,
        object.width,
        object.height
    );
}

// =====================================
// DIBUJAR BRUJITA
// =====================================

function drawWitch() {

    if (
        !witchSprite.complete ||
        !witchSprite.naturalWidth
    ) {
        return;
    }

    const frameWidth =
        witchSprite.naturalWidth / 5;

    const frameHeight =
        witchSprite.naturalHeight;

    ctx.save();

    if (player.direction === "left") {
        ctx.translate(player.x * 2, 0);
        ctx.scale(-1, 1);
    }

    ctx.drawImage(
        witchSprite,
        witchFrame * frameWidth,
        0,
        frameWidth,
        frameHeight,
        player.x - 24,
        player.y - 32,
        player.width,
        player.height
    );

    ctx.restore();
}

// =====================================
// DIBUJAR CARTA
// =====================================

function drawLetter() {

    const image = objectImages["carta"];

    if (
        image &&
        image.complete &&
        image.naturalWidth > 0
    ) {
        ctx.drawImage(
            image,
            letter.x - 20,
            letter.y - 20,
            40,
            40
        );
    } else {
        ctx.fillStyle = "#fff0dc";

        ctx.fillRect(
            letter.x - 13,
            letter.y - 20,
            26,
            19
        );
    }

    // INDICADOR DE LA CARTA

    ctx.fillStyle = "#42344f";

    ctx.fillRect(
        letter.x - 12,
        letter.y - 58,
        24,
        22
    );

    ctx.fillStyle = "#ffffff";
    ctx.font = "bold 16px Arial";
    ctx.textAlign = "center";

    ctx.fillText(
        "E",
        letter.x,
        letter.y - 42
    );
}

// =====================================
// PROFUNDIDAD
// =====================================

function drawObjectsWithDepth() {

    const drawList = [];

    for (const object of objects) {

        drawList.push({
            type: "object",
            y: object.depthY !== undefined
                ? object.depthY
                : object.y + object.height,
            object
        });
    }

    drawList.push({
        type: "player",
        y: player.y + 31
    });

    drawList.push({
        type: "letter",
        y: letter.y + 20
    });

    drawList.sort((a, b) => a.y - b.y);

    for (const item of drawList) {

        if (item.type === "object") {
            drawObject(item.object);
        }

        if (item.type === "player") {
            drawWitch();
        }

        if (item.type === "letter") {
            drawLetter();
        }
    }
}

// =====================================
// INTERFAZ PRINCIPAL
// =====================================

function drawHUD() {

    ctx.fillStyle = "rgba(48, 37, 58, 0.85)";
    ctx.fillRect(15, 15, 190, 42);

    ctx.fillStyle = "#ffe0ed";
    ctx.font = "bold 19px Arial";
    ctx.textAlign = "left";

    ctx.fillText(
        "MUNDO DE PEGGI",
        28,
        43
    );

    ctx.fillStyle = "rgba(48, 37, 58, 0.85)";
    ctx.fillRect(700, 490, 245, 35);

    ctx.fillStyle = "#ffffff";
    ctx.font = "14px Arial";

    ctx.fillText(
        "WASD / Flechas: Caminar",
        713,
        513
    );
}

// =====================================
// OBJETIVOS DEL JUEGO
// =====================================

function drawObjectives() {

    let objective = "";

    if (!signRead) {
        objective = "Objetivo: Busca el letrero";
    }
    else if (!mailboxRead) {
        objective = "Objetivo: Revisa el buzón";
    }
    else if (!letterRead) {
        objective = "Objetivo: Encuentra la carta";
    }
    else {
        objective = "¡Has descubierto el secreto!";
    }

    ctx.fillStyle = "rgba(48, 37, 58, 0.90)";

    ctx.fillRect(
        620,
        15,
        325,
        42
    );

    ctx.fillStyle = "#ffe0ed";
    ctx.font = "bold 15px Arial";
    ctx.textAlign = "center";

    ctx.fillText(
        objective,
        782,
        42
    );
}

// =====================================
// INDICADOR DE INTERACCIÓN
// =====================================

function drawInteractionPrompt() {

    if (messageOpen) return;

    const object = getNearbyObject();

    if (!object) return;

    const boxWidth = 190;
    const boxHeight = 38;

    const boxX = (WIDTH - boxWidth) / 2;
    const boxY = HEIGHT - 75;

    ctx.fillStyle = "rgba(48, 37, 58, 0.92)";

    ctx.fillRect(
        boxX,
        boxY,
        boxWidth,
        boxHeight
    );

    ctx.strokeStyle = "#f5bfd8";
    ctx.lineWidth = 2;

    ctx.strokeRect(
        boxX,
        boxY,
        boxWidth,
        boxHeight
    );

    ctx.fillStyle = "#ffffff";
    ctx.font = "bold 16px Arial";
    ctx.textAlign = "center";

    ctx.fillText(
        "E - INTERACTUAR",
        WIDTH / 2,
        boxY + 25
    );
}

// =====================================
// VENTANA DE MENSAJES
// =====================================

function drawMessage() {

    if (!messageOpen) return;

    const boxX = 140;
    const boxY = 350;
    const boxWidth = 680;
    const boxHeight = 150;

    // FONDO OSCURO

    ctx.fillStyle = "rgba(25, 20, 35, 0.75)";
    ctx.fillRect(0, 0, WIDTH, HEIGHT);

    // VENTANA

    ctx.fillStyle = "#493750";

    ctx.fillRect(
        boxX,
        boxY,
        boxWidth,
        boxHeight
    );

    // BORDE

    ctx.strokeStyle = "#f5bfd8";
    ctx.lineWidth = 4;

    ctx.strokeRect(
        boxX,
        boxY,
        boxWidth,
        boxHeight
    );

    // TÍTULO

    ctx.save();

    ctx.beginPath();

    ctx.rect(
        boxX + 20,
        boxY + 8,
        boxWidth - 85,
        42
    );

    ctx.clip();

    ctx.fillStyle = "#ffd9eb";
    ctx.font = "bold 24px Arial";
    ctx.textAlign = "left";

    ctx.fillText(
        messageTitle,
        boxX + 25,
        boxY + 40
    );

    ctx.restore();

    // BOTÓN X

    ctx.fillStyle = "#f5bfd8";

    ctx.fillRect(
        boxX + boxWidth - 48,
        boxY + 12,
        32,
        32
    );

    ctx.fillStyle = "#493750";
    ctx.font = "bold 22px Arial";
    ctx.textAlign = "center";

    ctx.fillText(
        "X",
        boxX + boxWidth - 32,
        boxY + 36
    );

    // TEXTO DEL MENSAJE

    ctx.save();

    ctx.beginPath();

    ctx.rect(
        boxX + 20,
        boxY + 58,
        boxWidth - 40,
        80
    );

    ctx.clip();

    ctx.fillStyle = "#ffffff";
    ctx.font = "17px Arial";
    ctx.textAlign = "left";

    const lines = messagePages[currentMessagePage] || [];

    let lineY = boxY + 78;

    for (const line of lines) {

        ctx.fillText(
            line,
            boxX + 25,
            lineY
        );

        lineY += 25;
    }

    ctx.restore();

    // NÚMERO DE PÁGINA

    ctx.fillStyle = "#e9c9dc";
    ctx.font = "12px Arial";
    ctx.textAlign = "center";

    ctx.fillText(
        `${currentMessagePage + 1} / ${messagePages.length}`,
        WIDTH / 2,
        boxY + boxHeight - 12
    );

    // INSTRUCCIONES

    ctx.fillStyle = "#f5bfd8";
    ctx.font = "13px Arial";
    ctx.textAlign = "right";

    if (currentMessagePage < messagePages.length - 1) {

        ctx.fillText(
            "E o ESPACIO para continuar",
            boxX + boxWidth - 20,
            boxY + boxHeight - 12
        );

    } else {

        ctx.fillText(
            "ESC para cerrar",
            boxX + boxWidth - 20,
            boxY + boxHeight - 12
        );
    }
}

// =====================================
// BUCLE PRINCIPAL
// =====================================

function gameLoop() {

    updatePlayer();
    updateCamera();

    ctx.clearRect(
        0,
        0,
        WIDTH,
        HEIGHT
    );

    ctx.save();

    ctx.translate(
        -camera.x,
        -camera.y
    );

    drawWorld();
    drawObjectsWithDepth();

    ctx.restore();

    drawHUD();
    drawObjectives();
    drawInteractionPrompt();
    drawMessage();

    requestAnimationFrame(gameLoop);
}

gameLoop();
