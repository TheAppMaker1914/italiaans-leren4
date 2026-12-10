const lessons = window.lessons;;

// ========================================
// HERHALINGSLESSEN EN TOETSEN TOEVOEGEN
// ========================================

// De eerste 25 onderdelen zijn de gewone lessen; het laatste onderdeel
// is de bestaande eindtoets. Tussen elke vijf lessen voegen we twee
// nieuwe onderdelen toe: een samenvatting en een toets.
const originalLessons = lessons.slice(0, 25);
const finalExamLesson = lessons[25];

function getLessonVocabulary(groupLessons) {
    const vocabulary = [];
    const seen = new Set();

    function addWord(italian, dutch) {
        italian = (italian || "").trim().replace(/[.!?]+$/, "");
        dutch = (dutch || "").trim().replace(/^\d+\s*[–—-]\s*/, "").replace(/[.!?]+$/, "");

        // Alleen losse Italiaanse woorden opnemen, geen volledige zinnen.
        if (!italian || !dutch || /\s/.test(italian)) return;
        if (italian.length > 35 || dutch.length > 70) return;

        const key = italian.toLocaleLowerCase() + "|" + dutch.toLocaleLowerCase();
        if (seen.has(key)) return;
        seen.add(key);
        vocabulary.push({ italian, dutch });
    }

    groupLessons.forEach(lesson => {
        const holder = document.createElement("div");
        holder.innerHTML = lesson.content || "";

        holder.querySelectorAll(".word").forEach(wordBlock => {
            const italianNode = wordBlock.querySelector(".italian") ||
                                wordBlock.querySelector("b, strong");
            const dutchNode = wordBlock.querySelector(".translation");

            if (italianNode && dutchNode) {
                addWord(italianNode.textContent, dutchNode.textContent);
                return;
            }

            const line = wordBlock.textContent.replace(/\s+/g, " ").trim();
            const parts = line.split(/\s+[–—]\s+/);

            if (parts.length >= 3) {
                addWord(parts[0], parts.slice(2).join(" "));
            }
        });

        // Extra vangnet: woorden die in quizvragen worden uitgelegd.
        (lesson.questions || []).forEach(question => {
            const match = question[0].match(/^Wat betekent\s+(.+?)\?$/i);
            if (match) {
                addWord(match[1], question[1][question[2]]);
            }
        });
    });

    return vocabulary;
}

function createQuickLessonSummary(lesson) {
    const holder = document.createElement("div");
    holder.innerHTML = lesson.content || "";

    const headings = [...holder.querySelectorAll("h3")]
        .map(node => node.textContent.trim())
        .filter(Boolean)
        .slice(0, 3);
    const explanations = [...holder.querySelectorAll("p")]
        .map(node => node.textContent.replace(/\s+/g, " ").trim())
        .filter(text => text.length > 25)
        .slice(0, 2);

    return `
        <div class="review-summary-item">
            <h4>${lesson.title}</h4>
            ${headings.length ? `<p><strong>Onderwerpen:</strong> ${headings.join(" · ")}</p>` : ""}
            ${explanations.map(text => `<p>${text}</p>`).join("")}
        </div>
    `;
}

