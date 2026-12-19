// ========================================
// OCTUNO - INTERACTIEVE RIVIERKAART
// ========================================

const riverTerrainPath =
    "assets/worlds/italian/rivers/tuscany/terrain/";

// ========================================
// RIVIERKAART OPBOUWEN
// ========================================

function renderRiverMap() {

    const map = document.createElement("div");
    map.className = "river-map";
    map.id = "riverMap";

    const locations = lessons
        .map((lesson, index) => ({ lesson, index }))
        .filter(item => item.lesson.riverId === (window.octunoActiveRiver || "basic"));

    const width = 360;
    const spacing = 180;
    const padding = 140;
    const height = locations.length * spacing + padding * 2;

    // Kronkelend rivierpad

    let riverPath = `M180 ${height}`;

    let y = height;
    let direction = 1;

    while (y > 0) {

        const nextY = Math.max(0, y - 360);
        // De Vakantierivier krijgt een rechte toegang tot de kuststad.
        const bend = ["holiday", "work", "leisure"].includes(window.octunoActiveRiver) && nextY < 360
            ? 0
            : 115 * direction;

        riverPath += `
            C ${180 + bend} ${y - (y - nextY) / 3},
              ${180 + bend} ${nextY + (y - nextY) / 3},
              180 ${nextY}
        `;

        y = nextY;
        direction *= -1;
    }

    // Grafische lagen

    map.innerHTML = `
        <svg viewBox="0 0 ${width} ${height}"
             xmlns="http://www.w3.org/2000/svg">

            <defs>

                <!-- Grastextuur -->

                <pattern id="riverGrassTexture"
                         patternUnits="userSpaceOnUse"
                         width="192"
                         height="128">

                    <image
                        href="${riverTerrainPath}grass.png"
                        width="192"
                        height="128"
                        preserveAspectRatio="none"/>

                </pattern>

                <!-- Watertextuur -->

                <pattern id="riverWaterTexture"
                         patternUnits="userSpaceOnUse"
                         width="144"
                         height="96">

                    <image
                        href="${riverTerrainPath}water.png"
                        width="144"
                        height="96"
                        preserveAspectRatio="none"/>

                </pattern>

            </defs>

            <!-- Achtergrondkleur -->

            <rect width="${width}"
                  height="${height}"
                  fill="#8FBF65"/>

            <!-- Pixel-art gras -->

            <rect width="${width}"
                  height="${height}"
                  fill="url(#riverGrassTexture)"/>

            <!-- Blauwe ondergrond -->

            <path d="${riverPath}"
                  fill="none"
                  stroke="#0759A0"
                  stroke-width="98"/>

            <!-- Pixel-art water -->

            <path d="${riverPath}"
                  fill="none"
                  stroke="url(#riverWaterTexture)"
                  stroke-width="98"/>

            <!-- Onzichtbare middenlijn -->

            <path id="riverCenterLine"
                  d="${riverPath}"
                  fill="none"
                  stroke="none"/>

            <!-- Stenen langs de oevers -->

            <g id="riverStones"></g>
            <g id="riverBridges"></g>
            <g id="riverHarbors"></g>
            <g id="riverTowns"></g>
            <g id="riverTrees"></g>
            <g id="riverLandmarks"></g>
            <g id="riverDecorations"></g>

        </svg>
    `;

    const path = map.querySelector("#riverCenterLine");
    const length = path.getTotalLength();

    // Stenen toevoegen

    renderRiverStones(map, path, length);
    renderRiverBridges(map, path, length, locations);
    renderRiverHarbors(map, path, length, width, locations);
    if (window.octunoActiveRiver === "holiday") {

        renderHolidayWorld(map, path, length, width, height, locations);

    } else if (window.octunoActiveRiver === "work") {

        renderWorkWorld(map, path, length, width, height, locations);

    } else if (window.octunoActiveRiver === "leisure") {

        renderLeisureWorld(map, path, length, width, height, locations);

    } else {

        renderRiverTowns(map, path, length, width, height, locations);
        renderRiverTrees(map, path, length, width, height);
        renderRiverDecorations(map, path, length, width, height, locations, true);
        renderRiverDecorations(map, path, length, width, height, locations);

    }

    // Lesknoppen op de middenlijn plaatsen

    locations.forEach((location, position) => {

        const distance =
            length * (position + 1) / (locations.length + 1);

        const point = riverCityPoint(
            map,
            path.getPointAtLength(distance)
        );

        const button = document.createElement("button");

        button.className = "river-location";
        button.type = "button";

        button.style.left = (point.x / width * 100) + "%";
        button.style.top = (point.y / height * 100) + "%";

        button.dataset.lessonIndex = location.index;

        button.innerHTML = `
            <img src="assets/icons/lesson.png" alt="">
            <span class="river-location-name"></span>
        `;

        button.addEventListener("click", event => {

            event.preventDefault();
            event.stopPropagation();

            if (isUnlocked(location.index)) {
                openLesson(location.index);
            }

        });

        map.appendChild(button);

    });

    return map;
}

// ========================================
// VASTE WILLEKEURIGE VERDELING
// ========================================

function riverRandom(seed) {

    const value = Math.sin(seed * 127.1 + 311.7) * 43758.5453;

    return value - Math.floor(value);
}

// ========================================
// STENEN LANGS DE RIVIEROEVERS
// ========================================

function renderRiverStones(map, path, length) {

    const group = map.querySelector("#riverStones");

    const svgNS = "http://www.w3.org/2000/svg";

    const stoneFiles = [
        "stone-01.png",
        "stone-02.png",
        "stone-03.png"
    ];

    const stoneSpacing = 16;
    const bankDistance = 49;

    const fragment = document.createDocumentFragment();

    let counter = 0;

    for (
        let distance = 8;
        distance < length;
        distance += stoneSpacing
    ) {

        const point = path.getPointAtLength(distance);

        const previous = path.getPointAtLength(
            Math.max(0, distance - 2)
        );

        const next = path.getPointAtLength(
            Math.min(length, distance + 2)
        );

        const dx = next.x - previous.x;
        const dy = next.y - previous.y;

        const magnitude = Math.hypot(dx, dy);

        if (magnitude === 0) continue;

        // Richting loodrecht op de rivier

        const normalX = -dy / magnitude;
        const normalY = dx / magnitude;

        // Beide rivieroevers

        [-1, 1].forEach(side => {

            counter++;

            const variation =
                (riverRandom(counter + 10) - 0.5) * 6;

            const offset = bankDistance + variation;

            const stoneX =
                point.x + normalX * offset * side;

            const stoneY =
                point.y + normalY * offset * side;

            const size =
                23 + riverRandom(counter + 20) * 9;

            const fileIndex = Math.floor(
                riverRandom(counter + 30) * stoneFiles.length
            );

            const stone = document.createElementNS(
                svgNS,
                "image"
            );

            stone.setAttribute(
                "href",
                riverTerrainPath + stoneFiles[fileIndex]
            );

            stone.setAttribute("x", stoneX - size / 2);
            stone.setAttribute("y", stoneY - size / 2);

            stone.setAttribute("width", size);
            stone.setAttribute("height", size);

            stone.setAttribute(
                "preserveAspectRatio",
                "xMidYMid meet"
            );

            stone.setAttribute("class", "river-stone");

            fragment.appendChild(stone);

        });

    }

    group.appendChild(fragment);
}

// ========================================
// CHECKPOINTBRUGGEN
// ========================================

function renderRiverBridges(map, path, length, locations) {

    const group = map.querySelector("#riverBridges");
    const svgNS = "http://www.w3.org/2000/svg";

    const bridgeWidth = 170;
    const bridgeHeight = 64;

    locations.forEach((location, position) => {

        if (location.lesson.type !== "checkpoint-test") return;

        const distance =
            length * (position + 1) / (locations.length + 1);

        const point = path.getPointAtLength(distance);

        // De grote basisproef krijgt een eigen vestingstad.

        if (
            location.lesson.isRiverFinal &&
            location.lesson.riverId === "basic"
        ) {

            const city = document.createElementNS(svgNS, "image");

            city.id = "riverFinalCity";

            city.setAttribute(
                "href",
                riverTerrainPath + "river-city-01.png"
            );

            city.setAttribute("x", 5);
            city.setAttribute("y", point.y - 166);
            city.setAttribute("width", 350);
            city.setAttribute("height", 228);
            city.setAttribute("preserveAspectRatio", "none");
            city.setAttribute("pointer-events", "none");

            // Boven de stenen, bomen en overige natuur.

            map.querySelector("svg").appendChild(city);

            return;

        }

        const previous = path.getPointAtLength(
            Math.max(0, distance - 2)
        );

        const next = path.getPointAtLength(
            Math.min(length, distance + 2)
        );

        const dx = next.x - previous.x;
        const dy = next.y - previous.y;

        if (Math.hypot(dx, dy) === 0) return;

        // De brug staat loodrecht op de rivier.

        const angle = 0;

        const bridge = document.createElementNS(svgNS, "image");

        bridge.setAttribute(
            "href",
            riverTerrainPath + "bridge-01.png"
        );

        bridge.setAttribute("x", point.x - bridgeWidth / 2);
        bridge.setAttribute("y", point.y - bridgeHeight / 2);
        bridge.setAttribute("width", bridgeWidth);
        bridge.setAttribute("height", bridgeHeight);

        bridge.setAttribute(
            "preserveAspectRatio",
            "xMidYMid meet"
        );

        bridge.setAttribute(
            "transform",
            `rotate(${angle} ${point.x} ${point.y})`
        );

        bridge.setAttribute("class", "river-bridge");

        group.appendChild(bridge);

    });
}

