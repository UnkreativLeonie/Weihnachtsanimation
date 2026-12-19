// =====================================
// WEIHNACHTSPROJEKT
// Weihnachtsüberraschung
// =====================================

const canvas = document.getElementById("christmasCanvas");
const ctx = canvas.getContext("2d");

const startScreen = document.getElementById("startScreen");
const startButton = document.getElementById("startButton");

let width;
let height;
let scale;
let groundY;

let animationStarted = false;
let startTime = 0;
let time = 0;
let animationFrame;
let greetingPixels = null;


// =====================================
// ANIMATIONSPHASEN
// =====================================

// GESCHWINDIGKEIT UND DAUER DER SCHLITTENANIMATION
// Kleinere Werte = schnellere Animation
// Größere Werte = langsamere Animation
// Werte in Millisekunden -> 7000 = 7 sekunden

const phases = {

    arrival: 10000,   // Dauer des ersten Fluges
    landing: 8000,   // Dauer des Rückflugs zum Haus
    greeting: 3500   // Dauer der Schriftanimation

};

const totalFlightTime =
    phases.arrival +
    phases.landing;


// =====================================
// CANVAS AN GRÖSSE ANPASSEN
// =====================================


function resizeCanvas() {

    width = window.innerWidth;
    height = window.innerHeight;

    const pixelRatio = Math.min(
        window.devicePixelRatio || 1,
        2
    );

    canvas.width = Math.round(width * pixelRatio);
    canvas.height = Math.round(height * pixelRatio);

    canvas.style.width = width + "px";
    canvas.style.height = height + "px";

    ctx.setTransform(
        pixelRatio,
        0,
        0,
        pixelRatio,
        0,
        0
    );

    scale = Math.max(
        0.55,
        Math.min(
            1.15,
            width / 760,
            height / 600
        )
    );

    groundY = height * 0.80;

    // Begrüßung bei Größenänderung neu erzeugen
    greetingPixels = null;
}



// =====================================
// HINTERGRUND
// =====================================

function drawBackground() {

    ctx.fillStyle = "#121c36";

    ctx.fillRect(
        0,
        0,
        width,
        height
    );


    // =================================
    // MOND
    // =================================

    const moonX = width * 0.75;
    const moonY = height * 0.10;

    const moonSize = 48 * scale;

    // Mond
    ctx.fillStyle = "#b8d5b5";

    ctx.fillRect(
        moonX,
        moonY,
        moonSize,
        moonSize
    );

    // Helle Mondfläche
    ctx.fillStyle = "#d1e6c8";

    ctx.fillRect(
        moonX + 6 * scale,
        moonY + 5 * scale,
        moonSize - 12 * scale,
        moonSize - 12 * scale
    );

    // Mondschatten
    ctx.fillStyle = "#8eaf91";

    ctx.fillRect(
        moonX + 30 * scale,
        moonY,
        12 * scale,
        12 * scale
    );

    ctx.fillRect(
        moonX + 35 * scale,
        moonY + 12 * scale,
        10 * scale,
        22 * scale
    );

}


// =====================================
// STERNE
// =====================================

const stars = [];

for (let i = 0; i < 65; i++) {

    stars.push({

        x: Math.random(),
        y: Math.random() * 0.76,

        size: Math.random() * 4.5 + 1,

        phase: Math.random() * Math.PI * 2

    });

}


function drawStars() {

    stars.forEach(star => {

        const brightness =
            0.5 + Math.sin(time / 700 + star.phase) * 0.35;

        ctx.globalAlpha = brightness;

        ctx.fillStyle = "#fff5d6";

        ctx.fillRect(
            star.x * width,
            star.y * height,
            star.size * scale,
            star.size * scale
        );

    });

    ctx.globalAlpha = 1;

}


// =====================================
// SCHNEE
// =====================================

const snowflakes = [];

for (let i = 0; i < 90; i++) {

    snowflakes.push({

        x: Math.random(),
        y: Math.random(),

        speed: Math.random() * 0.7 + 0.3,

        size: Math.random() * 2.5 + 1

    });

}


