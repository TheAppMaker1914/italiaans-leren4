// ========================================
// OCTUNO - INTERACTIEVE RIVIERKAART
// ========================================

function renderRiverMap() {
    const map = document.createElement("div");
    map.className = "river-map";
    map.id = "riverMap";

    map.innerHTML = `
        <svg viewBox="0 0 360 800"
             xmlns="http://www.w3.org/2000/svg">

            <!-- Grasland -->
            <rect width="360" height="800"
                  fill="#8FBF65"/>

            <!-- Rivieroever -->
            <path
                d="M180 850
                   C180 730, 300 700, 250 600
                   S60 480, 120 380
                   S310 260, 240 160
                   S140 60, 180 -50"
                fill="none"
                stroke="#E8D5A3"
                stroke-width="90"/>

            <!-- Rivier -->
            <path
                d="M180 850
                   C180 730, 300 700, 250 600
                   S60 480, 120 380
                   S310 260, 240 160
                   S140 60, 180 -50"
                fill="none"
                stroke="#5298C5"
                stroke-width="70"/>

            <!-- Lichtblauw water -->
            <path
                d="M180 850
                   C180 730, 300 700, 250 600
                   S60 480, 120 380
                   S310 260, 240 160
                   S140 60, 180 -50"
                fill="none"
                stroke="#8DC8E8"
                stroke-width="35"/>

        </svg>
    `;
    const locations = [
        { x: 65, y: 90, lesson: 0 },
        { x: 40, y: 75, lesson: 1 },
        { x: 20, y: 60, lesson: 2 },
        { x: 55, y: 45, lesson: 3 },
        { x: 85, y: 30, lesson: 4 }
    ];

    locations.forEach(location => {
        const button = document.createElement("button");

        button.className = "river-location";
        button.style.left = location.x + "%";
        button.style.top = location.y + "%";

        button.dataset.lessonIndex = location.lesson;

button.innerHTML = `
    <img src="assets/icons/lesson.png" alt="">
    <span class="river-location-name"></span>
`;

        button.type = "button";

button.addEventListener("click", (event) => {
    event.preventDefault();
    event.stopPropagation();

    console.log("Les aangeklikt:", location.lesson);

    openLesson(location.lesson);
});

        map.appendChild(button);
    });
    return map;
}

document.addEventListener("DOMContentLoaded", () => {
    const lessonList = document.getElementById("lessonList");

    if (lessonList && !document.getElementById("riverMap")) {
        lessonList.before(renderRiverMap());
        updateRiverMap();
    }
});
function updateRiverMap() {
    document.querySelectorAll(".river-location")
        .forEach(button => {

        const index = Number(button.dataset.lessonIndex);
        const lesson = lessons[index];

        if (!lesson) return;

        const completed = completedLessons.includes(index);
        const unlocked = isUnlocked(index);

        let icon = "lesson.png";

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

        button.disabled = !unlocked;
    });
}