function createReviewLesson(groupLessons, groupNumber) {
    const firstLessonNumber = (groupNumber - 1) * 5 + 1;
    const lastLessonNumber = firstLessonNumber + groupLessons.length - 1;

    // Twee vragen uit iedere les: samen precies tien vragen.
    const questions = [];
    groupLessons.forEach(lesson => {
        const sourceQuestions = lesson.questions || [];
        [0, 5].forEach(questionIndex => {
            if (sourceQuestions[questionIndex]) {
                questions.push(sourceQuestions[questionIndex]);
            }
        });
    });

    // Zes zinnen: één uit iedere les en een extra zin uit de eerste les.
    const allTranslations = groupLessons.flatMap(lesson => lesson.translations || []);
    const translations = [];
    groupLessons.forEach(lesson => {
        if (lesson.translations && lesson.translations[0]) {
            translations.push(lesson.translations[0]);
        }
    });
    if (groupLessons[0]?.translations?.[1]) {
        translations.push(groupLessons[0].translations[1]);
    }
    // Als een les geen vertaalopdracht heeft, vul aan vanuit de beschikbare zinnen.
    for (const task of allTranslations) {
        if (translations.length >= 6) break;
        if (!translations.includes(task)) translations.push(task);
    }

    const quickSummary = groupLessons.map((lesson, index) => `
        <div class="review-summary-item">
            <p class="small"><strong>Les ${firstLessonNumber + index}</strong></p>
            ${createQuickLessonSummary(lesson)}
        </div>
    `).join("");

    const recap = groupLessons.map((lesson, index) => `
        <details>
            <summary><strong>Les ${firstLessonNumber + index}: ${lesson.title}</strong></summary>
            ${lesson.content || ""}
        </details>
    `).join("");

    return {
        type: "review",
        title: `Samenvatting ${groupNumber}: les ${firstLessonNumber} t/m ${lastLessonNumber}`,
        topic: `Herhaling van les ${firstLessonNumber} tot en met ${lastLessonNumber}`,
        content: `
            <h3>Tijd om te herhalen! 📚</h3>
            <p>Hieronder vind je eerst een korte samenvatting van de belangrijkste onderwerpen uit de afgelopen vijf lessen.</p>
            <h3>Korte samenvatting</h3>
            <div class="review-summary">${quickSummary}</div>
            <details class="full-review-details">
                <summary><strong>Wil je de volledige uitleg van de lessen nog eens bekijken?</strong></summary>
                ${recap}
            </details>
            <h3>Daarna: 10 meerkeuzevragen en 6 vertaalzinnen</h3>
            <p>Je hebt minimaal 80% nodig bij de meerkeuzevragen om door te gaan naar de toets.</p>
        `,
        questions,
        translations: translations.slice(0, 6)
    };
}

function createCheckpointTest(groupLessons, groupNumber) {
    const firstLessonNumber = (groupNumber - 1) * 5 + 1;
    const lastLessonNumber = firstLessonNumber + groupLessons.length - 1;
    const questions = [];

    // Drie andere vragen uit iedere les dan in de samenvatting:
    // de samenvatting gebruikt vraag 1 en 6; de toets gebruikt 3, 5 en 9.
    groupLessons.forEach(lesson => {
        const sourceQuestions = lesson.questions || [];
        [2, 4, 8].forEach(questionIndex => {
            if (sourceQuestions[questionIndex]) {
                questions.push(sourceQuestions[questionIndex]);
            }
        });
    });

    const vocabulary = getLessonVocabulary(groupLessons);
    // Kies woorden verspreid over de volledige woordenschat in plaats van
    // steeds de eerste tien. Zo komen ook woorden uit latere lessen aan bod.
    const wordQuestions = Array.from({ length: 10 }, (_, index) => {
        const vocabularyIndex = Math.floor((index + 0.5) * vocabulary.length / 10);
        return vocabulary[vocabularyIndex];
    }).filter(Boolean);

    return {
        type: "checkpoint-test",
        title: `Toets ${groupNumber}: les ${firstLessonNumber} t/m ${lastLessonNumber}`,
        topic: `Toets over les ${firstLessonNumber} tot en met ${lastLessonNumber}`,
        content: `
            <h3>Tijd voor de toets! 📝</h3>
            <p>Deze toets gaat over de afgelopen vijf lessen.</p>
            <ul>
                <li>15 meerkeuzevragen</li>
                <li>5 losse woorden van Nederlands naar Italiaans</li>
                <li>5 losse woorden van Italiaans naar Nederlands</li>
            </ul>
            <p>Je krijgt één eindscore over alle 25 opdrachten. Je moet minimaal 80% goed hebben om verder te gaan.</p>
        `,
        questions,
        wordQuestions
    };
}

