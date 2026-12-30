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

// א/2
function withTitle(game, title) {
    return {
        ...game,
        title: title
    };
}

const upgraded = withTitle(hangman, "איש תלוי משודרג");

console.log(upgraded.describe());
console.log(hangman.describe());
console.log(upgraded === hangman);
// א/3

function printDetails(obj) {
    let count = 0;

    for (const key of Object.keys(obj)) {
        if (typeof obj[key] !== "function") {
            console.log(key + ": " + obj[key]);
            count++;
        }
    }

    console.log("Number of properties: " + count);
}

printDetails(hangman);