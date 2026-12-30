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
// א/4

const LONG_MINUTES = 35;

const games = [
    { title: "משחק ניחושים", lesson: 1, minutes: 35 },
    { title: "משחק ניחושים משודרג", lesson: 1, minutes: 25 },
    { title: "איש תלוי", lesson: 3, minutes: 40 },
    { title: "איש תלוי משודרג", lesson: 3, minutes: 30 }
];

let totalMinutes = 0;
let longestGame = games[0];
let longGamesCount = 0;

for (const game of games) {
    totalMinutes += game.minutes;

    if (game.minutes > longestGame.minutes) {
        longestGame = game;
    }

    if (game.minutes >= LONG_MINUTES) {
        longGamesCount++;
    }
}

console.log(totalMinutes);
console.log(longestGame.title);
console.log(longGamesCount);