const expandedLessons = [];
for (let start = 0; start < originalLessons.length; start += 5) {
    const group = originalLessons.slice(start, start + 5);
    expandedLessons.push(...group);
    const groupNumber = Math.floor(start / 5) + 1;
    expandedLessons.push(createReviewLesson(group, groupNumber));
    expandedLessons.push(createCheckpointTest(group, groupNumber));
}
expandedLessons.push(finalExamLesson);
lessons.splice(0, lessons.length, ...expandedLessons);

// Toon bij gewone lessen altijd het oorspronkelijke lesnummer.
// Samenvattingen en toetsen hebben hun eigen nummering en tellen
// niet mee voor de nummering van de gewone lessen.
function getLessonDisplayLabel(index) {
    const lesson = lessons[index];
    if (!lesson) return "Onderdeel";
    if (lesson.type === "review" || lesson.type === "checkpoint-test") return lesson.title;
    if (index === lessons.length - 1) return "Eindtoets";

    const groupNumber = Math.floor(index / 7);
    const positionInGroup = index % 7;
    return "Les " + (groupNumber * 5 + positionInGroup + 1);
}

function getLessonDisplayTitle(index) {
    const lesson = lessons[index];
    if (!lesson) return "Onderdeel";
    const label = getLessonDisplayLabel(index);
    // Samenvattingen en toetsen bevatten hun volledige naam al in de titel.
    if (lesson.type === "review" || lesson.type === "checkpoint-test") return label;
    return label + ": " + lesson.title;
}

// ========================================
// INSTELLINGEN EN VOORTGANG
// ========================================

const PASS_PERCENT = 80;
const STORAGE_KEY = "italiano26Done_v3_reviews";

let currentLesson = 0;
let currentQuestion = 0;
let correctAnswers = 0;
let lessonQuestions = [];
let quizFinished = false;
let completedLessons = [];
let courseScrollPosition = 0;

function loadProgress() {
    try {
        let saved = localStorage.getItem(STORAGE_KEY);

        if (saved) {
            const parsed = JSON.parse(saved);
            if (Array.isArray(parsed)) {
                completedLessons = parsed.filter(index =>
                    Number.isInteger(index) && index >= 0 && index < lessons.length
                );
            }
        } else {
            // Bestaande voortgang uit de oude versie overzetten.
            const legacySaved = localStorage.getItem("italiano26Done_v2") ||
                                localStorage.getItem("italiano25Done_v3") ||
                                localStorage.getItem("italiano25Done");

            if (legacySaved) {
                const legacy = JSON.parse(legacySaved);
                if (Array.isArray(legacy)) {
                    completedLessons = legacy
                        .filter(index => Number.isInteger(index) && index >= 0 && index < 25)
                        .map(index => index + 2 * Math.floor(index / 5));
                }
                saveProgress();
            }
        }
    } catch (error) {
        completedLessons = [];
    }

    completedLessons = [...new Set(completedLessons)]
        .sort((a, b) => a - b);
}

function saveProgress() {
    localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(completedLessons)
    );
}

function isUnlocked(index) {
    if (index === 0) return true;

    return completedLessons.includes(index - 1);
}


// ========================================
// PAGINA'S WISSELEN
// ========================================

function showPage(page) {
    const pages = ["home", "course", "progress", "lessonPage"];

    if (page === "course") {
        courseScrollPosition = window.scrollY;
    }

    pages.forEach(id => {
        const element = document.getElementById(id);
        if (element) {
            element.classList.toggle("hidden", id !== page);
        }
    });

    // Actieve menuknop markeren
    const activePage = page === "lessonPage" ? "course" : page;

    document.querySelectorAll(".pixel-nav button").forEach(button => {
        const isActive = button.getAttribute("onclick") ===
            "showPage('" + activePage + "')";

        button.classList.toggle("active", isActive);
    });

    if (page === "progress") {
        renderProgress();
    }

    if (page === "course") {
        renderLessons();

        requestAnimationFrame(() => {
            window.scrollTo(0, courseScrollPosition);
        });
    } else {
        window.scrollTo(0, 0);
    }
}

