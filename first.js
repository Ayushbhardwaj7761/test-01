function add(a, b) {
    console.log(a + b);
}
add(3, 5);


function subtract(a, b) {
    console.log(a - b);
}

subtract(4, 6);

function multiply(a, b) {
    console.log(a * b);
}

multiply(2, 2);

function divide(a, b) {
    console.log(a / b);
}
divide(4, 2);

function greet(a) {
    console.log("hello", a);
}
greet("ayush");





function showDate() {
    const date = new Date()

    console.log(`${date.getHours()}:${date.getMinutes()}:${date.getSeconds()}`)
}

showDate()