// ========================================
// POSITIE IN HET STADSKANAAL
// ========================================

function riverCityPoint(map, point) {

    const city = map.querySelector("#riverFinalCity");

    if (!city) return point;

    const x = Number(city.getAttribute("x"));
    const y = Number(city.getAttribute("y"));
    const width = Number(city.getAttribute("width"));
    const height = Number(city.getAttribute("height"));

    const progress = (point.y - y) / height;

    if (progress < 0 || progress > 1) return point;

    // De middenlijn van het kanaal in de nieuwe afbeelding.

    const canal = [
        .50, .49, .46, .47, .49, .53,
        .57, .62, .65, .64, .60
    ];

    const step = progress * (canal.length - 1);

    const index = Math.min(
        canal.length - 2,
        Math.floor(step)
    );

    const fraction = step - index;

    const center =
        canal[index] +
        (canal[index + 1] - canal[index]) * fraction;

    return {
        x: x + width * center,
        y: point.y
    };

}

// ========================================
// TAALHAVENS BIJ SAMENVATTINGEN
// ========================================

function renderRiverHarbors(map, path, length, width, locations) {

    const group = map.querySelector("#riverHarbors");
    const svgNS = "http://www.w3.org/2000/svg";

    const harborWidth = 104;
    const harborHeight = 68;
    const harborOffset = 16;

    locations.forEach((location, position) => {

        // Alleen een haven bij een samenvattingsles.
        if (location.lesson.type !== "review") return;

        const distance =
            length * (position + 1) / (locations.length + 1);

        const point = path.getPointAtLength(distance);

        // Kies de oever waar het meeste gras beschikbaar is.
        const side = point.x >= width / 2 ? -1 : 1;

        const centerX =
            point.x + side * (harborOffset + harborWidth / 2);

        const centerY = point.y - 6;

        const harbor = document.createElementNS(svgNS, "image");

        harbor.setAttribute(
            "href",
            riverTerrainPath + "harbor-01.png"
        );

        harbor.setAttribute("x", centerX - harborWidth / 2);
        harbor.setAttribute("y", centerY - harborHeight / 2);

        harbor.setAttribute("width", harborWidth);
        harbor.setAttribute("height", harborHeight);

        harbor.setAttribute(
            "preserveAspectRatio",
            "xMidYMid meet"
        );

        // De originele steiger wijst naar rechts.
        // Op de rechteroever spiegelen we de afbeelding.
        if (side === 1) {

            harbor.setAttribute(
                "transform",
                `translate(${2 * centerX} 0) scale(-1 1)`
            );

        }

        harbor.setAttribute("class", "river-harbor");

        group.appendChild(harbor);

    });
}

// ========================================
// DORPJES BIJ DE TAALHAVENS
// ========================================

function renderRiverTowns(map, path, length, width, height, locations) {

    const group = map.querySelector("#riverTowns");
    const svgNS = "http://www.w3.org/2000/svg";
    const townSize = 96;
    const minTownSize = 72;
    const townSpacing = 5;

    const occupied = Array.from(map.querySelectorAll(
        "#riverStones image, #riverBridges image, #riverHarbors image"
    )).map(image => ({
        x: Number(image.getAttribute("x")),
        y: Number(image.getAttribute("y")),
        w: Number(image.getAttribute("width")),
        h: Number(image.getAttribute("height"))
    }));

    const samples = [];
    for (let d = 0; d < length; d += 5) {
        samples.push(path.getPointAtLength(d));
    }
    samples.push(path.getPointAtLength(length));

    // Lesknoppen en labels moeten vrij blijven.
    locations.forEach((location, position) => {
        const point = path.getPointAtLength(
            length * (position + 1) / (locations.length + 1)
        );
        occupied.push({ x: point.x - 75, y: point.y - 42, w: 150, h: 145 });
    });

    locations.forEach((location, position) => {

        if (location.lesson.type !== "review") return;

        const point = path.getPointAtLength(
            length * (position + 1) / (locations.length + 1)
        );

        const side = point.x >= width / 2 ? -1 : 1;

        // Zoek eerst dicht bij de haven op dezelfde oever.
        for (let size = townSize; size >= minTownSize; size -= 8) {

            const w = size;
            const h = size * 0.8;

            for (const dy of [-75, 75, -100, 100, -125, 125]) {

                for (const offset of [124, 142, 106, 160, 88]) {

                    const x = point.x + side * offset - w / 2;
                    const y = point.y + dy - h / 2;

                    if (x < 5 || y < 5 || x + w > width - 5 || y + h > height - 5) continue;

                    // Houd de hele rechthoek buiten het water.
                    const inWater = samples.some(p =>
                        Math.hypot(
                            Math.max(x - p.x, 0, p.x - x - w),
                            Math.max(y - p.y, 0, p.y - y - h)
                        ) < 53
                    );

                    if (inWater) continue;

                    const overlaps = occupied.some(item =>
                        x < item.x + item.w + townSpacing &&
                        x + w + townSpacing > item.x &&
                        y < item.y + item.h + townSpacing &&
                        y + h + townSpacing > item.y
                    );

                    if (overlaps) continue;

                    const town = document.createElementNS(svgNS, "image");

                    town.setAttribute("href", riverTerrainPath + "town-01.png");
                    town.setAttribute("x", x);
                    town.setAttribute("y", y);
                    town.setAttribute("width", w);
                    town.setAttribute("height", h);
                    town.setAttribute("preserveAspectRatio", "xMidYMax meet");
                    town.setAttribute("class", "river-town");

                    group.appendChild(town);
                    occupied.push({ x, y, w, h });

                    return;
                }
            }
        }
        // Geen vrije plek? Laat de haven staan zonder dorpje.
    });
}

// ========================================
// VOORTGANG EN ICONEN BIJWERKEN
// ========================================

function updateRiverMap() {

    document.querySelectorAll(".river-location")
        .forEach(button => {

        const index = Number(button.dataset.lessonIndex);
        const lesson = lessons[index];

        if (!lesson) return;

        const completed = completedLessons.includes(index);
        const unlocked = isUnlocked(index);

        let icon = "lesson.png";

        if (lesson.type === "review") {
            icon = "review.png";
        }

        if (lesson.type === "checkpoint-test") {
            icon = "test.png";
        }

        if (lesson.isRiverFinal) {
            icon = "trophy.png";
        }

        if (!unlocked) {
            icon = "lesson-locked.png";
        } else if (completed) {
            icon = "lesson-complete.png";
        }

        button.querySelector("img").src =
            "assets/icons/" + icon;

        button.querySelector(".river-location-name")
            .textContent = lesson.title;

        button.setAttribute("aria-label", lesson.title);

        button.classList.toggle("completed", completed);
        button.classList.toggle("locked", !unlocked);

        button.classList.toggle(
            "available",
            unlocked && !completed
        );

        button.disabled = !unlocked;

    });
}

// ========================================
// NAAR DE VOLGENDE LES SCROLLEN
// ========================================

function scrollToCurrentRiverLesson() {

    const target =
        document.querySelector(".river-location.available") ||
        document.querySelector(".river-location.completed:last-of-type");

    if (target) {

        target.scrollIntoView({
            behavior: "auto",
            block: "center"
        });

    }
}

// ========================================
// RIVIERKAART STARTEN
// ========================================

document.addEventListener("DOMContentLoaded", () => {

    const lessonList = document.getElementById("lessonList");
    const course = document.getElementById("course");

    if (lessonList && !document.getElementById("riverMap")) {

        lessonList.before(renderRiverMap());
        updateRiverMap();

    }

    if (course) {

        const observer = new MutationObserver(() => {

            if (!course.classList.contains("hidden")) {

                updateRiverMap();

                requestAnimationFrame(() => {

                    requestAnimationFrame(() => {

                        scrollToCurrentRiverLesson();

                    });

                });

            }

        });

        observer.observe(course, {
            attributes: true,
            attributeFilter: ["class"]
        });

    }

});
// Bomen op het gras plaatsen, met vaste willekeurige posities.
function renderRiverTrees(map, path, length, width, height) {
    const group = map.querySelector("#riverTrees");
    const samples = [];
    for (let d = 0; d < length; d += 5) {
        samples.push(path.getPointAtLength(d));
    }
    samples.push(path.getPointAtLength(length));
    const placed = [];
    const harbors = Array.from(map.querySelectorAll("#riverHarbors image, #riverTowns image")).map(image => ({
        x: Number(image.getAttribute("x")),
        y: Number(image.getAttribute("y")),
        w: Number(image.getAttribute("width")),
        h: Number(image.getAttribute("height"))
    }));
    const types = ["tree-01.png", "tree-01.png", "tree-01.png", "tree-02.png", "tree-03.png"];
    for (let i = 1; i <= Math.ceil(height / 12); i++) {
        const size = 45 + riverRandom(i * 7 + 1) * 30;
        const x = size / 2 + 5 + riverRandom(i * 7 + 2) * (width - size - 10);
        const y = size / 2 + 5 + riverRandom(i * 7 + 3) * (height - size - 10);
        // Houd de volledige afbeelding vrij van water, stenen en leslabels.
        if (samples.some(p => Math.hypot(p.x - x, p.y - y) < 85 + size / Math.SQRT2)) continue;
        if (placed.some(p => Math.abs(p.x - x) < (p.size + size) / 2 + 8 && Math.abs(p.y - y) < (p.size + size) / 2 + 8)) continue;
        // Boom mag niet op de haven staan.
        if (harbors.some(h =>
            x - size / 2 < h.x + h.w + 8 &&
            x + size / 2 + 8 > h.x &&
            y - size / 2 < h.y + h.h + 8 &&
            y + size / 2 + 8 > h.y
        )) continue;
        const tree = document.createElementNS("http://www.w3.org/2000/svg", "image");
        tree.setAttribute("href", riverTerrainPath + types[Math.floor(riverRandom(i * 7 + 4) * types.length)]);
        tree.setAttribute("x", x - size / 2);
        tree.setAttribute("y", y - size / 2);
        tree.setAttribute("width", size);
        tree.setAttribute("height", size);
        tree.setAttribute("preserveAspectRatio", "xMidYMax meet");
        group.appendChild(tree);
        placed.push({x, y, size});
    }
}

