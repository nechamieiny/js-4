// ג - מצאי את השגיאות

class Product {
    constructor(name, price) {
        this.name = name;
        this.price = price;
    }

    describe() {
        // תיקון 1: צריך this.price כדי לגשת למחיר של האובייקט.
        return "המחיר: " + this.price;
    }
}

const item = {
    price: 12,
    amount: 3,

    // תיקון 2: מתודה רגילה מאפשרת להשתמש ב-this של item.
    total() {
        return this.price * this.amount;
    }
};

// תיקון 3: כדי ליצור מופע של מחלקה צריך להשתמש ב-new.
const bread = new Product("חלה", 12);

// תיקון 4: יוצרים אובייקט חדש כדי ששינוי המחיר לא ישנה את bread.
const sale = new Product(bread.name, bread.price);
sale.price = 10;

// המרה ל-JSON
const text = JSON.stringify(bread);
const data = JSON.parse(text);

console.log(bread.describe());
console.log(item.total());
console.log(bread.price);
console.log(sale.price);

// תיקון 5: JSON.parse לא מחזירה מופע של Product,
// ולכן יוצרים מופע חדש כדי להשתמש במתודה describe.
const restoredBread = new Product(data.name, data.price);
console.log(restoredBread.describe());