function backToCourse() {
    showPage("course");
}

function backToHome() {
    showPage("home");
}


// ========================================
// LESSENOVERZICHT
// ========================================

function renderLessons() {
    const list = document.getElementById("lessonList");
    if (!list) return;

    list.innerHTML = "";

    lessons.forEach((lesson, index) => {
        const unlocked = isUnlocked(index);
        const completed = completedLessons.includes(index);

        const item = document.createElement("div");
        item.className = "lesson-item";

        if (!unlocked) {
            item.classList.add("locked");
        }

        // Bepaal het juiste pixel-art icoontje

        const displayTitle = getLessonDisplayTitle(index);
        const isReview = /samenvatting/i.test(displayTitle);
        const isTest = /toets|examen/i.test(displayTitle);

        let iconFile = "lesson.png";

        if (!unlocked) {
            iconFile = "lesson-locked.png";
        } else if (completed) {
            iconFile = "lesson-complete.png";
        } else if (isReview) {
            iconFile = "review.png";
        } else if (isTest) {
            iconFile = "test.png";
        }

        // Maak het icoontje

        const icon = document.createElement("img");
        icon.src = "assets/icons/" + iconFile;
        icon.className = "lesson-icon";
        icon.alt = completed && unlocked
            ? "Afgerond"
            : unlocked
                ? "Beschikbaar"
                : "Vergrendeld";

        // Informatie over de les

        const information = document.createElement("div");
        information.className = "lesson-information";

        const title = document.createElement("h3");
        title.textContent = displayTitle;

        const topic = document.createElement("p");
        topic.textContent = lesson.topic || "";

        information.appendChild(title);
        information.appendChild(topic);

        // Lesknop

        const button = document.createElement("button");

        if (completed && unlocked) {
            button.textContent = "Opnieuw bekijken";
        } else if (unlocked) {
            button.textContent = "Start les";
        } else {
            button.textContent = "Vergrendeld";
            button.disabled = true;
        }

        button.addEventListener("click", () => openLesson(index));

        item.appendChild(icon);
        item.appendChild(information);
        item.appendChild(button);

        list.appendChild(item);
    });
}

// ========================================
// VOORTGANG OP DE HOME- EN VOORTGANGSPAGINA
// ========================================

function updateHomeProgress() {
    const total = lessons.length;
    const done = completedLessons.length;
    const percent = total
        ? Math.round((done / total) * 100)
        : 0;

    const home = document.getElementById("homeProgress");

    if (home) {
        home.innerHTML = `
            <p><strong>${done} van de ${total} lessen afgerond</strong></p>
            <div class="progress-track">
                <div class="progress-fill" style="width:${percent}%"></div>
            </div>
            <p class="small">${percent}% voltooid</p>
        `;
    }

    const bar = document.getElementById("progressBar");
    const text = document.getElementById("progressText");
    const detail = document.getElementById("progressDetail");

    if (bar) bar.style.width = percent + "%";

    if (text) {
        text.textContent = percent + "% van de cursus voltooid.";
    }

    if (detail) {
        detail.textContent =
            done + " van de " + total + " lessen afgerond.";
    }
}

function renderProgress() {
    updateHomeProgress();

    const detail = document.getElementById("progressDetail");

    if (detail) {
        detail.innerHTML = `
            <p><strong>${completedLessons.length} van de
            ${lessons.length} lessen afgerond.</strong></p>
        `;

        if (completedLessons.length > 0) {
            completedLessons.forEach(index => {

                const p = document.createElement("p");
                p.className = "progress-lesson";

                const icon = document.createElement("img");
                icon.src = "assets/icons/lesson-complete.png";
                icon.className = "progress-icon";
                icon.alt = "Afgerond";

                const title = document.createElement("span");
                title.textContent = getLessonDisplayTitle(index);

                p.appendChild(icon);
                p.appendChild(title);

                detail.appendChild(p);
            });
        } else {
            const p = document.createElement("p");
            p.textContent =
                "Je hebt nog geen lessen afgerond. Tijd om te beginnen!";
            detail.appendChild(p);
        }
    }
}