// ========================================
// KLEINE LANDSCHAPSDECORATIES
// ========================================

function renderRiverDecorations(map, path, length, width, height, locations, landmarks = false) {

    const group = map.querySelector(landmarks ? "#riverLandmarks" : "#riverDecorations");
    const svgNS = "http://www.w3.org/2000/svg";

    const types = landmarks ? [
        { file: "farmhouse-01.png", min: 48, max: 64 },
        { file: "house-01.png", min: 44, max: 60 },
        { file: "vineyard-01.png", min: 48, max: 66 },
        { file: "house-02.png", min: 46, max: 64 },
        { file: "house-03.png", min: 44, max: 60 },
        { file: "olive-01.png", min: 42, max: 60 }
    ] : [
        { file: "bush-01.png", min: 22, max: 38 },
        { file: "mushroom-01.png", min: 12, max: 22 },
        { file: "stump-01.png", min: 20, max: 30 },
        { file: "rock-01.png", min: 22, max: 38 }
    ];

    const decorationSpacing = landmarks ? 8 : 6;
    const decorationsPerTree = 3;

    const trees = map.querySelectorAll("#riverTrees image");
    const landmarkSpacing = 300;
    const maxLandmarks = 15;

    const target = landmarks
        ? Math.min(maxLandmarks, Math.ceil(height / landmarkSpacing))
        : Math.ceil(trees.length * decorationsPerTree);

    const occupied = [];

    // Bomen en oeverstenen als obstakels onthouden.
    map.querySelectorAll("#riverTrees image, #riverStones image, #riverLandmarks image, #riverHarbors image, #riverTowns image")
        .forEach(image => {
            occupied.push({
                x: Number(image.getAttribute("x")),
                y: Number(image.getAttribute("y")),
                w: Number(image.getAttribute("width")),
                h: Number(image.getAttribute("height"))
            });
        });

    // Extra ruimte rond de knoppen en hun lesnamen.
    locations.forEach((location, position) => {
        const point = path.getPointAtLength(
            length * (position + 1) / (locations.length + 1)
        );

        occupied.push({
            x: point.x - 75,
            y: point.y - 42,
            w: 150,
            h: 145
        });

        // Ook de gedraaide checkpointbrug zelf vrijhouden.
        if (location.lesson.type === "checkpoint-test") {
            occupied.push({
                x: point.x - 85,
                y: point.y - 85,
                w: 170,
                h: 170
            });
        }
    });

    // Punten op de middenlijn om het water vrij te houden.
    const samples = [];

    for (let d = 0; d < length; d += 5) {
        samples.push(path.getPointAtLength(d));
    }

    samples.push(path.getPointAtLength(length));

    const fragment = document.createDocumentFragment();

    let placed = 0;
    let lastPlacedSection = -1;

    // Elke kandidaat krijgt een vaste, afzonderlijke random seed.
    for (let i = 0; i < Math.max(target * (landmarks ? 150 : 35), 100); i++) {

        if (placed >= target) break;

        const section = Math.floor(i / 150);
        if (landmarks && section === lastPlacedSection) continue;
        if (landmarks && section >= target) break;

        const seed = (landmarks ? 200000 : 100000) + i * 7;

        const type = landmarks
            ? types[section % types.length]
            : types[Math.floor(riverRandom(seed + 1) * types.length)];

        const size = type.min +
            riverRandom(seed + 2) * (type.max - type.min);

        const x = 5 + riverRandom(seed + 3) * (width - size - 10);
        // Verdeel grotere elementen over de hele kaart.
        const sectionHeight = height / Math.max(1, target);
        const y = landmarks
            ? section * sectionHeight + 5 +
                riverRandom(seed + 4) * Math.max(0, sectionHeight - size - 10)
            : 5 + riverRandom(seed + 4) * (height - size - 10);

        const cx = x + size / 2;
        const cy = y + size / 2;

        const inWater = samples.some(point =>
            Math.hypot(point.x - cx, point.y - cy)
                < 49 + 4 + size / Math.SQRT2
        );

        if (inWater) continue;

        const overlaps = occupied.some(item =>
            x < item.x + item.w + decorationSpacing &&
            x + size + decorationSpacing > item.x &&
            y < item.y + item.h + decorationSpacing &&
            y + size + decorationSpacing > item.y
        );

        if (overlaps) continue;

        const decoration = document.createElementNS(svgNS, "image");

        decoration.setAttribute("href", riverTerrainPath + type.file);
        decoration.setAttribute("x", x);
        decoration.setAttribute("y", y);
        decoration.setAttribute("width", size);
        decoration.setAttribute("height", size);
        decoration.setAttribute("preserveAspectRatio", "xMidYMax meet");
        decoration.setAttribute("class", landmarks ? "river-landmark" : "river-decoration");

        fragment.appendChild(decoration);

        occupied.push({ x, y, w: size, h: size });

        placed++;
        if (landmarks) lastPlacedSection = section;
    }

    group.appendChild(fragment);
}

// ========================================
// OCTUNO - ZWEMMENDE MASCOTTE
// ========================================

(function () {

    const svgNS = "http://www.w3.org/2000/svg";
    const mascotFile =
        "assets/worlds/italian/rivers/tuscany/terrain/octuno-swim.png";

    const mascotSize = 46;
    const approachDistance = 110;
    const swimDuration = 1100;

    // Dobberen, zonder de positie op het rivierpad te veranderen.
    function addMascotStyle() {

        if (document.getElementById("riverMascotStyle")) return;

        const style = document.createElement("style");
        style.id = "riverMascotStyle";

        style.textContent = `
            #riverMascot {
                pointer-events: none;
            }

            #riverMascot image {
                image-rendering: pixelated;
                animation: octunoRiverBob 1.8s ease-in-out infinite;
            }

            @keyframes octunoRiverBob {
                0%, 100% { transform: translateY(0); }
                50% { transform: translateY(-3px); }
            }

            @media (prefers-reduced-motion: reduce) {
                #riverMascot image {
                    animation: none;
                }
            }
        `;

        document.head.appendChild(style);
    }

    function startMascot() {

        const map = document.getElementById("riverMap");

        if (!map || map.querySelector("#riverMascot")) return;

        const svg = map.querySelector("svg");
        const path = map.querySelector("#riverCenterLine");

        if (!svg || !path) return;

        addMascotStyle();

        // De mascotte zit boven de landschapslagen,
        // maar onder de aanklikbare lesknoppen.
        const group = document.createElementNS(svgNS, "g");

        group.setAttribute("id", "riverMascot");
        group.setAttribute("aria-hidden", "true");
        group.setAttribute("pointer-events", "none");
        group.setAttribute("visibility", "hidden");

        const image = document.createElementNS(svgNS, "image");

        image.setAttribute("href", mascotFile);
        image.setAttribute("x", -mascotSize / 2);
        image.setAttribute("y", -mascotSize / 2);
        image.setAttribute("width", mascotSize);
        image.setAttribute("height", mascotSize);
        image.setAttribute("preserveAspectRatio", "xMidYMid meet");

        group.appendChild(image);
        svg.appendChild(group);

        let currentDistance = null;
        let targetDistance = null;
        let currentFrame = 0;

        const reducedMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        );

        function setPosition(distance) {

            const point = riverCityPoint(
                map,
                path.getPointAtLength(distance)
            );

            group.setAttribute(
                "transform",
                `translate(${point.x} ${point.y})`
            );

            currentDistance = distance;
        }

        function swimTo(destination) {

            if (destination === targetDistance) return;

            targetDistance = destination;

            if (currentFrame) {
                cancelAnimationFrame(currentFrame);
                currentFrame = 0;
            }

            if (
                currentDistance === null ||
                reducedMotion.matches ||
                map.getBoundingClientRect().width === 0
            ) {
                setPosition(destination);
                return;
            }

            const from = currentDistance;
            const startTime = performance.now();

            function animate(now) {

                const progress = Math.min(
                    1,
                    (now - startTime) / swimDuration
                );

                // Soepel versnellen en afremmen.
                const eased =
                    progress * progress * (3 - 2 * progress);

                setPosition(
                    from + (destination - from) * eased
                );

                if (progress < 1) {
                    currentFrame = requestAnimationFrame(animate);
                } else {
                    currentFrame = 0;
                }
            }

            currentFrame = requestAnimationFrame(animate);
        }

        function updateMascot() {

            const buttons = Array.from(
                map.querySelectorAll(".river-location")
            );

            if (!buttons.length) return;

            let target = buttons.find(button =>
                button.classList.contains("available")
            );

            const allCompleted = buttons.every(button =>
                button.classList.contains("completed")
            );

            if (!target) {
                target = buttons.slice().reverse().find(button =>
                    button.classList.contains("completed")
                );
            }

            if (!target) {
                if (currentFrame) cancelAnimationFrame(currentFrame);
                currentFrame = 0;
                group.setAttribute("visibility", "hidden");
                targetDistance = null;
                return;
            }

            const length = path.getTotalLength();
            const position = buttons.indexOf(target);
            const lessonDistance =
                length * (position + 1) / (buttons.length + 1);

            // Blijf vlak voor de les, zodat de lesknop vrij blijft.
            // Bij een afgeronde rivier zwemt Octuno voorbij de finish.
            const step = length / (buttons.length + 1);
            const gap = Math.min(approachDistance, step * 0.62);

            const destination = Math.max(
                0,
                Math.min(
                    length,
                    lessonDistance + (allCompleted ? gap : -gap)
                )
            );

            group.setAttribute("visibility", "visible");
            swimTo(destination);
        }

        // Reageer op de bestaande voortgangsstatus van de lessen.
        // Geen wijzigingen aan voortgangsopslag of toetsregels.
        const observer = new MutationObserver(updateMascot);

        observer.observe(map, {
            subtree: true,
            attributes: true,
            attributeFilter: ["class"]
        });

        window.octunoStopRiverMascot = function () {
            observer.disconnect();
            if (currentFrame) cancelAnimationFrame(currentFrame);
            group.remove();
            window.octunoStopRiverMascot = null;
        };

        updateMascot();
    }

    window.octunoStartRiverMascot = startMascot;

    // Wacht totdat het bestaande rivierkaartscript de kaart heeft gemaakt.
    function init() {
        requestAnimationFrame(startMascot);
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", init, { once: true });
    } else {
        init();
    }

})();

