const name = "John";
const hour = 14;

let greeting;
if (hour < 12) {
    greeting = "Good morning";
} else {
    greeting = "Good afternoon";
}

console.log(greeting + ", " + name + "!");