function updateSnow() {

    snowflakes.forEach(flake => {

        flake.y += flake.speed / height;

        if (flake.y > 1) {

            flake.y = 0;
            flake.x = Math.random();

        }

    });

}

// =====================================
// SCHNEEFLOCKEN ZEICHNEN
// =====================================

function drawSnow() {

    ctx.fillStyle = "#ffffff";

    snowflakes.forEach(flake => {

        const x = flake.x * width;
        const y = flake.y * height;

        const size = flake.size * scale;

        ctx.fillRect(x, y, size, size);

    });

}


// =====================================
// SCHNEEBODEN
// =====================================

function drawGround() {

    ctx.fillStyle = "#e7edf5";

    ctx.fillRect(
        0,
        groundY,
        width,
        height - groundY
    );

    // Schneekante
    ctx.fillStyle = "#ffffff";

    ctx.fillRect(
        0,
        groundY - 8 * scale,
        width,
        8 * scale
    );

    // Kleine Schneeanhäufungen
    ctx.fillRect(
        width * 0.15,
        groundY - 12 * scale,
        width * 0.15,
        4 * scale
    );

    ctx.fillRect(
        width * 0.55,
        groundY - 10 * scale,
        width * 0.20,
        5 * scale
    );

}


// =====================================
// TANNENBAUM
// =====================================

function drawTree(x, y, size) {

    // Baumstamm
    ctx.fillStyle = "#80512e";

    ctx.fillRect(
        x + size * 0.4,
        y + size * 0.75, //Höhe
        size * 0.2,
        size * 0.25
    );

    // Untere Baumkrone
    ctx.fillStyle = "#104b39";

    ctx.fillRect(
        x + size * 0.2,
        y + size * 0.6, //Höhe
        size * 0.6, 
        size * 0.2 
    );

    // Mittlere Baumkrone
    ctx.fillStyle = "#176344";

    ctx.fillRect(
        x + size * 0.3,
        y + size * 0.4, //Höhe
        size * 0.4,
        size * 0.2
    );

    // Baumspitze
    ctx.fillRect(
        x + size * 0.4,
        y + size * 0.2, //Höhe
        size * 0.2,
        size * 0.2
    );

    // Schnee auf den Ästen
    ctx.fillStyle = "#ffffff";

    ctx.fillRect(
        x + size * 0.30,
        y + size * 0.59, //Höhe
        size * 0.42,
        size * 0.045
    );

    ctx.fillRect(
        x + size * 0.38,
        y + size * 0.39, //Höhe
        size * 0.25,
        size * 0.04
    );

}


// =====================================
// WEIHNACHTSHAUS
// =====================================

