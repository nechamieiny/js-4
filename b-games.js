
// ב:

class GameInfo {
    constructor(title, emoji, lesson, link) {
        this.title = title;
        this.emoji = emoji;
        this.lesson = lesson;
        this.link = link;
        this.addedAt = new Date();
    }

    describe() {
        return `${this.emoji} ${this.title} | שיעור ${this.lesson}`;
    }

    isFromLesson(lesson) {
        return this.lesson === lesson;
    }

    card() {
        const date = this.addedAt.toLocaleDateString("he-IL");

        return `
            <div class="game-card">
                <div class="game-icon">${this.emoji}</div>
                <h2>${this.title}</h2>
                <span class="badge">שיעור ${this.lesson}</span>
                <span class="date">${date}</span>
                <a class="play" href="${this.link}">למשחק</a>
            </div>
        `;
    }
}



 // ב
const catalog = [
    new GameInfo("משחק ניחושים", "🔢", 1, "https://nechamieiny.github.io/js-1/part-c.html"),
    new GameInfo("משחק ניחושים משודרג", "🔟", 1, "https://nechamieiny.github.io/js-1/part-d.html"),
    new GameInfo("איש תלוי", "🔤", 3, "https://nechamieiny.github.io/js-3/"),
    new GameInfo("איש תלוי משודרג", "🔠", 3, "https://nechamieiny.github.io/js-3-2/")
];

function fromLesson(list, lesson) {
    const result = [];

    for (const game of list) {
        if (game.isFromLesson(lesson)) {
            result.push(game);
        }
    }

    return result;
}

const ALL_LESSONS = 0;

function render(list, selected) {
    document.body.innerHTML = `
        <h1>המשחקים שלי</h1>
        <p class="subtitle">כל המשחקים שבניתי במהלך הקורס</p>

        <div class="filters">
            <button class="${selected === ALL_LESSONS ? "active" : ""}"
                onclick="showLesson(0)">הכול</button>

            <button class="${selected === 1 ? "active" : ""}"
                onclick="showLesson(1)">שיעור 1</button>

            <button class="${selected === 3 ? "active" : ""}"
                onclick="showLesson(3)">שיעור 3</button>
        </div>

        <div class="games">
            ${list.map(game => game.card()).join("")}
        </div>
    `;
}

function showLesson(n) {
    if (n === ALL_LESSONS) {
        render(catalog, ALL_LESSONS);
    } else {
        render(fromLesson(catalog, n), n);
    }
}

showLesson(ALL_LESSONS);

console.log("מספר המשחקים בקטלוג:", catalog.length);

// ב/3

// מספר הרווחים להזחה ב-JSON
const JSON_INDENT = 2;

// המרת הקטלוג למחרוזת JSON
const catalogJSON = JSON.stringify(catalog, null, JSON_INDENT);

console.log("הקטלוג כ-JSON:");
console.log(catalogJSON);

// המרת מחרוזת JSON בחזרה למערך
const parsedCatalog = JSON.parse(catalogJSON);

// הצגת שם המשחק הראשון
console.log(parsedCatalog[0].title);

// הצגת סוג הנתון של תאריך ההוספה
console.log(typeof parsedCatalog[0].addedAt);

// התאריך הופך למחרוזת בתהליך ההמרה ל-JSON.

// המתודות של המחלקה לא נשמרות בתהליך ההמרה ל-JSON,
// ולכן הקריאה הבאה לא תעבוד:
// console.log(parsedCatalog[0].describe());

// יצירת אובייקט חדש באמצעות המחלקה GameInfo
const restoredGame = new GameInfo(
    parsedCatalog[0].title,
    parsedCatalog[0].emoji,
    parsedCatalog[0].lesson,
    parsedCatalog[0].link
);

// הצגת תיאור המשחק
console.log(restoredGame.describe());