// ========================================
// OCTUNO - RIVIERSPLITSING EN RIVIERKEUZE
// ========================================

(function () {

    const storageKey = "octuno_active_river_it_v1";

    // De gekozen rivier wordt apart opgeslagen.
    // Lesvoortgang blijft in de bestaande opslag.
    function getSavedRiver() {
        try {
            return localStorage.getItem(storageKey) || "basic";
        } catch {
            return "basic";
        }
    }

    function saveRiver(id) {
        try {
            localStorage.setItem(storageKey, id);
        } catch {
            // De rivierkeuze werkt ook zonder opslag.
        }
    }

    function addStyle() {

        if (document.getElementById("riverNavigationStyle")) return;

        const style = document.createElement("style");
        style.id = "riverNavigationStyle";

        style.textContent = `
            #riverJunction {
                max-width: 520px;
                box-sizing: border-box;
                margin: 0 auto 16px;
                padding: 14px;
                background: #FFF4D6;
                border: 3px solid #8B6B42;
                border-radius: 10px;
                color: #493921;
                text-align: center;
            }
            #riverJunction h2, #riverChooser h2 {
                margin: 0 0 10px;
                font-size: 15px;
                line-height: 1.6;
            }
            .octuno-river-grid {
                display: grid;
                grid-template-columns: repeat(2, minmax(0, 1fr));
                gap: 8px;
            }
            #riverJunction .octuno-river-grid {
                grid-template-columns: repeat(3, minmax(0, 1fr));
            }
            .octuno-river-choice {
                min-width: 0;
                padding: 10px 6px !important;
                border: 2px solid #8B6B42 !important;
                border-radius: 7px !important;
                color: #493921 !important;
                background: #F7E5B5 !important;
                font-family: Arial, sans-serif !important;
                font-size: 12px !important;
                line-height: 1.35 !important;
                text-align: center;
                cursor: pointer;
                box-shadow: none !important;
            }
            .octuno-river-choice:disabled {
                opacity: .65;
                cursor: not-allowed;
            }
            .octuno-river-choice[aria-pressed="true"] {
                background: #DCEBCB !important;
                border-color: #487844 !important;
            }
            .octuno-river-choice span {
                display: block;
                overflow-wrap: anywhere;
            }
            .octuno-river-choice .river-choice-icon {
                font-size: 22px;
                margin-bottom: 5px;
            }
            .octuno-river-choice .river-choice-status {
                font-size: 11px;
                margin-top: 5px;
            }
            #riverSwitchButton {
                position: fixed !important;
                right: 12px;
                bottom: calc(78px + env(safe-area-inset-bottom, 0px));
                z-index: 80;
                padding: 10px 12px !important;
                font-size: 11px !important;
                line-height: 1.5;
                border: 3px solid #8B6B42 !important;
                background: #FFF4D6 !important;
                color: #493921 !important;
                border-radius: 8px !important;
                box-shadow: 0 3px 0 #654A30 !important;
            }
            #riverChooser {
                position: fixed;
                z-index: 81;
                right: 12px;
                bottom: calc(130px + env(safe-area-inset-bottom, 0px));
                width: min(360px, calc(100vw - 24px));
                max-height: 65vh;
                overflow-y: auto;
                box-sizing: border-box;
                padding: 14px;
                background: #FFF4D6;
                color: #493921;
                border: 3px solid #8B6B42;
                border-radius: 10px;
                box-shadow: 0 5px 15px #0004;
            }
            #riverChooser[hidden], #riverJunction[hidden],
            #riverEmptyNotice[hidden], #riverMap[hidden] {
                display: none !important;
            }
            #riverChooserClose {
                width: 100%;
                margin-top: 10px;
                font-size: 12px !important;
            }
            #riverEmptyNotice {
                text-align: center;
                margin: 15px auto;
                padding: 14px;
                max-width: 480px;
                background: #FFF4D6;
                border: 2px solid #8B6B42;
            }
            .octuno-fork {
                height: 110px;
                position: relative;
                margin: 0 4px 8px;
            }
            .octuno-fork::before {
                content: "";
                position: absolute;
                left: calc(50% - 13px);
                width: 26px;
                height: 50px;
                bottom: 0;
                background: #5298C5;
                border: 2px solid #8B6B42;
                border-top: 0;
                border-radius: 0 0 8px 8px;
                box-sizing: border-box;
            }
            .octuno-fork svg {
                width: 100%;
                height: 100%;
                display: block;
            }
        `;

        document.head.appendChild(style);
    }

    function startNavigation() {

        const course = document.getElementById("course");
        const list = document.getElementById("lessonList");

        if (!course || !list || document.getElementById("riverSwitchButton")) {
            return;
        }

        if (typeof riverRoutes === "undefined" ||
            typeof riverUnlocked !== "function" ||
            typeof renderRiverMap !== "function") return;

        addStyle();

        const entries = riverRoutes;

        const icons = {
            basic: "🌊",
            holiday: "🏖️",
            work: "💼",
            leisure: "⚽"
        };

        // Riviersplitsing boven aan de basisrivier.
        const junction = document.createElement("section");
        junction.id = "riverJunction";
        junction.innerHTML = `
            <h2>Riviersplitsing</h2>
            <div class="octuno-river-grid"></div>
            <div class="octuno-fork" aria-hidden="true">
                <svg viewBox="0 0 300 110" preserveAspectRatio="none">
                    <path d="M150 108 V65 Q150 45 50 30 V0
                             M150 65 V0
                             M150 65 Q150 45 250 30 V0"
                          fill="none" stroke="#8B6B42"
                          stroke-width="26" stroke-linecap="round"/>
                    <path d="M150 108 V65 Q150 45 50 30 V0
                             M150 65 V0
                             M150 65 Q150 45 250 30 V0"
                          fill="none" stroke="#5298C5"
                          stroke-width="22" stroke-linecap="round"/>
                </svg>
            </div>
            <b>Basisrivier</b>
        `;

        const emptyNotice = document.createElement("div");
        emptyNotice.id = "riverEmptyNotice";
        emptyNotice.hidden = true;

        const map = document.getElementById("riverMap");

        if (map) {
            map.before(junction);
            map.after(emptyNotice);
        } else {
            list.before(junction, emptyNotice);
        }

        // Permanente knop voor het wisselen van rivier.
        const switchButton = document.createElement("button");
        switchButton.id = "riverSwitchButton";
        switchButton.type = "button";
        switchButton.setAttribute("aria-expanded", "false");
        switchButton.setAttribute("aria-controls", "riverChooser");
        course.appendChild(switchButton);

        const chooser = document.createElement("section");
        chooser.id = "riverChooser";
        chooser.hidden = true;
        chooser.setAttribute("aria-label", "Kies je rivier");

        chooser.innerHTML = `
            <h2>Kies je rivier</h2>
            <div class="octuno-river-grid"></div>
            <button type="button" id="riverChooserClose">Sluiten</button>
        `;

        course.appendChild(chooser);

        const closeButton = chooser.querySelector("#riverChooserClose");

        function closeChooser() {
            chooser.hidden = true;
            switchButton.setAttribute("aria-expanded", "false");
        }

        function openChooser() {
            refreshChoices();
            chooser.hidden = false;
            switchButton.setAttribute("aria-expanded", "true");
            chooser.querySelector("button:not(:disabled)")?.focus();
        }

        switchButton.addEventListener("click", () => {
            if (chooser.hidden) openChooser();
            else closeChooser();
        });

        closeButton.addEventListener("click", () => {
            closeChooser();
            switchButton.focus();
        });

        document.addEventListener("keydown", event => {
            if (event.key === "Escape" && !chooser.hidden) {
                closeChooser();
                switchButton.focus();
            }
        });

        function createChoice(river) {

            const button = document.createElement("button");

            button.type = "button";
            button.className = "octuno-river-choice";

            const unlocked = riverUnlocked(river);

            button.disabled = !unlocked;

            button.setAttribute(
                "aria-pressed",
                String(window.octunoActiveRiver === river.id)
            );

            const icon = document.createElement("span");
            icon.className = "river-choice-icon";
            icon.textContent = icons[river.id] || "🌊";

            const name = document.createElement("span");
            name.textContent = river.name;

            const status = document.createElement("span");
            status.className = "river-choice-status";

            const done = river.route.filter(lesson =>
                completedLessons.includes(lessons.indexOf(lesson))
            ).length;

            status.textContent = !unlocked
                ? "🔒 Eerst basis afronden"
                : river.route.length === 0
                    ? "Lessen volgen"
                    : `${done}/${river.route.length} afgerond`;

            button.append(icon, name, status);

            button.addEventListener("click", () => switchRiver(river.id));

            return button;
        }

        function refreshChoices() {

            const active = entries.find(
                river => river.id === window.octunoActiveRiver
            );

            switchButton.textContent =
                "↔ Rivieren";
            switchButton.title = active?.name || "Basisrivier";

            const junctionGrid = junction.querySelector(".octuno-river-grid");

            junctionGrid.replaceChildren(
                ...entries.filter(river => river.id !== "basic")
                    .map(createChoice)
            );

            junction.hidden = true;

            if (active?.id === "basic") {
                renderIntegratedRiverJunction(
                    document.getElementById("riverMap"),
                    Array.from(junctionGrid.children)
                );
            }

            chooser.querySelector(".octuno-river-grid").replaceChildren(
                ...entries.map(createChoice)
            );

            emptyNotice.hidden = !active || active.route.length > 0;
            emptyNotice.textContent = active
                ? active.name + ": hier komen binnenkort nieuwe lessen."
                : "";
        }

        function switchRiver(id, focus = true) {

            const river = entries.find(item => item.id === id);

            // Gebruik dezelfde ontgrendelregels als de app.
            if (!river || !riverUnlocked(river)) return;

            if (window.octunoActiveRiver !== id ||
                !document.getElementById("riverMap")) {

                window.octunoActiveRiver = id;

                const oldMap = document.getElementById("riverMap");

                // Ruim de animatie van de oude kaart op.
                if (typeof window.octunoStopRiverMascot === "function") {
                    window.octunoStopRiverMascot();
                }

                const newMap = renderRiverMap();

                if (oldMap) {
                    oldMap.replaceWith(newMap);
                } else {
                    junction.after(newMap);
                }

                updateRiverMap();

                if (typeof window.octunoStartRiverMascot === "function") {
                    window.octunoStartRiverMascot();
                }
            }

            saveRiver(id);
            refreshChoices();
            closeChooser();

            const currentMap = document.getElementById("riverMap");

            if (currentMap) {
                currentMap.hidden = river.route.length === 0;
            }

            if (focus) {

                requestAnimationFrame(() => {

                    if (river.route.length === 0) {
                        emptyNotice.scrollIntoView({ block: "center" });
                        return;
                    }

                    const next = currentMap?.querySelector(".river-location.available");

                    const completed = currentMap?.querySelectorAll(".river-location.completed");

                    (next || completed?.[completed.length - 1] || currentMap)
                        ?.scrollIntoView({ block: "center", behavior: "auto" });

                });

                switchButton.focus({ preventScroll: true });
            }
        }

        // Bij terugkeer vanuit een les worden de rivierstatussen bijgewerkt.
        let wasVisible = !course.classList.contains("hidden");
        let unlockedNoticeShown = false;

        const observer = new MutationObserver(() => {

            const visible = !course.classList.contains("hidden");

            if (!visible) closeChooser();

            if (visible) {

                refreshChoices();

                if (!wasVisible &&
                    !unlockedNoticeShown &&
                    typeof currentLesson !== "undefined" &&
                    lessons[currentLesson]?.riverId === "basic" &&
                    lessons[currentLesson]?.isRiverFinal &&
                    completedLessons.includes(currentLesson)) {

                    unlockedNoticeShown = true;

                    openChooser();

                }
            }

            wasVisible = visible;

        });

        observer.observe(course, {
            attributes: true,
            attributeFilter: ["class"]
        });

        const saved = getSavedRiver();

        const restored = entries.find(
            river => river.id === saved && riverUnlocked(river)
        );

        switchRiver(restored?.id || "basic", false);
    }

    function init() {
        requestAnimationFrame(startNavigation);
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", init, { once: true });
    } else {
        init();
    }

})();