// ========================================
// EEN LES OPENEN
// ========================================

function openLesson(index) {
    if (!lessons[index] || !isUnlocked(index)) {
        return;
    }

    currentLesson = index;
    currentQuestion = 0;
    correctAnswers = 0;
    quizFinished = false;

    lessonQuestions = lessons[index].questions || [];

    const lesson = lessons[index];

    const lessonLabel = getLessonDisplayLabel(index);

    document.getElementById("lessonNumber").textContent =
        lessonLabel + " · cursusonderdeel " + (index + 1) + " van " + lessons.length;

    document.getElementById("lessonTitle").textContent =
        lesson.title;

    document.getElementById("lessonContent").innerHTML =
        lesson.content || "";

    document.getElementById("quizCard").classList.remove("hidden");

    document.getElementById("writingCard").classList.add("hidden");
    document.getElementById("lessonComplete").classList.add("hidden");

    showPage("lessonPage");
    showQuestion();
}


// ========================================
// QUIZVRAGEN TONEN
// ========================================

function showQuestion() {
    if (currentQuestion >= lessonQuestions.length) {
        finishQuiz();
        return;
    }

    const question = lessonQuestions[currentQuestion];

    const questionArea = document.getElementById("question");
    const answersArea = document.getElementById("answers");
    const feedback = document.getElementById("feedback");
    const nextButton = document.getElementById("nextQuestion");

    questionArea.textContent = question[0];
    answersArea.innerHTML = "";

    feedback.textContent = "";
    feedback.className = "feedback";

    nextButton.disabled = true;
    nextButton.classList.remove("hidden");
    nextButton.textContent = "Volgende vraag";
    nextButton.onclick = nextQuestion;

    question[1].forEach((answer, index) => {
        const button = document.createElement("button");

        button.className = "answer";
        button.textContent = answer;

        button.addEventListener("click", () => {
            checkAnswer(index, button);
        });

        answersArea.appendChild(button);
    });

    updateQuizProgress();
}


// ========================================
// ANTWOORD CONTROLEREN
// ========================================

function checkAnswer(index, selectedButton) {
    if (quizFinished) return;

    const question = lessonQuestions[currentQuestion];
    const correctIndex = question[2];

    const feedback = document.getElementById("feedback");
    const answersArea = document.getElementById("answers");
    const nextButton = document.getElementById("nextQuestion");

    const buttons = answersArea.querySelectorAll("button");

    if (Array.from(buttons).some(button => button.disabled)) {
        return;
    }

    buttons.forEach(button => {
        button.disabled = true;
    });

    const icon = document.createElement("img");
    icon.className = "feedback-icon";

    const message = document.createElement("span");

    if (index === correctIndex) {
        correctAnswers++;
        selectedButton.classList.add("correct");

        icon.src = "assets/icons/check.png";
        icon.alt = "Goed";

        message.textContent =
            "Goed gedaan! " + (question[3] || "");

        feedback.className = "feedback good";
    } else {
        selectedButton.classList.add("wrong");
        buttons[correctIndex].classList.add("correct");

        icon.src = "assets/icons/wrong.png";
        icon.alt = "Fout";

        message.textContent =
            "Helaas, dat is niet goed. " +
            (question[3] || "");

        feedback.className = "feedback bad";
    }

    feedback.textContent = "";
    feedback.appendChild(icon);
    feedback.appendChild(message);

    nextButton.disabled = false;

    nextButton.textContent =
        currentQuestion === lessonQuestions.length - 1
            ? "Bekijk resultaat"
            : "Volgende vraag";
}


// ========================================
// VOLGENDE VRAAG EN QUIZVOORTGANG
// ========================================

function nextQuestion() {
    if (currentQuestion < lessonQuestions.length - 1) {
        currentQuestion++;
        showQuestion();
    } else {
        finishQuiz();
    }
}