function drawHouse(x, y, s) {

    ctx.save();

    ctx.translate(x, y);
    ctx.scale(s, s);

    // Hauskörper
    ctx.fillStyle = "#795039";

    ctx.fillRect(
        10,
        30,
        90,
        65
    );

    // Dach
    ctx.fillStyle = "#49332f";

    ctx.fillRect(0, 25, 110, 10);
    ctx.fillRect(10, 15, 90, 10);
    ctx.fillRect(20, 5, 70, 10);
    ctx.fillRect(35, 0, 40, 5);

    // Schnee auf dem Dach
    ctx.fillStyle = "#ffffff";

    ctx.fillRect(0, 20, 110, 5);
    ctx.fillRect(15, 10, 80, 5);

    // Fensterlicht wird nach der Landung heller
    const timeSinceLanding = time - totalFlightTime;

    const windowGlow = Math.min(
        1,
        Math.max(0, timeSinceLanding / 700)
    );

    const light =
        0.85 +
        Math.sin(time / 600) * 0.05 +
        windowGlow * 0.1;

    ctx.save();

    ctx.globalAlpha = light;

    ctx.shadowColor = "#ffcf70";
    ctx.shadowBlur = 12 * scale * windowGlow;

    ctx.fillStyle = "#ffcf70";

    ctx.fillRect(22, 45, 20, 20);
    ctx.fillRect(65, 45, 20, 20);

    ctx.restore();

    // Fensterrahmen
    ctx.fillStyle = "#49332f";

    ctx.fillRect(30, 45, 4, 20);
    ctx.fillRect(22, 53, 20, 4);

    ctx.fillRect(73, 45, 4, 20);
    ctx.fillRect(65, 53, 20, 4);

    // =================================
    // TÜR UND WEIHNACHTSBAUM
    // =================================

    // Tür öffnet sich etwas nach der Landung

    const doorStart = totalFlightTime + 1200;
    const doorDuration = 1200;

    const doorProgress = easeInOut(
        Math.min(
            1,
            Math.max(0, (time - doorStart) / doorDuration)
        )
    );


    // Dunkler Innenraum
    ctx.fillStyle = "#211b20";

    ctx.fillRect(
        45,
        65,
        20,
        30
    );


    // Beleuchteter Innenraum
    ctx.save();

    ctx.globalAlpha = doorProgress;

    ctx.fillStyle = "#ffcf70";

    ctx.shadowColor = "#ffcf70";
    ctx.shadowBlur = 15;

    ctx.fillRect(
        45,
        65,
        20,
        30
    );

    ctx.restore();


    // Kleiner Weihnachtsbaum hinter der Tür
    ctx.save();

    ctx.globalAlpha = doorProgress;

    // Baumkrone
    ctx.fillStyle = "#176344";

    ctx.fillRect(49, 76, 12, 6);
    ctx.fillRect(51, 71, 8, 6);
    ctx.fillRect(53, 67, 4, 6);

    // Baumstamm
    ctx.fillStyle = "#80512e";

    ctx.fillRect(54, 82, 4, 7);

    // Weihnachtsbaumlichter
    ctx.fillStyle = "#ff9875";

    ctx.fillRect(51, 77, 3, 3);
    ctx.fillRect(57, 73, 3, 3);
    ctx.fillRect(55, 80, 3, 3);

    // Baumspitze
    //ctx.fillStyle = "#ffe8a3";

    //ctx.fillRect(54, 64, 3, 3);

    ctx.restore();


    // Türblatt öffnet sich
    const doorWidth = 20 - doorProgress * 15;

    ctx.fillStyle = "#49332f";

    ctx.fillRect(
        45 + (20 - doorWidth),
        65,
        doorWidth,
        30
    );


    // Türklinke
    ctx.fillStyle = "#d6a64c";

    ctx.fillRect(
        45 + (20 - doorWidth) + 2,
        80,
        2,
        3
    );

        // Schornstein
        ctx.fillStyle = "#49332f";

        ctx.fillRect(
            75,
            -15,
            12,
            25
        );

        ctx.restore();

    }


// =====================================
// RAUCH
// =====================================

const smokeParticles = [];

for (let i = 0; i < 15; i++) {

    smokeParticles.push({

        x: Math.random() * 12,
        y: Math.random() * 35,

        size: Math.random() * 4 + 3,

        speed: Math.random() * 0.015 + 0.01,

        alpha: Math.random() * 0.3 + 0.2

    });

}


function drawSmoke() {

    const house = getHousePosition();

    smokeParticles.forEach(p => {

        p.y -= p.speed * height / 60;

        if (p.y < -45 * house.scale) {

            p.y = 0;

        }

        ctx.globalAlpha = p.alpha;

        ctx.fillStyle = "#dce4ec";

        ctx.beginPath();

        ctx.arc(
            house.x + 82 * house.scale + p.x,
            house.y - 15 * house.scale + p.y,
            p.size * scale,
            0,
            Math.PI * 2
        );

        ctx.fill();

    });

    ctx.globalAlpha = 1;

}


// =====================================
// SCHLITTEN
// =====================================

function drawSleigh(x, y, s = 1) {

    ctx.save();

    ctx.translate(x, y);
    ctx.scale(s, s);

    // Kufen
    ctx.fillStyle = "#d6a64c";

    ctx.fillRect(10, 72, 110, 5);
    ctx.fillRect(5, 77, 12, 4);
    ctx.fillRect(112, 77, 12, 4);

    // Schlittenkörper
    ctx.fillStyle = "#a52b32";

    ctx.fillRect(15, 55, 100, 18);
    ctx.fillRect(25, 45, 80, 10);

    // Goldverzierungen
    ctx.fillStyle = "#f5c45e";

    ctx.fillRect(20, 55, 5, 18);
    ctx.fillRect(100, 55, 5, 18);

    ctx.fillRect(110, 45, 8, 20);
    ctx.fillRect(115, 40, 8, 5);

    // Sitzfläche
    ctx.fillStyle = "#5c2630";

    ctx.fillRect(30, 43, 65, 7);

    // Geschenke
    drawGift(35, 27, 22, 18, "#278b58");
    drawGift(61, 20, 25, 25, "#d4a044");
    drawGift(89, 31, 18, 14, "#b52e35");

    ctx.restore();

}