// ========================================
// OCTUNO - RIVIERSPLITSING IN HET LANDSCHAP
// ========================================

function renderIntegratedRiverJunction(map, buttons) {

    if (!map) return;

    const svg = map.querySelector("svg");
    const main = map.querySelector("#riverCenterLine");

    if (!svg || !main) return;

    const ns = "http://www.w3.org/2000/svg";
    const extra = 260;
    const old = svg.viewBox.baseVal;

    function element(tag, attributes) {
        const node = document.createElementNS(ns, tag);

        Object.entries(attributes).forEach(([key, value]) => {
            node.setAttribute(key, value);
        });

        return node;
    }

    // De kaart naar boven uitbreiden. Slechts eenmaal per kaart.

    if (!map.querySelector("#integratedRiverFork")) {

        const width = old.width;
        const height = old.height;
        const center = width / 2;

        svg.setAttribute("viewBox",
            `0 ${-extra} ${width} ${height + extra}`
        );

        map.querySelectorAll(".river-location").forEach(button => {

            const y = parseFloat(button.style.top) / 100 * height;
            button.style.top = (y + extra) / (height + extra) * 100 + "%";

        });

        const grass = element("g", {
            id: "integratedRiverGrass"
        });

        ["#8FBF65", "url(#riverGrassTexture)"].forEach(fill => {

            grass.append(element("rect", {
                x: 0, y: -extra, width, height: extra, fill
            }));

        });

        svg.insertBefore(grass, svg.querySelector("rect"));

        // De drie nieuwe waterwegen aansluiten op de bestaande rivier.

        const length = main.getTotalLength();
        const end = main.getPointAtLength(length);
        const before = main.getPointAtLength(Math.max(0, length - 18));
        const dx = end.x - before.x;
        const dy = end.y - before.y;

        const fork = element("g", { id: "integratedRiverFork" });

        svg.insertBefore(fork, map.querySelector("#riverStones"));

        const routes = [
            {
                width: 98,
                d: `M${before.x} ${before.y}
                    L${end.x} ${end.y}
                    C${end.x + dx * 1.4} ${end.y + dy * 1.4}
                    ${center} -58 ${center} -97`
            },
            {
                width: 64,
                d: `M${center} -97 C${center} -130 55 -135 55 -260`
            },
            {
                width: 64,
                d: `M${center} -97 V-260`
            },
            {
                width: 64,
                d: `M${center} -97 C${center} -130 305 -135 305 -260`
            }
        ];

        routes.forEach(route => {

            route.path = element("path", {
                d: route.d,
                fill: "none",
                stroke: "#0759A0",
                "stroke-width": route.width,
                "stroke-linecap": "round"
            });

            fork.append(route.path);

        });

        routes.forEach(route => {

            const water = route.path.cloneNode();

            water.setAttribute("stroke", "url(#riverWaterTexture)");
            fork.append(water);

        });

        // Stenen alleen langs de buitenkant, niet midden in de vertakking.

        function sample(path, start = 0) {

            const total = path.getTotalLength();
            const points = [];

            for (let d = start; d < total; d += 3) {
                points.push(path.getPointAtLength(d));
            }

            points.push(path.getPointAtLength(total));

            return points;

        }

        routes.forEach(route => route.points = sample(route.path));

        const original = {
            width: 98,
            points: sample(main, Math.max(0, length - 200))
        };

        function inWater(x, y, route, margin = 0) {

            return route.points.some(p =>
                Math.hypot(p.x - x, p.y - y) < route.width / 2 + margin
            );

        }

        // Oude oeverstenen verwijderen waar nu nieuw water stroomt.

        map.querySelectorAll("#riverStones image").forEach(stone => {

            const x = Number(stone.getAttribute("x")) +
                      Number(stone.getAttribute("width")) / 2;

            const y = Number(stone.getAttribute("y")) +
                      Number(stone.getAttribute("height")) / 2;

            if (y < 65 && routes.some(route => inWater(x, y, route, -5))) {
                stone.remove();
            }

        });

        const banks = element("g", { id: "integratedForkStones" });

        const placed = [];

        routes.forEach((route, index) => {

            const path = route.path;
            const total = path.getTotalLength();

            for (let d = 7; d < total; d += 15) {

                const p = path.getPointAtLength(d);
                const a = path.getPointAtLength(Math.max(0, d - 2));
                const b = path.getPointAtLength(Math.min(total, d + 2));
                const l = Math.hypot(b.x - a.x, b.y - a.y);

                if (!l) continue;

                [-1, 1].forEach(side => {

                    const x = p.x - (b.y - a.y) / l * route.width / 2 * side;
                    const y = p.y + (b.x - a.x) / l * route.width / 2 * side;

                    if (routes.some(other =>
                        other !== route && inWater(x, y, other, -3)
                    )) return;

                    if (inWater(x, y, original, -3)) return;

                    if (placed.some(q => Math.hypot(q.x - x, q.y - y) < 11)) return;

                    const seed = d + index * 1000 + side * 31;
                    const size = 23 + riverRandom(seed) * 6;
                    const file = 1 + Math.floor(riverRandom(seed + 8) * 3);

                    banks.append(element("image", {
                        href: riverTerrainPath + `stone-0${file}.png`,
                        x: x - size / 2,
                        y: y - size / 2,
                        width: size, height: size,
                        class: "river-stone"
                    }));

                    placed.push({ x, y });

                });

            }

        });

        svg.insertBefore(banks, map.querySelector("#riverBridges"));

        // Kleine landschapsdetails op de grasstroken.

        [
            [118, -232, 34, "tree-02.png"],
            [242, -231, 34, "tree-02.png"],
            [40, -74, 42, "tree-01.png"],
            [320, -74, 42, "tree-01.png"]
        ].forEach(([x, y, size, file]) => {

            if (routes.some(route => inWater(x, y, route, size / 2 + 5))) return;

            banks.append(element("image", {
                href: riverTerrainPath + file,
                x: x - size / 2,
                y: y - size / 2,
                width: size, height: size
            }));

        });

    }

    // De keuzeknoppen liggen op het water, net als de lessen.

    if (!document.getElementById("integratedForkStyle")) {

        const style = document.createElement("style");

        style.id = "integratedForkStyle";

        style.textContent = `
            #riverMap .river-branch-choice {
                position: absolute !important;
                transform: translate(-50%, -50%) !important;
                margin: 0 !important;
                width: 46px;
                height: 46px;
                min-width: 46px;
                min-height: 46px;
                padding: 8px !important;
                border-radius: 50% !important;
                border: 3px solid #D5A33E !important;
                background: #FFF4D6 !important;
                box-shadow: 0 3px 0 #654A30 !important;
                z-index: 12;
            }

            #riverMap .river-branch-choice:disabled {
                opacity: 1;
                border-color: #9D998C !important;
                background: #D9D5C9 !important;
            }

            .river-branch-choice img {
                width: 100%;
                height: 100%;
                object-fit: contain;
                image-rendering: pixelated;
                pointer-events: none;
            }

            .river-branch-choice .river-branch-name {
                position: absolute;
                top: calc(100% + 6px);
                left: 50%;
                transform: translateX(-50%);
                width: min(105px, 30vw);
                box-sizing: border-box;
                background: #FFF4D6;
                border: 2px solid #8B6B42;
                border-radius: 5px;
                padding: 5px 2px;
                font-size: 11px;
                line-height: 1.3;
                overflow-wrap: anywhere;
                pointer-events: none;
            }
        `;

        document.head.append(style);

    }

    map.querySelectorAll(".river-branch-choice").forEach(button => button.remove());

    const view = svg.viewBox.baseVal;

    Array.from(buttons).forEach((button, index) => {

        const name = button.children[1].textContent;
        const status = button.children[2].textContent;

        button.classList.add("river-branch-choice");

        button.setAttribute("aria-label", name + ". " + status);
        button.title = status;

        button.style.left = ([55, 180, 305][index] / view.width * 100) + "%";
        button.style.top = (50 / view.height * 100) + "%";

        button.innerHTML = `
            <img src="assets/icons/${button.disabled ? "lesson-locked.png" : "lesson.png"}" alt="">
            <span class="river-branch-name"></span>
        `;

        button.querySelector(".river-branch-name").textContent = name;

        map.append(button);

    });

}

