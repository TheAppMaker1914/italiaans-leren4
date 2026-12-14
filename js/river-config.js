// ========================================
// OCTUNO - RIVIERSTRUCTUUR
// ========================================

window.riverConfig = {
    language: "it",
    passPercent: 80,
    lessonsPerCheckpoint: 5,

    rivers: [
        {
            id: "basic",
            name: "Basisrivier",
            description: "Leg de basis voor jouw taalavontuur.",
            color: "#5298C5",
            requiredRiver: null,
            targetLessons: 20,
            lessonIds: [
                "it-001",
                "it-002",
                "it-003",
                "it-004",
                "it-005",
                "it-006",
                "it-007",
                "it-008",
                "it-009",
                "it-014",
                "it-010",
                "it-011",
                "it-015",
                "it-017",
                "it-018",
                "it-021",
                "it-022",
                "it-023",
                "it-024",
                "it-025"
            ]
        },
        {
            id: "holiday",
            name: "Vakantierivier",
            description: "Ontdek Italië en ga voorbereid op reis.",
            color: "#D5A33E",
            requiredRiver: "basic",
            targetLessons: 15,
            lessonIds: [
                "it-012",
                "it-016",
                "it-019"
            ]
        },
        {
            id: "work",
            name: "Werkrivier",
            description: "Leer Italiaans voor jouw werk.",
            color: "#9474B5",
            requiredRiver: "basic",
            targetLessons: 15,
            lessonIds: []
        },
        {
            id: "leisure",
            name: "Vrijetijdsrivier",
            description: "Praat over hobby's, vrienden en interesses.",
            color: "#639B53",
            requiredRiver: "basic",
            targetLessons: 15,
            lessonIds: [
                "it-013",
                "it-020"
            ]
        }
    ]
};