function updateQuizProgress() {
    const total = lessonQuestions.length;

    const progress = total
        ? Math.round((currentQuestion / total) * 100)
        : 0;

    const bar = document.getElementById("quizBar");
    const text = document.getElementById("quizProgress");

    if (bar) {
        bar.style.width = progress + "%";
    }

    if (text) {
        text.textContent =
            "Vraag " + Math.min(currentQuestion + 1, total) +
            " van " + total;
    }
}


// ========================================
// QUIZRESULTAAT
// ========================================

function finishQuiz() {
    quizFinished = true;

    const total = lessonQuestions.length;
    const percent = total
        ? Math.round((correctAnswers / total) * 100)
        : 0;

    const questionArea = document.getElementById("question");
    const answersArea = document.getElementById("answers");
    const feedback = document.getElementById("feedback");
    const nextButton = document.getElementById("nextQuestion");

    questionArea.textContent = "Je quizresultaat";
    answersArea.innerHTML = "";

    nextButton.classList.add("hidden");
    nextButton.disabled = true;

    feedback.className = "feedback good";

    // Bij de periodieke toets tellen de 15 meerkeuzevragen en 10 woordvertalingen samen.
    // Daarom tonen we altijd eerst de woordvertalingen en berekenen we daarna de totaalscore.
    if (lessons[currentLesson].type === "checkpoint-test") {
        feedback.innerHTML = `
            <h3>${correctAnswers} van de ${total} meerkeuzevragen goed</h3>
            <p>Maak nu de 10 woordvertalingen. Daarna wordt je totaalscore berekend.</p>
        `;
        showWritingTasks();
        return;
    }

    if (percent >= PASS_PERCENT) {
        feedback.innerHTML = `
            <h3>${correctAnswers} van de ${total} goed</h3>
            <p>Je hebt ${percent}% gehaald. Goed gedaan!</p>
            <p>Je mag door naar de vertaalopdrachten.</p>
        `;

        showWritingTasks();
    } else {
        feedback.className = "feedback bad";

        feedback.innerHTML = `
            <h3>${correctAnswers} van de ${total} goed</h3>
            <p>Je hebt ${percent}% gehaald.</p>
            <p>Je hebt minimaal ${PASS_PERCENT}% nodig
            om verder te gaan.</p>
            <button onclick="retryLesson()">Quiz opnieuw proberen</button>
        `;
    }
}


// ========================================
// VERTAALOPDRACHTEN
// ========================================

function showWritingTasks() {
    const lesson = lessons[currentLesson];
    const writingCard = document.getElementById("writingCard");

    if (lesson.type === "checkpoint-test") {
        const words = lesson.wordQuestions || [];
        writingCard.innerHTML = `
            <h2>Woordvertalingen ✍️</h2>
            <p>Vertaal alle tien de losse woorden. Er zijn vijf opdrachten per richting.</p>
            ${words.map((word, index) => {
                const direction = index < 5
                    ? "Nederlands → Italiaans"
                    : "Italiaans → Nederlands";
                const prompt = index < 5 ? word.dutch : word.italian;
                return `
                    <div class="word" style="margin-top:16px; padding:16px;">
                        <p class="small">Opdracht ${index + 1} · ${direction}</p>
                        <h3>${prompt}</h3>
                        <input
                            id="writingAnswer${index}"
                            type="text"
                            autocomplete="off"
                            placeholder="Typ je vertaling..."
                            style="width:100%; padding:12px; border:1px solid #ccd6ce; border-radius:9px; font:inherit;"
                        >
                    </div>
                `;
            }).join("")}
            <div class="actions">
                <button onclick="finishLesson()">Toets afronden</button>
            </div>
        `;
    } else {
        const translations = lesson.translations || [];
        writingCard.innerHTML = `
            <h2>Vertaalopdrachten ✍️</h2>
            <p>Vertaal de onderstaande zinnen. Er zijn ${translations.length} opdrachten.</p>

            ${translations.map((task, index) => `
                <div class="word" style="margin-top:22px; padding:16px;">
                    <p class="small">Opdracht ${index + 1}</p>
                    <h3>${task.direction || "Vertaal de zin"}</h3>
                    <p><strong>${task.prompt}</strong></p>

                    <textarea
                        id="writingAnswer${index}"
                        rows="3"
                        placeholder="Typ hier je vertaling..."
                        style="margin-bottom:12px;"
                    ></textarea>

                    <button
                        class="secondary"
                        onclick="toggleExample(${index})"
                    >
                        Voorbeeldantwoord bekijken
                    </button>

                    <div id="sample${index}" class="hidden">
                        <p><strong>Voorbeeldantwoord:</strong></p>
                        <p>${task.answer}</p>
                    </div>
                </div>
            `).join("")}

            <div class="actions">
                <button onclick="finishLesson()">Les afronden</button>
            </div>
        `;
    }

    writingCard.classList.remove("hidden");
    writingCard.scrollIntoView({ behavior: "smooth", block: "start" });
}