// ========================================
// OCTUNO - VAKANTIERIVIER: MEDITERRANE KUST
// ========================================
// Deze functie wordt uitsluitend aangeroepen voor rivier "holiday".
// De bestaande kaart, lesknoppen en voortgang worden niet gewijzigd.

function renderHolidayWorld(map, path, length, width, height, locations) {

    const NS = "http://www.w3.org/2000/svg";
    const assets = "assets/worlds/italian/rivers/holiday/terrain/";
    const svg = map.querySelector("svg");
    const defs = svg.querySelector("defs");
    const scenery = map.querySelector("#riverLandmarks");
    const details = map.querySelector("#riverDecorations");

    const el = (tag, attrs = {}) => {
        const node = document.createElementNS(NS, tag);
        Object.entries(attrs).forEach(([key, value]) => node.setAttribute(key, value));
        return node;
    };

    // ========================================
    // GEHELE VAKANTIERIVIER: ZAND EN SCHELPJES
    // ========================================

    const ground = svg.querySelector("#riverGrassTexture");
    const groundImage = ground.querySelector("image");

    ground.setAttribute("width", "192");
    ground.setAttribute("height", "192");

    groundImage.setAttribute(
        "href",
        assets + "sand-shells.png"
    );

    groundImage.setAttribute("width", "192");
    groundImage.setAttribute("height", "192");

    const background = svg.querySelector('rect[fill="#8FBF65"]');

    if (background) {
        background.setAttribute("fill", "#E8CC91");
    }

    // De negen sprites komen uit één transparant PNG-bestand.
    // Elke cel heeft een exacte afmeting van 418 × 418 pixels.
    // Het SVG-symbol begrenst de cel: geen aparte crops nodig.
    const names = [
        "beach", "camping", "village",
        "hotel", "cafe", "lighthouse",
        "palms", "sailboat", "gelato"
    ];

    names.forEach((name, i) => {
        const col = i % 3, row = Math.floor(i / 3);
        const symbol = el("symbol", {
            id: "holidaySprite-" + name,
            viewBox: `${col * 418} ${row * 418} 418 418`,
            overflow: "hidden", preserveAspectRatio: "xMidYMid meet"
        });
        symbol.append(el("image", {
            href: assets + "holiday-sprites.png",
            x: 0, y: 0, width: 1254, height: 1254,
            "image-rendering": "pixelated",
            preserveAspectRatio: "none"
        }));
        defs.append(symbol);
    });

    function sprite(group, name, x, y, w, h = w) {
        const node = el("use", {
            href: "#holidaySprite-" + name,
            x, y, width: w, height: h,
            "pointer-events": "none"
        });
        group.append(node);
        return node;
    }

    const occupied = [];

    function remember(x, y, w, h) {
        occupied.push({ x, y, w, h });
    }

    // Houd havens en bruggen vrij van decoraties.
    map.querySelectorAll("#riverBridges image, #riverHarbors image").forEach(image => {
        remember(
            Number(image.getAttribute("x")), Number(image.getAttribute("y")),
            Number(image.getAttribute("width")), Number(image.getAttribute("height"))
        );
    });

    const points = locations.map((location, i) => {
        const distance = length * (i + 1) / (locations.length + 1);
        const point = path.getPointAtLength(distance);
        remember(point.x - 56, point.y - 28, 112, 80);
        return { x: point.x, y: point.y, distance, location };
    });

    // De eindproef krijgt de grote Italiaanse kuststad.
    const final = points.find(p => p.location.lesson.isRiverFinal);
    let cityBounds = null;
    if (final) {
        const finalBridge = map.querySelector("#riverBridges").lastElementChild;
        if (finalBridge) finalBridge.remove();
        const cityWidth = Math.min(350, width - 10);
        const cityHeight = cityWidth * 2 / 3;
        const x = (width - cityWidth) / 2;
        const y = Math.max(0, final.y - cityHeight / 2);
        cityBounds = { x, y, w: cityWidth, h: cityHeight };
        const city = el("image", {
            id: "holidayFinalCity",
            href: assets + "holiday-final-city.png",
            x, y, width: cityWidth, height: cityHeight,
            preserveAspectRatio: "none", "pointer-events": "none"
        });
        // Boven de bestaande oeverstenen en decoratie, onder Octuno en lesknoppen.
        svg.append(city);
        remember(x, y, cityWidth, cityHeight);
    }

    // Sample de middenlijn om de volledige sprite buiten het water
    // en de stenen te houden. Geen willekeur per schermverversing.
    const samples = [];
    for (let d = 0; d < length; d += 5) samples.push(path.getPointAtLength(d));
    samples.push(path.getPointAtLength(length));

    function valid(x, y, w, h, gap = 7) {
        if (x < 4 || x + w > width - 4 || y < 5 || y + h > height - 5) return false;
        if (occupied.some(o =>
            x < o.x + o.w + gap && x + w + gap > o.x &&
            y < o.y + o.h + gap && y + h + gap > o.y
        )) return false;
        // Exacte rechthoek-tot-middenlijn-afstand.
        return !samples.some(p => {
            const dx = Math.max(x - p.x, 0, p.x - x - w);
            const dy = Math.max(y - p.y, 0, p.y - y - h);
            return dx * dx + dy * dy < 60 * 60;
        });
    }

    function placeLand(name, desiredY, size, seed, group = scenery) {
        const side = riverRandom(seed) < .5 ? 1 : -1;
        const offsets = [0, -18, 18, -36, 36, -54, 54, -78, 78];
        // Zoek eerst de gewenste plek en zo nodig de andere oever.
        for (const offset of offsets) {
            const y = Math.round(desiredY + offset - size / 2);
            for (let pass = 0; pass < 2; pass++) {
                const right = side * (pass ? -1 : 1) > 0;
                for (let i = 0; i <= width - size - 8; i += 5) {
                    const x = right ? width - size - 4 - i : 4 + i;
                    if (!valid(x, y, size, size)) continue;
                    sprite(group, name, x, y, size);
                    remember(x, y, size, size);
                    return true;
                }
            }
        }
        return false;
    }

    // Specifieke omgevingen bij de lesgroepen en taalhavens.
    // Beginnend beneden, van restaurant en reizen tot kust en uitstapjes.
    const landmarkOrder = [
        "cafe", "village", "hotel", "hotel", "camping",
        "beach", "village", "lighthouse", "hotel",
        "village", "gelato", "cafe", "village",
        "lighthouse", "hotel", "beach", "camping", "gelato"
    ];

    let normal = 0;
    for (let i = 0; i < points.length; i++) {
        const p = points[i];
        if (p.location.lesson.isRiverFinal) continue;
        if (p.location.lesson.type === "review") {
            placeLand("village", p.y + 55, 92, 4200 + i);
        } else if (p.location.lesson.type === "checkpoint-test") {
            placeLand("lighthouse", p.y - 82, 64, 4300 + i);
        } else {
            const name = landmarkOrder[normal++ % landmarkOrder.length];
            const size = name === "lighthouse" ? 65 : 84;
            placeLand(name, p.y - 18, size, 4400 + i);
        }
    }

    // Extra strandjes en campings tussen de landmarks.
    // Afwisselende palmclusters en een paar kleine strandkiosken.
    for (let y = height - 80, i = 0; y > 45; y -= 125, i++) {
        const choice = ["palms", "palms", "beach", "gelato", "palms"][i % 5];
        const size = choice === "palms" ? 45 : choice === "beach" ? 75 : 55;
        placeLand(choice, y, size, 5500 + i, details);
    }

    // Kleine zeilbootjes tussen de lessen, afwisselend langs beide oevers.
    // De centrale route blijft vrij voor de mascotte.
    for (let i = 1; i < points.length; i += 3) {
        const current = points[i - 1], next = points[i];
        if (next.location.lesson.isRiverFinal) continue;
        const d = (current.distance + next.distance) / 2;
        const center = path.getPointAtLength(d);
        const a = path.getPointAtLength(Math.max(0, d - 2));
        const b = path.getPointAtLength(Math.min(length, d + 2));
        const magnitude = Math.hypot(b.x - a.x, b.y - a.y);
        if (!magnitude) continue;
        const side = i % 2 ? 1 : -1;
        const x = center.x - (b.y - a.y) / magnitude * 28 * side - 15;
        const y = center.y + (b.x - a.x) / magnitude * 28 * side - 20;
        if (cityBounds && y + 40 > cityBounds.y && y < cityBounds.y + cityBounds.h) continue;
        if (occupied.some(o => x < o.x + o.w && x + 30 > o.x && y < o.y + o.h && y + 40 > o.y)) continue;
        sprite(details, "sailboat", x, y, 30, 40);
    }

    map.classList.add("river-holiday-world");
}

