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

    return map;
}

document.addEventListener("DOMContentLoaded", () => {
    const lessonList = document.getElementById("lessonList");

    if (lessonList && !document.getElementById("riverMap")) {
        lessonList.before(renderRiverMap());
    }
});