function normalizeAnswer(value) {
    return (value || "")
        .toLocaleLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/[.,!?;:]/g, "")
        .replace(/\s+/g, " ")
        .trim();
}

function toggleExample(index) {
    const example = document.getElementById("sample" + index);

    if (example) {
        example.classList.toggle("hidden");
    }
}


// ========================================
// LES AFRONDEN
// ========================================

function finishLesson() {
    const lesson = lessons[currentLesson];

    if (lesson.type === "checkpoint-test") {
        const words = lesson.wordQuestions || [];
        let wordCorrect = 0;
        const results = [];

        for (let i = 0; i < words.length; i++) {
            const answerField = document.getElementById("writingAnswer" + i);
            if (!answerField || !answerField.value.trim()) {
                alert("Vul eerst alle tien de woordvertalingen in.");
                if (answerField) answerField.focus();
                return;
            }

            const expected = i < 5 ? words[i].italian : words[i].dutch;
            const isCorrect = normalizeAnswer(answerField.value) === normalizeAnswer(expected);
            if (isCorrect) wordCorrect++;
            results.push({ entered: answerField.value, expected, isCorrect });
        }

        const totalQuestions = lessonQuestions.length + words.length;
        const totalCorrect = correctAnswers + wordCorrect;
        const percent = totalQuestions
            ? Math.round((totalCorrect / totalQuestions) * 100)
            : 0;

        document.getElementById("quizCard").classList.add("hidden");

        if (percent < PASS_PERCENT) {
            document.getElementById("writingCard").innerHTML = `
                <h2>Toetsresultaat</h2>
                <h3>${totalCorrect} van de ${totalQuestions} goed · ${percent}%</h3>
                <p>Je hebt minimaal ${PASS_PERCENT}% nodig. Bekijk hieronder de juiste woordvertalingen en probeer de toets daarna opnieuw.</p>
                ${results.map((result, index) => `
                    <div class="word" style="margin-top:10px; padding:12px;">
                        <strong>${index + 1}. ${result.isCorrect ? "Goed" : "Nog niet goed"}</strong>
                        <p>Jouw antwoord: ${result.entered.replace(/[&<>"']/g, ch => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]))}</p>
                        <p>Juiste antwoord: <strong>${result.expected}</strong></p>
                    </div>
                `).join("")}
                <div class="actions"><button onclick="retryLesson()">Toets opnieuw proberen</button></div>
            `;
            document.getElementById("writingCard").classList.remove("hidden");
            document.getElementById("writingCard").scrollIntoView({ behavior: "smooth", block: "start" });
            return;
        }

        completeCurrentLesson(
            `Je hebt ${totalCorrect} van de ${totalQuestions} opdrachten goed (${percent}%). Je hebt de toets gehaald! 🎉`
        );
        return;
    }

    const translations = lesson.translations || [];

    // Alle vertaalopdrachten moeten ingevuld zijn.
    for (let i = 0; i < translations.length; i++) {
        const answer = document.getElementById("writingAnswer" + i);
        if (!answer || !answer.value.trim()) {
            alert("Vul eerst alle vertaalopdrachten in.");
            if (answer) answer.focus();
            return;
        }
    }

    completeCurrentLesson();
}

function completeCurrentLesson(extraMessage = "") {
    if (!completedLessons.includes(currentLesson)) {
        completedLessons.push(currentLesson);
        completedLessons.sort((a, b) => a - b);
        saveProgress();
    }

    document.getElementById("quizCard").classList.add("hidden");
    document.getElementById("writingCard").classList.add("hidden");

    const complete = document.getElementById("lessonComplete");
    const completeText = document.getElementById("completeText");
    const nextButton = document.getElementById("nextLessonButton");
    const lesson = lessons[currentLesson];

    complete.classList.remove("hidden");

    let completedLabel = getLessonDisplayLabel(currentLesson);
    if (lesson.type === "review") completedLabel = "De samenvattingsles";
    if (lesson.type === "checkpoint-test") completedLabel = "De toets";
    if (currentLesson === lessons.length - 1) completedLabel = "De eindtoets";

    completeText.textContent = extraMessage ||
        completedLabel + " is afgerond. Goed bezig!";

    if (currentLesson + 1 < lessons.length) {
        nextButton.style.display = "";
        nextButton.textContent = "Volgende les";
    } else {
        completeText.textContent = "Gefeliciteerd! Je hebt de volledige cursus afgerond! 🎉";
        nextButton.style.display = "none";
    }

    updateHomeProgress();
    renderLessons();
    complete.scrollIntoView({ behavior: "smooth", block: "center" });
}

// ========================================
// OPNIEUW PROBEREN EN VOLGENDE LES
// ========================================

function retryLesson() {
    openLesson(currentLesson);
}

function goToNextLesson() {
    const next = currentLesson + 1;

    if (next < lessons.length && isUnlocked(next)) {
        openLesson(next);
    } else {
        backToCourse();
    }
}


// ========================================
// FEEDBACKFUNCTIE
// ========================================

function openFeedback() {
    document.getElementById("feedbackOverlay")
        .classList.remove("hidden");

    document.getElementById("feedbackStatus").textContent = "";
}

function closeFeedback() {
    document.getElementById("feedbackOverlay")
        .classList.add("hidden");
}

document.getElementById("feedbackForm")
    .addEventListener("submit", async function(event) {

    event.preventDefault();

    const form = this;
    const status = document.getElementById("feedbackStatus");
    const submitButton = document.getElementById("feedbackSubmit");

    document.getElementById("feedbackPage").value =
        window.location.href;

    submitButton.disabled = true;
    submitButton.textContent = "Versturen...";

    status.textContent = "";

    try {
        const response = await fetch(
            "https://formspree.io/f/xkjrdjkw",
            {
                method: "POST",
                body: new FormData(form),
                headers: {
                    "Accept": "application/json"
                }
            }
        );

        if (response.ok) {
            status.textContent =
                "Bedankt! Je feedback is succesvol verstuurd. ❤️";

            status.style.color = "#168653";

            form.reset();

            submitButton.textContent = "Verstuurd!";

            setTimeout(() => {
                closeFeedback();
                submitButton.disabled = false;
                submitButton.textContent = "Versturen";
            }, 2500);

        } else {
            throw new Error("Verzenden mislukt");
        }

    } catch (error) {
        status.textContent =
            "Oeps! Het versturen is niet gelukt. Probeer het opnieuw.";

        status.style.color = "#c94c4c";

        submitButton.disabled = false;
        submitButton.textContent = "Opnieuw proberen";
    }
});

// Formulier sluiten als je buiten het venster klikt
document.getElementById("feedbackOverlay")
    .addEventListener("click", function(event) {

    if (event.target === this) {
        closeFeedback();
    }
});

// ========================================
// APP STARTEN
// ========================================

loadProgress();
updateHomeProgress();
renderLessons();
showPage("home");