// ========================================
// OCTUNO - WERKRIVIER: INDUSTRIE EN WERK
// ========================================

function renderWorkWorld(map, path, length, width, height, locations) {

    const NS = "http://www.w3.org/2000/svg";
    const assets = "assets/worlds/italian/rivers/work/terrain/";
    const svg = map.querySelector("svg");
    const defs = svg.querySelector("defs");
    const scenery = map.querySelector("#riverLandmarks");
    const details = map.querySelector("#riverDecorations");

    const el = (tag, attrs = {}) => {
        const node = document.createElementNS(NS, tag);
        Object.entries(attrs).forEach(([key, value]) => node.setAttribute(key, value));
        return node;
    };

    // ========================================
    // GEHELE WERKRIVIER: STRAATSTENEN
    // ========================================

    const ground = svg.querySelector("#riverGrassTexture");
    const groundImage = ground.querySelector("image");

    ground.setAttribute("width", "192");
    ground.setAttribute("height", "192");

    groundImage.setAttribute(
        "href",
        assets + "work-paving.png"
    );

    groundImage.setAttribute("width", "192");
    groundImage.setAttribute("height", "192");

    const background = svg.querySelector('rect[fill="#8FBF65"]');

    if (background) {
        background.setAttribute("fill", "#AAA198");
    }

    // De transparante spritesheet bevat negen afzonderlijke afbeeldingen.
    const names = [
        "garage", "warehouse", "factory",
        "office", "shop", "truck",
        "park", "forklift", "construction"
    ];

    const cols = [0, 421, 842, 1263];
    const rows = [0, 432, 858, 1246];

    names.forEach((name, i) => {
        const col = i % 3, row = Math.floor(i / 3);
        const symbol = el("symbol", {
            id: "workSprite-" + name,
            viewBox: `${cols[col]} ${rows[row]} ${cols[col+1]-cols[col]} ${rows[row+1]-rows[row]}`,
            overflow: "hidden", preserveAspectRatio: "xMidYMid meet"
        });
        symbol.append(el("image", {
            href: assets + "work-sprites.png",
            x: 0, y: 0, width: 1263, height: 1246,
            "image-rendering": "pixelated",
            preserveAspectRatio: "none"
        }));
        defs.append(symbol);
    });

    // Alle gewone Brugwachtersproeven krijgen een metalen brug.
    map.querySelectorAll("#riverBridges image").forEach(image => {
        image.setAttribute("href", assets + "work-bridge.png");
    });

    function sprite(group, name, x, y, w, h = w) {
        const node = el("use", {
            href: "#workSprite-" + name,
            x, y, width: w, height: h,
            "pointer-events": "none"
        });
        group.append(node);
        return node;
    }

    const occupied = [];

    function remember(x, y, w, h) {
        occupied.push({ x, y, w, h });
    }

    // Houd havens en bruggen vrij van decoraties.
    map.querySelectorAll("#riverBridges image, #riverHarbors image").forEach(image => {
        remember(
            Number(image.getAttribute("x")), Number(image.getAttribute("y")),
            Number(image.getAttribute("width")), Number(image.getAttribute("height"))
        );
    });

    const points = locations.map((location, i) => {
        const distance = length * (i + 1) / (locations.length + 1);
        const point = path.getPointAtLength(distance);
        remember(point.x - 56, point.y - 28, 112, 80);
        return { x: point.x, y: point.y, distance, location };
    });

    // De eindproef krijgt de grote Italiaanse industriestad.
    const final = points.find(p => p.location.lesson.isRiverFinal);
    if (final) {
        const finalBridge = map.querySelector("#riverBridges").lastElementChild;
        if (finalBridge) finalBridge.remove();
        const cityWidth = Math.min(350, width - 10);
        const cityHeight = cityWidth * 2 / 3;
        const x = (width - cityWidth) / 2;
        const y = Math.max(0, final.y - cityHeight / 2);
        const city = el("image", {
            id: "workFinalCity",
            href: assets + "work-final-city.png",
            x, y, width: cityWidth, height: cityHeight,
            preserveAspectRatio: "none", "pointer-events": "none"
        });
        // Boven de bestaande oeverstenen en decoratie, onder Octuno en lesknoppen.
        svg.append(city);
        remember(x, y, cityWidth, cityHeight);
    }

    // Sample de middenlijn om de volledige sprite buiten het water
    // en de stenen te houden. Geen willekeur per schermverversing.
    const samples = [];
    for (let d = 0; d < length; d += 5) samples.push(path.getPointAtLength(d));
    samples.push(path.getPointAtLength(length));

    function valid(x, y, w, h, gap = 7) {
        if (x < 4 || x + w > width - 4 || y < 5 || y + h > height - 5) return false;
        if (occupied.some(o =>
            x < o.x + o.w + gap && x + w + gap > o.x &&
            y < o.y + o.h + gap && y + h + gap > o.y
        )) return false;
        // Exacte rechthoek-tot-middenlijn-afstand.
        return !samples.some(p => {
            const dx = Math.max(x - p.x, 0, p.x - x - w);
            const dy = Math.max(y - p.y, 0, p.y - y - h);
            return dx * dx + dy * dy < 60 * 60;
        });
    }

    function placeLand(name, desiredY, size, seed, group = scenery) {
        const side = riverRandom(seed) < .5 ? 1 : -1;
        const offsets = [0, -18, 18, -36, 36, -54, 54, -78, 78];
        // Zoek eerst de gewenste plek en zo nodig de andere oever.
        for (const offset of offsets) {
            const y = Math.round(desiredY + offset - size / 2);
            for (let pass = 0; pass < 2; pass++) {
                const right = side * (pass ? -1 : 1) > 0;
                for (let i = 0; i <= width - size - 8; i += 5) {
                    const x = right ? width - size - 4 - i : 4 + i;
                    if (!valid(x, y, size, size)) continue;
                    sprite(group, name, x, y, size);
                    remember(x, y, size, size);
                    return true;
                }
            }
        }
        return false;
    }

    // Werkplekken bij de lessen, van werkplaats tot kantoor.
    const landmarkOrder = [
        "garage", "factory", "office", "garage", "garage",
        "warehouse", "truck", "shop", "office", "construction",
        "office", "warehouse", "office", "office", "factory"
    ];

    let normal = 0;
    for (let i = 0; i < points.length; i++) {
        const p = points[i];
        if (p.location.lesson.isRiverFinal) continue;
        if (p.location.lesson.type === "review") {
            placeLand("warehouse", p.y + 55, 92, 4200 + i);
        } else if (p.location.lesson.type === "checkpoint-test") {
            placeLand("factory", p.y - 82, 82, 4300 + i);
        } else {
            const name = landmarkOrder[normal++ % landmarkOrder.length];
            const size = name === "truck" ? 65 : 90;
            placeLand(name, p.y - 18, size, 4400 + i);
        }
    }

    // Tussen de werkplekken: voertuigen, bouwplaatsen en groenstroken.
    for (let y = height - 80, i = 0; y > 45; y -= 125, i++) {
        const choice = ["park", "truck", "forklift", "construction", "shop"][i % 5];
        const size = choice === "park" ? 60 : choice === "construction" ? 82
            : choice === "shop" ? 72 : 54;
        placeLand(choice, y, size, 5500 + i, details);
    }

    map.classList.add("river-work-world");
}


