// א/1

const hangman = {
    title: "איש תלוי",
    lesson: 3,
    emoji: "🔤",
    plays: 0,

    describe() {
        return `${this.emoji} ${this.title} | שיעור ${this.lesson}`;
    },

    play() {
        return this.plays += 1;
    }
};

console.log(hangman.describe());

hangman.play();
console.log(hangman.play());

