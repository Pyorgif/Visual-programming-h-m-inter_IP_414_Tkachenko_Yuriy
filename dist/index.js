"use strict";
function createUser(id, name, email, isActive = true //не понимаю как задать его еще
) {
    return { id, name, email, isActive };
}
const user1 = createUser(1, "Max");
console.log(user1);
function createBook(book) {
    return book;
}
const book = createBook({
    title: "war and peace",
    author: "Lev Tolstoy",
    genre: "fiction",
});
console.log(book);
function calculateArea(shape, params) {
    if (shape === "circle") {
        if (params.radius === undefined) { //без этого ругается
            throw new Error("для круга нужен radius");
        }
        return Math.PI * params.radius ** 2;
    }
    if (shape === "square") {
        if (params.side === undefined) {
            throw new Error("для квадрата нужен side");
        }
        return params.side ** 2;
    }
    throw new Error("Неизвестная фигура");
}
const circleArea = calculateArea("circle", { radius: 5 });
console.log(circleArea);
const squareArea = calculateArea("square", { side: 5 });
console.log(squareArea);
function getStatusColor(status) {
    switch (status) {
        case "active":
            return "green";
        case "inactive":
            return "red";
        case "new":
            return "blue";
    }
}
console.log(getStatusColor("active"));
console.log(getStatusColor("inactive"));
console.log(getStatusColor("new"));
const upFirst = (value, uppercase = false) => {
    const result = value.charAt(0).toUpperCase() + value.slice(1);
    return uppercase ? result.toUpperCase() : result;
};
const cutAndFormat = (value, uppercase = false) => {
    const cutting = value.trim();
    return uppercase ? cutting.toUpperCase() : cutting;
};
console.log(upFirst("test"));
// "Hello world"
console.log(upFirst("test", true));
// "HELLO WORLD"
console.log(cutAndFormat("  test "));
// "hello world"
console.log(cutAndFormat("  test", true));
// "HELLO WORLD"
function getFirstElement(arr) {
    return arr.length > 0 ? arr[0] : undefined;
}
const numbers = [10, 20, 30];
const firstNumber = getFirstElement(numbers);
console.log(firstNumber); // 10
const emptyNumbers = [];
console.log(getFirstElement(emptyNumbers)); // undefined
const strings = ["apple", "banana", "cherry"];
const firstString = getFirstElement(strings);
console.log(firstString); // "apple"
const emptyStrings = [];
console.log(getFirstElement(emptyStrings)); // undefined
function findById(items, id) {
    return items.find(item => item.id === id);
}
const racers = [
    { id: 36, title: "Max Verstappen" },
    { id: 52, title: "Lewis Hamilton" },
];
const racer = findById(racers, 52);
console.log(racer);
