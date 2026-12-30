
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