// =====================================
// GESCHENKE
// =====================================

function drawGift(x, y, w, h, color) {

    ctx.fillStyle = color;

    ctx.fillRect(
        x,
        y,
        w,
        h
    );

    ctx.fillStyle = "#f5d477";

    ctx.fillRect(
        x + w / 2 - 2,
        y,
        4,
        h
    );

    ctx.fillRect(
        x,
        y + h / 2 - 2,
        w,
        4
    );

    // Schleife
    ctx.fillRect(x + w / 2 - 7, y - 4, 6, 4);
    ctx.fillRect(x + w / 2 + 1, y - 4, 6, 4);

}


// =====================================
// WEIHNACHTSMANN
// =====================================

function drawSanta(x, y, s = 1) {

    ctx.save();

    ctx.translate(x, y);
    ctx.scale(s, s);

    // Körper
    ctx.fillStyle = "#c62832";

    ctx.fillRect(25, 25, 30, 35);

    // Kopf
    ctx.fillStyle = "#f2bd91";

    ctx.fillRect(30, 10, 25, 22);

    // Bart
    ctx.fillStyle = "#ffffff";

    ctx.fillRect(30, 25, 25, 12);
    ctx.fillRect(25, 30, 8, 8);
    ctx.fillRect(45, 32, 10, 7);

    // Augen
    ctx.fillStyle = "#252525";

    ctx.fillRect(37, 18, 3, 3);
    ctx.fillRect(48, 18, 3, 3);

    // Mütze
    ctx.fillStyle = "#c62832";

    ctx.fillRect(27, 8, 30, 6);
    ctx.fillRect(35, 0, 20, 8);

    // Bommel
    ctx.fillStyle = "#ffffff";

    ctx.fillRect(52, 0, 7, 7);

    // Mützenrand
    ctx.fillRect(27, 12, 30, 4);

    // Gürtel
    ctx.fillStyle = "#292929";

    ctx.fillRect(25, 45, 30, 5);

    // Schnalle
    ctx.fillStyle = "#f5c45e";

    ctx.fillRect(37, 45, 7, 5);

    // Arme
    ctx.fillStyle = "#c62832";

    ctx.fillRect(17, 30, 9, 20);
    ctx.fillRect(55, 30, 9, 20);

    // Handschuhe
    ctx.fillStyle = "#ffffff";

    ctx.fillRect(17, 48, 9, 7);
    ctx.fillRect(55, 48, 9, 7);

    // Beine
    ctx.fillStyle = "#292929";

    ctx.fillRect(28, 58, 10, 10);
    ctx.fillRect(43, 58, 10, 10);

    ctx.restore();

}


// =====================================
// BERNER SENNENHUND
// =====================================

function drawDog(x, y, s = 1) {

    ctx.save();

    ctx.translate(x, y);
    ctx.scale(s, s);

    // Körper
    ctx.fillStyle = "#292323";

    ctx.fillRect(15, 25, 55, 30);

    // Beine
    ctx.fillStyle = "#9b5b32";

    ctx.fillRect(20, 48, 12, 15);
    ctx.fillRect(55, 48, 12, 15);

    // Brust
    ctx.fillStyle = "#ffffff";

    ctx.fillRect(38, 35, 18, 20);

    // Kopf
    ctx.fillStyle = "#292323";

    ctx.fillRect(60, 10, 30, 30);

    // Ohren
    ctx.fillRect(58, 5, 9, 15);
    ctx.fillRect(82, 5, 9, 15);

    // Gesicht
    ctx.fillStyle = "#9b5b32";

    ctx.fillRect(64, 15, 8, 8);
    ctx.fillRect(80, 15, 8, 8);

    // Schnauze
    ctx.fillStyle = "#ffffff";

    ctx.fillRect(72, 27, 18, 10);

    // Nase
    ctx.fillStyle = "#171717";

    ctx.fillRect(85, 25, 6, 6);

    // Augen
    ctx.fillStyle = "#ffffff";

    ctx.fillRect(70, 18, 4, 4);
    ctx.fillRect(82, 18, 4, 4);

    // Schwanz
    ctx.fillStyle = "#292323";

    ctx.fillRect(5, 20, 12, 7);
    ctx.fillRect(2, 15, 7, 7);

    ctx.restore();

}


