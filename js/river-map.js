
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
        .filter(item => item.lesson.riverId === "basic");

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
        const bend = 115 * direction;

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

            <!-- Grafische landschapslagen -->

            <g id="riverStones"></g>
            <g id="riverBridges"></g>
            <g id="riverTrees"></g>
            <g id="riverLandmarks"></g>
            <g id="riverDecorations"></g>

        </svg>
    `;

    const path = map.querySelector("#riverCenterLine");
    const length = path.getTotalLength();

    // Landschap toevoegen

    renderRiverStones(map, path, length);

    renderRiverBridges(
        map, path, length, locations
    );

    renderRiverTrees(
        map, path, length, width, height
    );

    renderRiverDecorations(
        map, path, length, width, height, locations, true
    );

    renderRiverDecorations(
        map, path, length, width, height, locations
    );

    // Lesknoppen op de middenlijn plaatsen

    locations.forEach((location, position) => {

        const distance =
            length * (position + 1) / (locations.length + 1);

        const point = path.getPointAtLength(distance);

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

    const value =
        Math.sin(seed * 127.1 + 311.7) * 43758.5453;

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

    const bridgeWidth = 152;
    const bridgeHeight = 64;

    locations.forEach((location, position) => {

        // Alleen bruggen bij checkpointtoetsen

        if (location.lesson.type !== "checkpoint-test") {
            return;
        }

        const distance =
            length * (position + 1) / (locations.length + 1);

        const point = path.getPointAtLength(distance);

        const previous = path.getPointAtLength(
            Math.max(0, distance - 2)
        );

        const next = path.getPointAtLength(
            Math.min(length, distance + 2)
        );

        const dx = next.x - previous.x;
        const dy = next.y - previous.y;

        if (Math.hypot(dx, dy) === 0) return;

        // Brug loodrecht op de rivier draaien

        const angle =
            Math.atan2(dx, -dy) * 180 / Math.PI;

        const bridge = document.createElementNS(
            svgNS,
            "image"
        );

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
// BOMEN OP HET LANDSCHAP
// ========================================

function renderRiverTrees(map, path, length, width, height) {

    const group = map.querySelector("#riverTrees");

    const svgNS = "http://www.w3.org/2000/svg";

    const treeFiles = [
        "tree-01.png",
        "tree-01.png",
        "tree-01.png",
        "tree-02.png",
        "tree-03.png"
    ];

    const minTreeSize = 45;
    const maxTreeSize = 75;

    const treeSpacing = 8;
    const riverClearance = 85;

    const treeAttempts = Math.ceil(height / 12);

    // Rivierpunten verzamelen

    const samples = [];

    for (let d = 0; d < length; d += 5) {

        samples.push(path.getPointAtLength(d));

    }

    samples.push(path.getPointAtLength(length));

    const placed = [];

    const fragment = document.createDocumentFragment();

    for (let i = 1; i <= treeAttempts; i++) {

        // Willekeurige boomgrootte

        const size =
            minTreeSize +
            riverRandom(i * 7 + 1) *
            (maxTreeSize - minTreeSize);

        // Willekeurige positie

        const x =
            size / 2 + 5 +
            riverRandom(i * 7 + 2) *
            (width - size - 10);

        const y =
            size / 2 + 5 +
            riverRandom(i * 7 + 3) *
            (height - size - 10);

        // Afstand tot de rivier controleren

        const tooCloseToRiver = samples.some(point =>

            Math.hypot(
                point.x - x,
                point.y - y
            ) < riverClearance + size / Math.SQRT2

        );

        if (tooCloseToRiver) continue;

        // Overlappingen voorkomen

        const overlapsTree = placed.some(tree =>

            Math.abs(tree.x - x) <
                (tree.size + size) / 2 + treeSpacing
            &&
            Math.abs(tree.y - y) <
                (tree.size + size) / 2 + treeSpacing

        );

        if (overlapsTree) continue;

        const fileIndex = Math.floor(
            riverRandom(i * 7 + 4) * treeFiles.length
        );

        const tree = document.createElementNS(
            svgNS,
            "image"
        );

        tree.setAttribute(
            "href",
            riverTerrainPath + treeFiles[fileIndex]
        );

        tree.setAttribute("x", x - size / 2);
        tree.setAttribute("y", y - size / 2);

        tree.setAttribute("width", size);
        tree.setAttribute("height", size);

        tree.setAttribute(
            "preserveAspectRatio",
            "xMidYMax meet"
        );

        tree.setAttribute("class", "river-tree");

        fragment.appendChild(tree);

        placed.push({
            x,
            y,
            size
        });

    }

    group.appendChild(fragment);
}

// ========================================
// LANDSCHAPSDECORATIES EN TOSCANE
// ========================================

function renderRiverDecorations(
    map,
    path,
    length,
    width,
    height,
    locations,
    landmarks = false
) {

    const group = map.querySelector(
        landmarks ? "#riverLandmarks" : "#riverDecorations"
    );

    const svgNS = "http://www.w3.org/2000/svg";

    // Toscaanse huisjes, wijngaarden en olijfbomen

    const types = landmarks ? [

        { file: "farmhouse-01.png", min: 48, max: 64 },

        { file: "house-01.png", min: 44, max: 60 },

        { file: "vineyard-01.png", min: 48, max: 66 },

        { file: "house-02.png", min: 46, max: 64 },

        { file: "house-03.png", min: 44, max: 60 },

        { file: "olive-01.png", min: 42, max: 60 }

    ] : [

        // Kleine landschapsdecoraties

        { file: "bush-01.png", min: 22, max: 38 },

        { file: "mushroom-01.png", min: 12, max: 22 },

        { file: "stump-01.png", min: 20, max: 30 },

        { file: "rock-01.png", min: 22, max: 38 }

    ];

    // Instellingen van de landschapsdecoraties

    const decorationSpacing = landmarks ? 8 : 6;

    const decorationsPerTree = 3;

    const landmarkSpacing = 300;

    const maxLandmarks = 15;

    const trees = map.querySelectorAll("#riverTrees image");

    const target = landmarks
        ? Math.min(
            maxLandmarks,
            Math.ceil(height / landmarkSpacing)
        )
        : Math.ceil(trees.length * decorationsPerTree);

    const occupied = [];

    // Bomen, stenen en Toscaanse elementen
    // als obstakels onthouden

    map.querySelectorAll(
        "#riverTrees image, #riverStones image, #riverLandmarks image"
    ).forEach(image => {

        occupied.push({
            x: Number(image.getAttribute("x")),
            y: Number(image.getAttribute("y")),
            w: Number(image.getAttribute("width")),
            h: Number(image.getAttribute("height"))
        });

    });

    // Extra ruimte rond lesknoppen en bruggen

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

        // Extra ruimte rond checkpointbruggen

        if (location.lesson.type === "checkpoint-test") {

            occupied.push({
                x: point.x - 85,
                y: point.y - 85,
                w: 170,
                h: 170
            });

        }

    });

    // Rivierpunten verzamelen

    const samples = [];

    for (let d = 0; d < length; d += 5) {

        samples.push(path.getPointAtLength(d));

    }

    samples.push(path.getPointAtLength(length));

    const fragment = document.createDocumentFragment();

    let placed = 0;

    let lastPlacedSection = -1;

    // Decoraties plaatsen

    const attempts = Math.max(
        target * (landmarks ? 150 : 35),
        100
    );

    for (let i = 0; i < attempts; i++) {

        if (placed >= target) break;

        const section = Math.floor(i / 150);

        if (
            landmarks &&
            section === lastPlacedSection
        ) continue;

        if (
            landmarks &&
            section >= target
        ) break;

        const seed =
            (landmarks ? 200000 : 100000) + i * 7;

        // Afbeelding kiezen

        const type = landmarks
            ? types[section % types.length]
            : types[Math.floor(
                riverRandom(seed + 1) * types.length
            )];

        // Grootte bepalen

        const size =
            type.min +
            riverRandom(seed + 2) *
            (type.max - type.min);

        // Horizontale positie

        const x =
            5 +
            riverRandom(seed + 3) *
            (width - size - 10);

        // Grotere elementen verspreiden over de hele kaart

        const sectionHeight =
            height / Math.max(1, target);

        const y = landmarks
            ? section * sectionHeight + 5 +
                riverRandom(seed + 4) *
                Math.max(0, sectionHeight - size - 10)
            : 5 +
                riverRandom(seed + 4) *
                (height - size - 10);

        const cx = x + size / 2;
        const cy = y + size / 2;

        // Voorkomen dat decoraties in het water staan

        const inWater = samples.some(point =>

            Math.hypot(
                point.x - cx,
                point.y - cy
            ) < 49 + 4 + size / Math.SQRT2

        );

        if (inWater) continue;

        // Overlappingen voorkomen

        const overlaps = occupied.some(item =>

            x < item.x + item.w + decorationSpacing &&
            x + size + decorationSpacing > item.x &&
            y < item.y + item.h + decorationSpacing &&
            y + size + decorationSpacing > item.y

        );

        if (overlaps) continue;

        // Afbeelding toevoegen

        const decoration = document.createElementNS(
            svgNS,
            "image"
        );

        decoration.setAttribute(
            "href",
            riverTerrainPath + type.file
        );

        decoration.setAttribute("x", x);
        decoration.setAttribute("y", y);

        decoration.setAttribute("width", size);
        decoration.setAttribute("height", size);

        decoration.setAttribute(
            "preserveAspectRatio",
            "xMidYMax meet"
        );

        decoration.setAttribute(
            "class",
            landmarks
                ? "river-landmark"
                : "river-decoration"
        );

        fragment.appendChild(decoration);

        occupied.push({
            x,
            y,
            w: size,
            h: size
        });

        placed++;

        if (landmarks) {

            lastPlacedSection = section;

        }

    }

    group.appendChild(fragment);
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

        button.setAttribute(
            "aria-label",
            lesson.title
        );

        button.classList.toggle(
            "completed",
            completed
        );

        button.classList.toggle(
            "locked",
            !unlocked
        );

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
