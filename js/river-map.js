// ========================================
// OCTUNO - INTERACTIEVE RIVIERKAART
// ========================================

function renderRiverMap() {
    const map = document.createElement("div");
    map.className = "river-map";
    map.id = "riverMap";

    // Alle onderdelen van de Basisrivier verzamelen
    const locations = lessons
        .map((lesson, index) => ({ lesson, index }))
        .filter(item => item.lesson.riverId === "basic");

    const width = 360;
    const spacing = 180;
    const padding = 140;
    const height = locations.length * spacing + padding * 2;

    // Een automatisch kronkelend rivierpad maken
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

    map.innerHTML = `
        <svg viewBox="0 0 ${width} ${height}"
             xmlns="http://www.w3.org/2000/svg">

            <rect width="${width}"
                  height="${height}"
                  fill="#8FBF65"/>

            <!-- Rivieroever -->
            <path d="${riverPath}"
                  fill="none"
                  stroke="#E8D5A3"
                  stroke-width="112"/>

            <!-- Water -->
            <path d="${riverPath}"
                  fill="none"
                  stroke="#5298C5"
                  stroke-width="90"/>

            <!-- Middenlijn van de rivier -->
            <path id="riverCenterLine"
                  d="${riverPath}"
                  fill="none"
                  stroke="#8DC8E8"
                  stroke-width="40"/>

        </svg>
    `;

    const path = map.querySelector("#riverCenterLine");
    const length = path.getTotalLength();

    // Alle locaties op de middenlijn plaatsen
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