// =====================================
// HÜHNER
// =====================================

function drawChicken(x, y, s = 1) {

    ctx.save();

    ctx.translate(x, y);
    ctx.scale(s, s);

    // Körper
    ctx.fillStyle = "#ffffff";

    ctx.fillRect(10, 15, 25, 20);

    // Kopf
    ctx.fillRect(25, 5, 15, 15);

    // Kamm
    ctx.fillStyle = "#d93636";

    ctx.fillRect(28, 0, 5, 7);
    ctx.fillRect(35, 2, 5, 5);

    // Schnabel
    ctx.fillStyle = "#e9a52d";

    ctx.fillRect(40, 12, 7, 5);

    // Auge
    ctx.fillStyle = "#222222";

    ctx.fillRect(35, 9, 3, 3);

    // Flügel
    ctx.fillStyle = "#dedede";

    ctx.fillRect(15, 20, 12, 9);

    // Beine
    ctx.fillStyle = "#e9a52d";

    ctx.fillRect(17, 35, 4, 8);
    ctx.fillRect(29, 35, 4, 8);

    ctx.restore();

}

// =====================================
// KLEINER TERRIER-MISCHLING
// =====================================

function drawTerrier(x, y, s = 1) {

    ctx.save();

    ctx.translate(x, y);
    ctx.scale(s, s);

    // Körper
    ctx.fillStyle = "#6e5e4e";
    ctx.fillRect(10, 20, 32, 19);

    // Fell am Rücken
    ctx.fillRect(15, 15, 24, 8);

    // Kopf
    ctx.fillStyle = "#cebdac";
    ctx.fillRect(34, 8, 22, 23);

    // Ohren
    ctx.fillStyle = "#70462f";
    ctx.fillRect(32, 5, 9, 13);
    ctx.fillRect(49, 5, 9, 12);

    // Gesicht
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(43, 21, 15, 8);

    // Nase
    ctx.fillStyle = "#171717";
    ctx.fillRect(55, 20, 5, 5);

    // Auge
    ctx.fillStyle = "#222222";
    ctx.fillRect(48, 15, 3, 3);

    // Beine
    ctx.fillStyle = "#d29457";

    ctx.fillRect(14, 36, 7, 12);
    ctx.fillRect(35, 36, 7, 12);

    // Pfoten
    ctx.fillStyle = "#dfac90";

    ctx.fillRect(12, 46, 10, 3);
    ctx.fillRect(33, 46, 10, 3);

    // Schwanz
    ctx.fillStyle = "#6e5e4e";
    ctx.fillRect(4, 17, 9, 6);
    ctx.fillRect(2, 12, 6, 7);

    ctx.restore();

}


// =====================================
// SCHWARZER ZWERGPUDEL
// =====================================