function renderLeisureWorld(map, path, length, width, height, locations) {

    const NS = "http://www.w3.org/2000/svg";
    const assets = "assets/worlds/italian/rivers/leisure/terrain/";
    const svg = map.querySelector("svg");
    const defs = svg.querySelector("defs");
    const scenery = map.querySelector("#riverLandmarks");
    const details = map.querySelector("#riverDecorations");

    const el = (tag, attrs = {}) => {
        const node = document.createElementNS(NS, tag);
        Object.entries(attrs).forEach(([key, value]) => node.setAttribute(key, value));
        return node;
    };

    // ========================================
    // GEHELE VRIJETIJDSRIVIER: PARKLANDSCHAP
    // ========================================

    const ground = svg.querySelector("#riverGrassTexture");
    const groundImage = ground.querySelector("image");

    ground.setAttribute("width", "192");
    ground.setAttribute("height", "192");

    groundImage.setAttribute(
        "href",
        assets + "leisure-park.png"
    );

    groundImage.setAttribute("width", "192");
    groundImage.setAttribute("height", "192");

    const background = svg.querySelector('rect[fill="#8FBF65"]');

    if (background) {
        background.setAttribute("fill", "#91BD70");
    }

    // De transparante spritesheet bevat negen afzonderlijke afbeeldingen.
    const names = [
        "football", "tennis", "pool",
        "cafe", "music", "cinema",
        "park", "bikes", "picnic"
    ];

    const cols = [0, 438, 875, 1312];
    const rows = [0, 395, 795, 1199];

    names.forEach((name, i) => {
        const col = i % 3, row = Math.floor(i / 3);
        const symbol = el("symbol", {
            id: "leisureSprite-" + name,
            viewBox: `${cols[col]} ${rows[row]} ${cols[col+1]-cols[col]} ${rows[row+1]-rows[row]}`,
            overflow: "hidden", preserveAspectRatio: "xMidYMid meet"
        });
        symbol.append(el("image", {
            href: assets + "leisure-sprites.png",
            x: 0, y: 0, width: 1312, height: 1199,
            "image-rendering": "pixelated",
            preserveAspectRatio: "none"
        }));
        defs.append(symbol);
    });

    // Alle gewone Brugwachtersproeven krijgen een sierlijke stenen parkbrug.
    map.querySelectorAll("#riverBridges image").forEach(image => {
        image.setAttribute("href", assets + "leisure-bridge.png");
    });

    function sprite(group, name, x, y, w, h = w) {
        const node = el("use", {
            href: "#leisureSprite-" + name,
            x, y, width: w, height: h,
            "pointer-events": "none"
        });
        group.append(node);
        return node;
    }

    const occupied = [];

    function remember(x, y, w, h) {
        occupied.push({ x, y, w, h });
    }

    // Houd havens en bruggen vrij van decoraties.
    map.querySelectorAll("#riverBridges image, #riverHarbors image").forEach(image => {
        remember(
            Number(image.getAttribute("x")), Number(image.getAttribute("y")),
            Number(image.getAttribute("width")), Number(image.getAttribute("height"))
        );
    });

    const points = locations.map((location, i) => {
        const distance = length * (i + 1) / (locations.length + 1);
        const point = path.getPointAtLength(distance);
        remember(point.x - 56, point.y - 28, 112, 80);
        return { x: point.x, y: point.y, distance, location };
    });

    // De eindproef krijgt de grote Italiaanse recreatiestad.
    const final = points.find(p => p.location.lesson.isRiverFinal);
    if (final) {
        const finalBridge = map.querySelector("#riverBridges").lastElementChild;
        if (finalBridge) finalBridge.remove();
        const cityWidth = Math.min(350, width - 10);
        const cityHeight = cityWidth * 2 / 3;
        const x = (width - cityWidth) / 2;
        const y = Math.max(0, final.y - cityHeight / 2);
        const city = el("image", {
            id: "leisureFinalCity",
            href: assets + "leisure-final-city.png",
            x, y, width: cityWidth, height: cityHeight,
            preserveAspectRatio: "none", "pointer-events": "none"
        });
        // Boven de bestaande oeverstenen en decoratie, onder Octuno en lesknoppen.
        svg.append(city);
        remember(x, y, cityWidth, cityHeight);
    }

    // Sample de middenlijn om de volledige sprite buiten het water
    // en de stenen te houden. Geen willekeur per schermverversing.
    const samples = [];
    for (let d = 0; d < length; d += 5) samples.push(path.getPointAtLength(d));
    samples.push(path.getPointAtLength(length));

    function valid(x, y, w, h, gap = 7) {
        if (x < 4 || x + w > width - 4 || y < 5 || y + h > height - 5) return false;
        if (occupied.some(o =>
            x < o.x + o.w + gap && x + w + gap > o.x &&
            y < o.y + o.h + gap && y + h + gap > o.y
        )) return false;
        // Exacte rechthoek-tot-middenlijn-afstand.
        return !samples.some(p => {
            const dx = Math.max(x - p.x, 0, p.x - x - w);
            const dy = Math.max(y - p.y, 0, p.y - y - h);
            return dx * dx + dy * dy < 60 * 60;
        });
    }

    function placeLand(name, desiredY, size, seed, group = scenery) {
        const side = riverRandom(seed) < .5 ? 1 : -1;
        const offsets = [0, -18, 18, -36, 36, -54, 54, -78, 78];
        // Zoek eerst de gewenste plek en zo nodig de andere oever.
        for (const offset of offsets) {
            const y = Math.round(desiredY + offset - size / 2);
            for (let pass = 0; pass < 2; pass++) {
                const right = side * (pass ? -1 : 1) > 0;
                for (let i = 0; i <= width - size - 8; i += 5) {
                    const x = right ? width - size - 4 - i : 4 + i;
                    if (!valid(x, y, size, size)) continue;
                    sprite(group, name, x, y, size);
                    remember(x, y, size, size);
                    return true;
                }
            }
        }
        return false;
    }

    // Recreatieplekken bij de lessen.
    const landmarkOrder = [
        "picnic", "park", "music", "cafe", "football",
        "park", "bikes", "pool", "music", "cinema",
        "tennis", "cafe", "picnic", "music", "park"
    ];

    let normal = 0;
    for (let i = 0; i < points.length; i++) {
        const p = points[i];
        if (p.location.lesson.isRiverFinal) continue;
        if (p.location.lesson.type === "review") {
            placeLand("cafe", p.y + 55, 92, 4200 + i);
        } else if (p.location.lesson.type === "checkpoint-test") {
            placeLand("park", p.y - 82, 82, 4300 + i);
        } else {
            const name = landmarkOrder[normal++ % landmarkOrder.length];
            const size = name === "bikes" ? 76 : 96;
            placeLand(name, p.y - 18, size, 4400 + i);
        }
    }

    // Tussen de recreatieplekken: kleine parkjes en sportterreinen.
    for (let y = height - 80, i = 0; y > 45; y -= 125, i++) {
        const choice = ["park", "tennis", "picnic", "bikes", "cafe"][i % 5];
        const size = choice === "park" ? 60 : choice === "tennis" ? 80
            : choice === "cafe" ? 72 : 60;
        placeLand(choice, y, size, 5500 + i, details);
    }

    map.classList.add("river-leisure-world");
}
