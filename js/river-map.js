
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
        .filter(item =>
    item.lesson.riverId ===
    (window.octunoActiveRiver || "basic")
);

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

            <!-- Achtergrond -->

            <rect width="${width}"
                  height="${height}"
                  fill="#8FBF65"/>

            <rect width="${width}"
                  height="${height}"
                  fill="url(#riverGrassTexture)"/>

            <!-- Rivier -->

            <path d="${riverPath}"
                  fill="none"
                  stroke="#0759A0"
                  stroke-width="98"/>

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
            <g id="riverHarbors"></g>
            <g id="riverTowns"></g>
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

    renderRiverHarbors(
        map, path, length, width, locations
    );

    renderRiverTowns(
        map, path, length, width, height, locations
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

        const normalX = -dy / magnitude;
        const normalY = dx / magnitude;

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
// HORIZONTALE CHECKPOINTBRUGGEN
// ========================================


// ========================================
// CHECKPOINTBRUGGEN EN GROTE RIVIERSTAD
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

        // ========================================
        // GROTE RIVIERPROEF - VESTINGSTAD
        // ========================================

        if (
            location.lesson.isRiverFinal &&
            location.lesson.riverId === "basic"
        ) {

            const city = document.createElementNS(
                svgNS,
                "image"
            );

            city.id = "riverFinalCity";

            city.setAttribute(
                "href",
                riverTerrainPath + "river-city-01.png"
            );

            city.setAttribute("x", 5);
            city.setAttribute("y", point.y - 166);

            city.setAttribute("width", 350);
            city.setAttribute("height", 228);

            city.setAttribute(
                "preserveAspectRatio",
                "none"
            );

            city.setAttribute(
                "pointer-events",
                "none"
            );

            // De stad boven het bestaande landschap plaatsen.

            map.querySelector("svg").appendChild(city);

            return;

        }

        // ========================================
        // NORMALE BRUGWACHTERSPROEVEN
        // ========================================

        const previous = path.getPointAtLength(
            Math.max(0, distance - 2)
        );

        const next = path.getPointAtLength(
            Math.min(length, distance + 2)
        );

        const dx = next.x - previous.x;
        const dy = next.y - previous.y;

        if (Math.hypot(dx, dy) === 0) return;

        const angle = 0;

        const bridge = document.createElementNS(
            svgNS,
            "image"
        );

        bridge.setAttribute(
            "href",
            riverTerrainPath + "bridge-01.png"
        );

        bridge.setAttribute(
            "x",
            point.x - bridgeWidth / 2
        );

        bridge.setAttribute(
            "y",
            point.y - bridgeHeight / 2
        );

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

    // De middenlijn van het nieuwe stadskanaal.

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
// HORIZONTALE TAALHAVENS
// ========================================

function renderRiverHarbors(
    map, path, length, width, locations
) {

    const group = map.querySelector("#riverHarbors");

    const svgNS = "http://www.w3.org/2000/svg";

    const harborWidth = 104;
    const harborHeight = 68;
    const harborOffset = 16;

    locations.forEach((location, position) => {

        // Alleen bij samenvattingen

        if (location.lesson.type !== "review") return;

        const distance =
            length * (position + 1) / (locations.length + 1);

        const point = path.getPointAtLength(distance);

        // Kies de oever met de meeste beschikbare ruimte

        const side = point.x >= width / 2 ? -1 : 1;

        const centerX =
            point.x + side * (harborOffset + harborWidth / 2);

        const centerY = point.y - 6;

        const harbor = document.createElementNS(
            svgNS,
            "image"
        );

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

        // Steiger spiegelen op de rechteroever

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

function renderRiverTowns(
    map, path, length, width, height, locations
) {

    const group = map.querySelector("#riverTowns");

    const svgNS = "http://www.w3.org/2000/svg";

    const townSize = 96;
    const minTownSize = 72;
    const townSpacing = 5;

    // Bestaande objecten als obstakels onthouden

    const occupied = Array.from(map.querySelectorAll(
        "#riverStones image, #riverBridges image, #riverHarbors image"
    )).map(image => ({

        x: Number(image.getAttribute("x")),
        y: Number(image.getAttribute("y")),
        w: Number(image.getAttribute("width")),
        h: Number(image.getAttribute("height"))

    }));

    // Rivierpunten verzamelen

    const samples = [];

    for (let d = 0; d < length; d += 5) {

        samples.push(path.getPointAtLength(d));

    }

    samples.push(path.getPointAtLength(length));

    // Lesknoppen en labels vrijhouden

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

    });

    // Dorpjes plaatsen bij samenvattingen

    locations.forEach((location, position) => {

        if (location.lesson.type !== "review") return;

        const point = path.getPointAtLength(
            length * (position + 1) / (locations.length + 1)
        );

        const side = point.x >= width / 2 ? -1 : 1;

        // Zoek een geschikte plek naast de haven

        for (
            let size = townSize;
            size >= minTownSize;
            size -= 8
        ) {

            const w = size;
            const h = size * 0.8;

            for (
                const dy of [-75, 75, -100, 100, -125, 125]
            ) {

                for (
                    const offset of [124, 142, 106, 160, 88]
                ) {

                    const x =
                        point.x + side * offset - w / 2;

                    const y =
                        point.y + dy - h / 2;

                    // Binnen de kaart blijven

                    if (
                        x < 5 ||
                        y < 5 ||
                        x + w > width - 5 ||
                        y + h > height - 5
                    ) continue;

                    // Voorkomen dat dorpjes in het water staan

                    const inWater = samples.some(p =>

                        Math.hypot(
                            Math.max(x - p.x, 0, p.x - x - w),
                            Math.max(y - p.y, 0, p.y - y - h)
                        ) < 53

                    );

                    if (inWater) continue;

                    // Overlappingen voorkomen

                    const overlaps = occupied.some(item =>

                        x < item.x + item.w + townSpacing &&
                        x + w + townSpacing > item.x &&
                        y < item.y + item.h + townSpacing &&
                        y + h + townSpacing > item.y

                    );

                    if (overlaps) continue;

                    // Dorpje toevoegen

                    const town = document.createElementNS(
                        svgNS,
                        "image"
                    );

                    town.setAttribute(
                        "href",
                        riverTerrainPath + "town-01.png"
                    );

                    town.setAttribute("x", x);
                    town.setAttribute("y", y);

                    town.setAttribute("width", w);
                    town.setAttribute("height", h);

                    town.setAttribute(
                        "preserveAspectRatio",
                        "xMidYMax meet"
                    );

                    town.setAttribute("class", "river-town");

                    group.appendChild(town);

                    occupied.push({ x, y, w, h });

                    return;

                }

            }

        }

        // Bij onvoldoende ruimte blijft alleen de haven staan.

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

    // Havens en dorpjes vrijhouden

    const harbors = Array.from(map.querySelectorAll(
        "#riverHarbors image, #riverTowns image"
    )).map(image => ({

        x: Number(image.getAttribute("x")),
        y: Number(image.getAttribute("y")),
        w: Number(image.getAttribute("width")),
        h: Number(image.getAttribute("height"))

    }));

    const fragment = document.createDocumentFragment();

    for (let i = 1; i <= treeAttempts; i++) {

        const size =
            minTreeSize +
            riverRandom(i * 7 + 1) *
            (maxTreeSize - minTreeSize);

        const x =
            size / 2 + 5 +
            riverRandom(i * 7 + 2) *
            (width - size - 10);

        const y =
            size / 2 + 5 +
            riverRandom(i * 7 + 3) *
            (height - size - 10);

        // Afstand tot de rivier

        const tooCloseToRiver = samples.some(point =>

            Math.hypot(
                point.x - x,
                point.y - y
            ) < riverClearance + size / Math.SQRT2

        );

        if (tooCloseToRiver) continue;

        // Overlappingen met andere bomen

        const overlapsTree = placed.some(tree =>

            Math.abs(tree.x - x) <
                (tree.size + size) / 2 + treeSpacing
            &&
            Math.abs(tree.y - y) <
                (tree.size + size) / 2 + treeSpacing

        );

        if (overlapsTree) continue;

        // Overlappingen met havens en dorpjes

        const overlapsHarbor = harbors.some(h =>

            x - size / 2 < h.x + h.w + 8 &&
            x + size / 2 + 8 > h.x &&
            y - size / 2 < h.y + h.h + 8 &&
            y + size / 2 + 8 > h.y

        );

        if (overlapsHarbor) continue;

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

        placed.push({ x, y, size });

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

    // Toscaanse huisjes en landschapselementen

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

    // Instellingen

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

    // Bestaande objecten als obstakels onthouden

    map.querySelectorAll(
        "#riverTrees image, #riverStones image, #riverLandmarks image, #riverHarbors image, #riverTowns image"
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

        const type = landmarks
            ? types[section % types.length]
            : types[Math.floor(
                riverRandom(seed + 1) * types.length
            )];

        const size =
            type.min +
            riverRandom(seed + 2) *
            (type.max - type.min);

        const x =
            5 +
            riverRandom(seed + 3) *
            (width - size - 10);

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

        // Water vrijhouden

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

// ========================================
// OCTUNO - ZWEMMENDE MASCOTTE
// ========================================

(function () {

    const svgNS = "http://www.w3.org/2000/svg";

    const mascotFile =
        "assets/worlds/italian/rivers/tuscany/terrain/octuno-swim.png";

    // Instellingen van Octuno

    const mascotSize = 46;
    const approachDistance = 110;
    const swimDuration = 1100;

    // ========================================
    // DOBBERANIMATIE
    // ========================================

    function addMascotStyle() {

        if (document.getElementById("riverMascotStyle")) {
            return;
        }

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

                0%, 100% {
                    transform: translateY(0);
                }

                50% {
                    transform: translateY(-3px);
                }

            }

            @media (prefers-reduced-motion: reduce) {

                #riverMascot image {
                    animation: none;
                }

            }
        `;

        document.head.appendChild(style);

    }

    // ========================================
    // OCTUNO OP DE KAART PLAATSEN
    // ========================================

    function startMascot() {

        const map = document.getElementById("riverMap");

        if (!map || map.querySelector("#riverMascot")) {
            return;
        }

        const svg = map.querySelector("svg");

        const path = map.querySelector("#riverCenterLine");

        if (!svg || !path) return;

        addMascotStyle();

        // Grafische laag voor de mascotte

        const group = document.createElementNS(
            svgNS,
            "g"
        );

        group.setAttribute("id", "riverMascot");
        group.setAttribute("aria-hidden", "true");
        group.setAttribute("pointer-events", "none");
        group.setAttribute("visibility", "hidden");

        const image = document.createElementNS(
            svgNS,
            "image"
        );

        image.setAttribute("href", mascotFile);

        image.setAttribute("x", -mascotSize / 2);
        image.setAttribute("y", -mascotSize / 2);

        image.setAttribute("width", mascotSize);
        image.setAttribute("height", mascotSize);

        image.setAttribute(
            "preserveAspectRatio",
            "xMidYMid meet"
        );

        group.appendChild(image);

        svg.appendChild(group);

        let currentDistance = null;
        let targetDistance = null;
        let currentFrame = 0;

        const reducedMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        );

        // ========================================
        // POSITIE VAN OCTUNO
        // ========================================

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

        // ========================================
        // NAAR DE VOLGENDE LES ZWEMMEN
        // ========================================

        function swimTo(destination) {

            if (destination === targetDistance) {
                return;
            }

            targetDistance = destination;

            if (currentFrame) {

                cancelAnimationFrame(currentFrame);

                currentFrame = 0;

            }

            // Bij de eerste keer direct op de juiste plek zetten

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

                // Soepel versnellen en afremmen

                const eased =
                    progress * progress * (3 - 2 * progress);

                setPosition(
                    from + (destination - from) * eased
                );

                if (progress < 1) {

                    currentFrame =
                        requestAnimationFrame(animate);

                } else {

                    currentFrame = 0;

                }

            }

            currentFrame =
                requestAnimationFrame(animate);

        }

        // ========================================
        // VOORTGANG CONTROLEREN
        // ========================================

        function updateMascot() {

            const buttons = Array.from(
                map.querySelectorAll(".river-location")
            );

            if (!buttons.length) return;

            // Eerstvolgende beschikbare les zoeken

            let target = buttons.find(button =>

                button.classList.contains("available")

            );

            const allCompleted = buttons.every(button =>

                button.classList.contains("completed")

            );

            // Als er geen beschikbare les meer is,
            // zoeken we de laatst voltooide les.

            if (!target) {

                target = buttons.slice().reverse().find(button =>

                    button.classList.contains("completed")

                );

            }

            if (!target) {

                if (currentFrame) {
                    cancelAnimationFrame(currentFrame);
                }

                currentFrame = 0;

                group.setAttribute(
                    "visibility",
                    "hidden"
                );

                targetDistance = null;

                return;

            }

            const length = path.getTotalLength();

            const position = buttons.indexOf(target);

            const lessonDistance =
                length * (position + 1) / (buttons.length + 1);

            // Voldoende afstand tot de lesknop houden

            const step =
                length / (buttons.length + 1);

            const gap = Math.min(
                approachDistance,
                step * 0.62
            );

            // Bij een afgeronde rivier voorbij de finish zwemmen

            const destination = Math.max(
                0,
                Math.min(
                    length,
                    lessonDistance + (allCompleted ? gap : -gap)
                )
            );

            group.setAttribute(
                "visibility",
                "visible"
            );

            swimTo(destination);

        }

        // ========================================
        // AUTOMATISCH VOORTGANG VOLGEN
        // ========================================

        const observer = new MutationObserver(
            updateMascot
        );

        observer.observe(map, {

            subtree: true,

            attributes: true,

            attributeFilter: ["class"]

        });
window.octunoStopRiverMascot = function () {

    observer.disconnect();

    if (currentFrame) {
        cancelAnimationFrame(currentFrame);
    }

    group.remove();

    window.octunoStopRiverMascot = null;

};
        updateMascot();

    }

    // ========================================
    // OCTUNO STARTEN
    // ========================================
window.octunoStartRiverMascot = startMascot;
    function init() {

        requestAnimationFrame(startMascot);

    }

    if (document.readyState === "loading") {

        document.addEventListener(
            "DOMContentLoaded",
            init,
            { once: true }
        );

    } else {

        init();

    }

})();

// ========================================
// OCTUNO - RIVIERSPLITSING EN RIVIERKEUZE
// ========================================

(function () {

    const storageKey = "octuno_active_river_it_v1";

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
            // Rivierkeuze werkt ook zonder opslag.
        }
    }

    // ========================================
    // STIJL VAN HET RIVIERMENU
    // ========================================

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

            #riverJunction h2,
            #riverChooser h2 {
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

            .river-choice-icon {
                font-size: 22px;
                margin-bottom: 5px;
            }

            .river-choice-status {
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

            #riverChooser[hidden],
            #riverJunction[hidden],
            #riverEmptyNotice[hidden],
            #riverMap[hidden] {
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

            .octuno-fork svg {
                width: 100%;
                height: 100%;
                display: block;
            }

        `;

        document.head.appendChild(style);

    }

    // ========================================
    // RIVIERNAVIGATIE STARTEN
    // ========================================

    function startNavigation() {

        const course = document.getElementById("course");
        const list = document.getElementById("lessonList");

        if (!course || !list ||
            document.getElementById("riverSwitchButton")) {
            return;
        }

        if (typeof riverRoutes === "undefined" ||
            typeof riverUnlocked !== "function" ||
            typeof renderRiverMap !== "function") {
            return;
        }

        addStyle();

        const entries = riverRoutes;

        const icons = {
            basic: "🌊",
            holiday: "🏖️",
            work: "💼",
            leisure: "⚽"
        };

        // ========================================
        // RIVIERSPLITSING
        // ========================================

        const junction = document.createElement("section");

        junction.id = "riverJunction";

        junction.innerHTML = `
            <h2>Riviersplitsing</h2>

            <div class="octuno-river-grid"></div>

            <div class="octuno-fork" aria-hidden="true">

                <svg viewBox="0 0 300 110"
                     preserveAspectRatio="none">

                    <path d="M150 108 V65
                             Q150 45 50 30 V0
                             M150 65 V0
                             M150 65
                             Q150 45 250 30 V0"
                          fill="none"
                          stroke="#8B6B42"
                          stroke-width="26"
                          stroke-linecap="round"/>

                    <path d="M150 108 V65
                             Q150 45 50 30 V0
                             M150 65 V0
                             M150 65
                             Q150 45 250 30 V0"
                          fill="none"
                          stroke="#5298C5"
                          stroke-width="22"
                          stroke-linecap="round"/>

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

        // ========================================
        // PERMANENTE RIVIERKNOP
        // ========================================

        const switchButton = document.createElement("button");

        switchButton.id = "riverSwitchButton";
        switchButton.type = "button";
        switchButton.textContent = "↔ Rivieren";

        switchButton.setAttribute("aria-expanded", "false");
        switchButton.setAttribute("aria-controls", "riverChooser");

        course.appendChild(switchButton);

        // ========================================
        // RIVIERKEUZEMENU
        // ========================================

        const chooser = document.createElement("section");

        chooser.id = "riverChooser";
        chooser.hidden = true;

        chooser.setAttribute("aria-label", "Kies je rivier");

        chooser.innerHTML = `
            <h2>Kies je rivier</h2>

            <div class="octuno-river-grid"></div>

            <button type="button" id="riverChooserClose">
                Sluiten
            </button>
        `;

        course.appendChild(chooser);

        const closeButton =
            chooser.querySelector("#riverChooserClose");

        function closeChooser() {

            chooser.hidden = true;

            switchButton.setAttribute(
                "aria-expanded", "false"
            );

        }

        function openChooser() {

            refreshChoices();

            chooser.hidden = false;

            switchButton.setAttribute(
                "aria-expanded", "true"
            );

            chooser.querySelector("button:not(:disabled)")?.focus();

        }

        switchButton.addEventListener("click", () => {

            if (chooser.hidden) {
                openChooser();
            } else {
                closeChooser();
            }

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

        // ========================================
        // RIVIERKNOPPEN AANMAKEN
        // ========================================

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
                completedLessons.includes(
                    lessons.indexOf(lesson)
                )
            ).length;

            status.textContent = !unlocked
                ? "🔒 Eerst basis afronden"
                : river.route.length === 0
                    ? "Lessen volgen"
                    : `${done}/${river.route.length} afgerond`;

            button.append(icon, name, status);

            button.addEventListener("click", () => {
                switchRiver(river.id);
            });

            return button;

        }

        // ========================================
        // VOORTGANG VAN RIVIEREN BIJWERKEN
        // ========================================

        function refreshChoices() {

            const active = entries.find(
                river => river.id === window.octunoActiveRiver
            );

            switchButton.textContent = "↔ Rivieren";
            switchButton.title = active?.name || "Basisrivier";

            const junctionGrid =
                junction.querySelector(".octuno-river-grid");

            junctionGrid.replaceChildren(
                ...entries
                    .filter(river => river.id !== "basic")
                    .map(createChoice)
            );

           junction.hidden = true;

if (active?.id === "basic") {

    renderIntegratedRiverJunction(
        document.getElementById("riverMap"),
        Array.from(junctionGrid.children)
    );

}

            chooser.querySelector(".octuno-river-grid")
                .replaceChildren(
                    ...entries.map(createChoice)
                );

            emptyNotice.hidden =
                !active || active.route.length > 0;

            emptyNotice.textContent = active
                ? active.name + ": hier komen binnenkort nieuwe lessen."
                : "";

        }

        // ========================================
        // WISSELEN VAN RIVIER
        // ========================================

        function switchRiver(id, focus = true) {

            const river = entries.find(
                item => item.id === id
            );

            if (!river || !riverUnlocked(river)) return;

            if (window.octunoActiveRiver !== id ||
                !document.getElementById("riverMap")) {

                window.octunoActiveRiver = id;

                const oldMap =
                    document.getElementById("riverMap");

                // Octuno van de oude kaart verwijderen.

                if (typeof window.octunoStopRiverMascot === "function") {

                    window.octunoStopRiverMascot();

                }

                // De gekozen rivier tekenen.

                const newMap = renderRiverMap();

                if (oldMap) {

                    oldMap.replaceWith(newMap);

                } else {

                    junction.after(newMap);

                }

                updateRiverMap();

                // Octuno op de nieuwe rivier plaatsen.

                if (typeof window.octunoStartRiverMascot === "function") {

                    window.octunoStartRiverMascot();

                }

            }

            saveRiver(id);

            refreshChoices();
            closeChooser();

            const currentMap =
                document.getElementById("riverMap");

            if (currentMap) {

                currentMap.hidden = river.route.length === 0;

            }

            // Automatisch naar de huidige les scrollen.

            if (focus) {

                requestAnimationFrame(() => {

                    if (river.route.length === 0) {

                        emptyNotice.scrollIntoView({
                            block: "center"
                        });

                        return;

                    }

                    const next = currentMap?.querySelector(
                        ".river-location.available"
                    );

                    const completed = currentMap?.querySelectorAll(
                        ".river-location.completed"
                    );

                    (
                        next ||
                        completed?.[completed.length - 1] ||
                        currentMap
                    )?.scrollIntoView({
                        block: "center",
                        behavior: "auto"
                    });

                });

                switchButton.focus({
                    preventScroll: true
                });

            }

        }

        // ========================================
        // NA HET AFRONDEN VAN EEN LES
        // ========================================

        let wasVisible =
            !course.classList.contains("hidden");

        let unlockedNoticeShown = false;

        const observer = new MutationObserver(() => {

            const visible =
                !course.classList.contains("hidden");

            if (!visible) {

                closeChooser();

            }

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

        // ========================================
        // LAATST GEKOZEN RIVIER HERSTELLEN
        // ========================================

        const saved = getSavedRiver();

        const restored = entries.find(
            river => river.id === saved &&
            riverUnlocked(river)
        );

        switchRiver(restored?.id || "basic", false);

    }

    function init() {

        requestAnimationFrame(startNavigation);

    }

    if (document.readyState === "loading") {

        document.addEventListener(
            "DOMContentLoaded",
            init,
            { once: true }
        );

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

    // ========================================
    // RIVIERKAART VERLENGEN
    // ========================================

    if (!map.querySelector("#integratedRiverFork")) {

        const width = old.width;
        const height = old.height;
        const center = width / 2;

        svg.setAttribute(
            "viewBox",
            `0 ${-extra} ${width} ${height + extra}`
        );

        // Bestaande lesknoppen op hun plek houden.

        map.querySelectorAll(".river-location").forEach(button => {

            const y =
                parseFloat(button.style.top) / 100 * height;

            button.style.top =
                (y + extra) / (height + extra) * 100 + "%";

        });

        // ========================================
        // GRASLANDSCHAP
        // ========================================

        const grass = element("g", {
            id: "integratedRiverGrass"
        });

        [
            "#8FBF65",
            "url(#riverGrassTexture)"
        ].forEach(fill => {

            grass.append(element("rect", {

                x: 0,
                y: -extra,
                width,
                height: extra,
                fill

            }));

        });

        svg.insertBefore(
            grass,
            svg.querySelector("rect")
        );

        // ========================================
        // RIVIERVERTAKKINGEN
        // ========================================

        const length = main.getTotalLength();

        const end = main.getPointAtLength(length);

        const before = main.getPointAtLength(
            Math.max(0, length - 18)
        );

        const dx = end.x - before.x;
        const dy = end.y - before.y;

        const fork = element("g", {
            id: "integratedRiverFork"
        });

        svg.insertBefore(
            fork,
            map.querySelector("#riverStones")
        );

        const routes = [

            // Aansluiting op de Basisrivier.

            {
                width: 98,

                d: `M${before.x} ${before.y}
                    L${end.x} ${end.y}
                    C${end.x + dx * 1.4}
                     ${end.y + dy * 1.4}
                     ${center} -58
                     ${center} -97`
            },

            // Vakantierivier.

            {
                width: 64,

                d: `M${center} -97
                    C${center} -130
                    55 -135
                    55 -260`
            },

            // Werkrivier.

            {
                width: 64,

                d: `M${center} -97
                    V-260`
            },

            // Vrijetijdsrivier.

            {
                width: 64,

                d: `M${center} -97
                    C${center} -130
                    305 -135
                    305 -260`
            }

        ];

        // Blauwe ondergrond.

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

        // Bestaande pixel-art watertextuur.

        routes.forEach(route => {

            const water = route.path.cloneNode();

            water.setAttribute(
                "stroke",
                "url(#riverWaterTexture)"
            );

            fork.append(water);

        });

        // ========================================
        // OEVERSTENEN
        // ========================================

        function sample(path, start = 0) {

            const total = path.getTotalLength();
            const points = [];

            for (let d = start; d < total; d += 3) {

                points.push(path.getPointAtLength(d));

            }

            points.push(path.getPointAtLength(total));

            return points;

        }

        routes.forEach(route => {

            route.points = sample(route.path);

        });

        const original = {

            width: 98,

            points: sample(
                main,
                Math.max(0, length - 200)
            )

        };

        // Controleren of een positie in het water ligt.

        function inWater(x, y, route, margin = 0) {

            return route.points.some(p =>

                Math.hypot(p.x - x, p.y - y)
                    < route.width / 2 + margin

            );

        }

        // Oude stenen op de aansluiting verwijderen.

        map.querySelectorAll("#riverStones image")
            .forEach(stone => {

                const x =
                    Number(stone.getAttribute("x")) +
                    Number(stone.getAttribute("width")) / 2;

                const y =
                    Number(stone.getAttribute("y")) +
                    Number(stone.getAttribute("height")) / 2;

                if (
                    y < 65 &&
                    routes.some(route =>
                        inWater(x, y, route, -5)
                    )
                ) {

                    stone.remove();

                }

            });

        const banks = element("g", {
            id: "integratedForkStones"
        });

        const placed = [];

        routes.forEach((route, index) => {

            const path = route.path;
            const total = path.getTotalLength();

            for (let d = 7; d < total; d += 15) {

                const p = path.getPointAtLength(d);

                const a = path.getPointAtLength(
                    Math.max(0, d - 2)
                );

                const b = path.getPointAtLength(
                    Math.min(total, d + 2)
                );

                const l = Math.hypot(
                    b.x - a.x,
                    b.y - a.y
                );

                if (!l) continue;

                [-1, 1].forEach(side => {

                    const x =
                        p.x - (b.y - a.y) / l *
                        route.width / 2 * side;

                    const y =
                        p.y + (b.x - a.x) / l *
                        route.width / 2 * side;

                    // Geen stenen midden in een zijrivier.

                    if (routes.some(other =>

                        other !== route &&
                        inWater(x, y, other, -3)

                    )) return;

                    if (
                        inWater(x, y, original, -3)
                    ) return;

                    // Voorkom dubbele stenen.

                    if (placed.some(q =>

                        Math.hypot(q.x - x, q.y - y) < 11

                    )) return;

                    const seed =
                        d + index * 1000 + side * 31;

                    const size =
                        23 + riverRandom(seed) * 6;

                    const file =
                        1 + Math.floor(
                            riverRandom(seed + 8) * 3
                        );

                    banks.append(element("image", {

                        href:
                            riverTerrainPath +
                            `stone-0${file}.png`,

                        x: x - size / 2,
                        y: y - size / 2,

                        width: size,
                        height: size,

                        class: "river-stone"

                    }));

                    placed.push({ x, y });

                });

            }

        });

        svg.insertBefore(
            banks,
            map.querySelector("#riverBridges")
        );

        // ========================================
        // BOMEN ROND DE RIVIERSPLITSING
        // ========================================

        [

            [118, -232, 34, "tree-02.png"],
            [242, -231, 34, "tree-02.png"],
            [40, -74, 42, "tree-01.png"],
            [320, -74, 42, "tree-01.png"]

        ].forEach(([x, y, size, file]) => {

            // Bomen mogen niet in het water staan.

            if (routes.some(route =>

                inWater(x, y, route, size / 2 + 5)

            )) return;

            banks.append(element("image", {

                href: riverTerrainPath + file,

                x: x - size / 2,
                y: y - size / 2,

                width: size,
                height: size

            }));

        });

    }

    // ========================================
    // STIJL VAN DE RIVIERKEUZEKNOPPEN
    // ========================================

    if (!document.getElementById("integratedForkStyle")) {

        const style = document.createElement("style");

        style.id = "integratedForkStyle";

        style.textContent = `

            #riverMap .river-branch-choice {

                position: absolute !important;

                transform:
                    translate(-50%, -50%) !important;

                margin: 0 !important;

                width: 46px;
                height: 46px;

                min-width: 46px;
                min-height: 46px;

                padding: 8px !important;

                border-radius: 50% !important;

                border:
                    3px solid #D5A33E !important;

                background:
                    #FFF4D6 !important;

                box-shadow:
                    0 3px 0 #654A30 !important;

                z-index: 12;

            }

            #riverMap .river-branch-choice:disabled {

                opacity: 1;

                border-color:
                    #9D998C !important;

                background:
                    #D9D5C9 !important;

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

    // ========================================
    // RIVIERKNOPPEN OP HET WATER PLAATSEN
    // ========================================

    map.querySelectorAll(".river-branch-choice")
        .forEach(button => button.remove());

    const view = svg.viewBox.baseVal;

    Array.from(buttons).forEach((button, index) => {

        const name = button.children[1].textContent;
        const status = button.children[2].textContent;

        button.classList.add("river-branch-choice");

        button.setAttribute(
            "aria-label",
            name + ". " + status
        );

        button.title = status;

        button.style.left = (
            [55, 180, 305][index] /
            view.width * 100
        ) + "%";

        button.style.top = (
            50 / view.height * 100
        ) + "%";

        button.innerHTML = `

            <img src="assets/icons/${
                button.disabled
                    ? "lesson-locked.png"
                    : "lesson.png"
            }" alt="">

            <span class="river-branch-name"></span>

        `;

        button.querySelector(".river-branch-name")
            .textContent = name;

        map.append(button);

    });

}