function drawPoodle(x, y, s = 1) {

    ctx.save();

    ctx.translate(x, y);
    ctx.scale(s, s);

    // Körper
    ctx.fillStyle = "#1d1d1d";
    ctx.fillRect(12, 22, 32, 20);

    // Flauschiger Rücken
    ctx.fillRect(15, 16, 25, 10);

    // Kopf
    ctx.beginPath();
    ctx.arc(43, 15, 15, 0, Math.PI * 2);
    ctx.fill();

    // Flauschige Ohren
    ctx.beginPath();
    ctx.arc(32, 19, 9, 0, Math.PI * 2);
    ctx.arc(53, 19, 9, 0, Math.PI * 2);
    ctx.fill();

    // Schnauze
    ctx.fillStyle = "#303030";
    ctx.fillRect(48, 20, 10, 8);

    // Nase
    ctx.fillStyle = "#080808";
    ctx.fillRect(56, 20, 5, 5);

    // Augen
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(39, 12, 3, 3);
    ctx.fillRect(49, 12, 3, 3);

    // Beine
    ctx.fillStyle = "#1d1d1d";

    ctx.fillRect(16, 37, 8, 12);
    ctx.fillRect(36, 37, 8, 12);

    // Pfoten
    ctx.fillRect(14, 47, 11, 3);
    ctx.fillRect(34, 47, 11, 3);

    // Puschelschwanz
    ctx.beginPath();
    ctx.arc(9, 19, 7, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();

}

// =====================================
// GESAMTES GESPANN
// =====================================

function drawTeam(x, y, mirrored = false) {

    ctx.save();

    ctx.translate(x, y);

    // Gespann bei Bedarf horizontal spiegeln
    if (mirrored) {
        ctx.translate(400 * scale, 0);
        ctx.scale(-1, 1);
    }

    ctx.scale(scale, scale);

    // Zugleinen
    ctx.strokeStyle = "#d6a64c";
    ctx.lineWidth = 2.5;

    ctx.beginPath();

    ctx.moveTo(120, 65);
    ctx.quadraticCurveTo(145, 85, 165, 70);

    ctx.moveTo(175, 73);
    ctx.quadraticCurveTo(200, 75, 205, 65);

    ctx.moveTo(225, 65);
    ctx.quadraticCurveTo(245, 75, 275, 60);

    ctx.moveTo(275, 60);
    ctx.quadraticCurveTo(300, 80, 330, 60);

    ctx.stroke();

    // Schlitten mit Geschenken
    drawSleigh(0, 0, 1.15);

    // Weihnachtsmann
    drawSanta(35, -10, 1);

    // Ein Huhn
    drawChicken(155, 55, 0.65);

    // Terrier-Mischling
    drawTerrier(195, 40, 0.85);

    // Schwarzer Zwergpudel
    drawPoodle(250, 40, 0.85);

    // Berner Sennenhund
    drawDog(310, 30, 0.85);

    ctx.restore();

}


// =====================================
// HAUSPOSITION
// =====================================

function getHousePosition() {

    const houseScale = scale * 2.2; //Die letzte zahl bestimmt die größe des hauses 

    return {

        x: width * 0.02,

        y: groundY - 95 * houseScale,

        scale: houseScale

    };

}


// =====================================
// WALD
// =====================================

function drawForest() {

    // Hintere Baumreihe
    // Kleinere Bäume erzeugen räumliche Tiefe
    // zweite Zahl in jeder zeile bestimmt größe des baumes 

    const backTrees = [

        [0.00, 155],
        [0.18, 135],
        [0.31, 165],
        [0.47, 145],
        [0.62, 160],
        [0.76, 140],
        [0.90, 165],
        [1.00, 130]

    ];

    backTrees.forEach(tree => {

        const size = tree[1] * scale * 0.85;

        drawTree(
            width * tree[0],
            groundY - size,
            size
        );

    });


    // Vordere Baumreihe
    // Größere Bäume erzeugen einen Waldcharakter

    const frontTrees = [

        [0.16, 145],
        [0.34, 160],
        [0.52, 135],
        [0.70, 160],
        [0.86, 150],
        [0.96, 135]

    ];

    frontTrees.forEach(tree => {

        const size = tree[1] * scale;

        drawTree(
            width * tree[0],
            groundY - size,
            size
        );

    });

}


// =====================================
// LANDSCHAFT ZEICHNEN
// =====================================

function drawLandscape() {

    drawBackground();

    drawStars();

    // Schnee 
    drawGround();

    // Wald
    drawForest();

    // Haus
    const house = getHousePosition();

    drawHouse(
        house.x,
        house.y,
        house.scale
    );

    // Rauch
    drawSmoke();

}


// =====================================
// BEWEGUNG BERECHNEN
// =====================================

function easeInOut(t) {

    return t * t * (3 - 2 * t);

}

// =====================================
// FLUGBEWEGUNG DES GESPANNS
// =====================================

function getTeamPosition(elapsed) {

    const teamWidth = 400 * scale;

    const arrivalEnd = phases.arrival;
    const landingEnd = arrivalEnd + phases.landing;

    // ---------------------------------
    // PHASE 1: FLUG VON LINKS NACH RECHTS
    // ---------------------------------

    if (elapsed < arrivalEnd) {

        const p = elapsed / arrivalEnd;

        // Gleichmäßige Bewegung
        const startX = -teamWidth;
        const endX = width - teamWidth * 0.4;

        const x = startX + (endX - startX) * p;

        // Sanftes Auf- und Abwippen
        const wobble = Math.sin(p * Math.PI * 8) * 12 * scale;

        const y = height * 0.22 + wobble;

        return {
            x: x,
            y: y,
            mirrored: false
        };

    }


    // ---------------------------------
    // PHASE 2: RÜCKFLUG ZUM HAUS
    // ---------------------------------

    if (elapsed < landingEnd) {

        const p = easeInOut(
            (elapsed - arrivalEnd) / phases.landing
        );

        // Startposition am rechten Rand
        const startX = width - teamWidth * 0.4;
        const startY = height * 0.22;

        // Zielposition vor dem Haus
        const house = getHousePosition();

        const endX = house.x + 130 * scale;
        const endY = groundY - 80 * scale;

        // Geschwungene Flugbahn nach unten
        const controlX = width * 0.55;
        const controlY = height * 0.55;

        const x =
            Math.pow(1 - p, 2) * startX +
            2 * (1 - p) * p * controlX +
            Math.pow(p, 2) * endX;

        const y =
            Math.pow(1 - p, 2) * startY +
            2 * (1 - p) * p * controlY +
            Math.pow(p, 2) * endY;

        return {
            x: x,
            y: y,
            mirrored: true
        };

    }


    // ---------------------------------
    // PHASE 3: LANDUNG
    // ---------------------------------

    const house = getHousePosition();

    return {
        x: house.x + 130 * scale,
        y: groundY - 80 * scale,
        mirrored: true
    };

}


// =====================================
// SCHRIFTZUG: PIXEL ERZEUGEN
// =====================================



function createGreetingPixels() {

    const pixelRatio = Math.min(
        window.devicePixelRatio || 1,
        2
    );

    const fontSize = Math.min(
        58,
        Math.max(27, width * 0.085)
    );

    const offscreen = document.createElement("canvas");
    const offCtx = offscreen.getContext("2d");

    const logicalWidth = Math.ceil(width * 0.92);
    const logicalHeight = Math.ceil(fontSize * 2.2);

    offscreen.width = Math.ceil(logicalWidth * pixelRatio);
    offscreen.height = Math.ceil(logicalHeight * pixelRatio);

    offCtx.scale(pixelRatio, pixelRatio);

    offCtx.font =
        `italic 600 ${fontSize}px Georgia, serif`;

    offCtx.textAlign = "center";
    offCtx.textBaseline = "middle";

    offCtx.fillStyle = "#ffffff";

    offCtx.fillText(
        "Frohe Weihnachten!",
        logicalWidth / 2,
        logicalHeight / 2,
        logicalWidth
    );

    const imageData = offCtx.getImageData(
        0,
        0,
        offscreen.width,
        offscreen.height
    );

    const pixels = [];

    const pixelSize = 4;

    for (let y = 0; y < offscreen.height; y += pixelSize) {

        for (let x = 0; x < offscreen.width; x += pixelSize) {

            const index =
                (y * offscreen.width + x) * 4;

            const alpha = imageData.data[index + 3];

            if (alpha > 80) {

                const random =
                    Math.sin(x * 12.9898 + y * 78.233) * 43758.5453;

                const noise = random - Math.floor(random);

                const dx = x - offscreen.width / 2;
                const dy = y - offscreen.height / 2;

                const distance = Math.sqrt(
                    dx * dx + dy * dy
                );

                pixels.push({

                    x: x / pixelRatio,
                    y: y / pixelRatio,

                    alpha: alpha / 255,

                    order: distance * 0.35 + noise * 100

                });
            }
        }
    }

    pixels.sort((a, b) => a.order - b.order);

    return {

        pixels,

        width: logicalWidth,
        height: logicalHeight,

        pixelSize: pixelSize / pixelRatio

    };
}



// =====================================
// SCHRIFTZUG: ANIMATION
// =====================================


function drawGreeting(elapsed) {

    if (elapsed < totalFlightTime) {
        return;
    }

    const greetingTime =
        elapsed - totalFlightTime;

    const progress = Math.min(
        greetingTime / phases.greeting,
        1
    );

    if (!greetingPixels) {
        greetingPixels = createGreetingPixels();
    }

    const data = greetingPixels;

    const visibleCount = Math.floor(
        data.pixels.length * easeInOut(progress)
    );

    const startX =
        (width - data.width) / 2;

    const startY =
        height * 0.36 - data.height / 2;

    ctx.save();

    ctx.shadowColor = "#e7bd67";
    ctx.shadowBlur = 12 * scale;

    for (let i = 0; i < visibleCount; i++) {

        const pixel = data.pixels[i];

        ctx.globalAlpha = pixel.alpha;
        ctx.fillStyle = "#fff5d6";

        ctx.fillRect(
            startX + pixel.x,
            startY + pixel.y,
            data.pixelSize + 0.5,
            data.pixelSize + 0.5
        );
    }

    ctx.restore();
}

// =====================================
// STERNSCHNUPPE
// =====================================

function drawShootingStar(elapsed) {

    // Sternschnuppe startet mit dem Weihnachtsgruß
    const startTime = totalFlightTime;

    const duration = 1600;

    const progress = (elapsed - startTime) / duration;

    // Nur während der Animation zeichnen
    if (progress < 0 || progress > 1) {
        return;
    }

    // Bewegung über den Himmel
    const x =
        width * 0.12 + progress * width * 0.65;

    const y =
        height * 0.10 + progress * height * 0.16;

    const size = 4 * scale;

    ctx.save();

    // Stern wird zum Ende hin transparenter
    ctx.globalAlpha = 1 - progress * 0.5;

    // Leuchtender Schweif
    ctx.shadowColor = "#fff1bd";
    ctx.shadowBlur = 12 * scale;

    ctx.fillStyle = "#fff5d6";

    ctx.fillRect(
        x - 18 * scale,
        y - 5 * scale,
        14 * scale,
        2 * scale
    );

    ctx.fillRect(
        x - 9 * scale,
        y - 3 * scale,
        8 * scale,
        2 * scale
    );

    // Sternenkopf
    ctx.fillStyle = "#ffffff";

    ctx.fillRect(
        x,
        y,
        size,
        size
    );

    // Kleiner Lichtpunkt
    ctx.fillRect(
        x + size,
        y + size,
        2 * scale,
        2 * scale
    );

    ctx.restore();
}


// =====================================
// GESAMTE SZENE ZEICHNEN
// =====================================

function drawScene(elapsed) {

    drawLandscape();

    // Sternschnuppe im Hintergrund
    drawShootingStar(elapsed);

    // Schnee
    drawSnow();

    // Gespann liegt vor dem Schnee
    // Gespann
    const position = getTeamPosition(elapsed);

    drawTeam(
        position.x,
        position.y,
        position.mirrored
);

    // Weihnachtsgruß
    drawGreeting(elapsed);

}


// =====================================
// ANIMATIONSSCHLEIFE
// =====================================

function animate(timestamp) {

    if (!animationStarted) {
        return;
    }

    time = timestamp - startTime;

    updateSnow();

    drawScene(time);

    animationFrame =
        requestAnimationFrame(animate);

}


// =====================================
// START DER WEIHNACHTSÜBERRASCHUNG
// =====================================

function startExperience() {

    if (animationStarted) {
        return;
    }

    animationStarted = true;

    startScreen.classList.add("is-hidden");

    startTime = performance.now();

    animationFrame =
        requestAnimationFrame(animate);

}


// =====================================
// BUTTON
// =====================================

startButton.addEventListener(
    "click",
    startExperience
);

// Canvas beim Laden der Seite initialisieren
window.addEventListener("resize", resizeCanvas);

resizeCanvas();