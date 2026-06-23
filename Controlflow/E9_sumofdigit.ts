import promptSync from "prompt-sync";

const prompt = promptSync();

let num: number = Number(prompt("Enter a number: "));
let sum: number = 0;
while (num > 0) {
    let digit = num % 10;
    sum += digit;
    num = Math.floor(num / 10);
}
console.log("Sum of digits =", sum);