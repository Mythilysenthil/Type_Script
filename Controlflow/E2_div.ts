import promptSync from "prompt-sync";

const prompt = promptSync();

let num: number = Number(prompt("Enter a number: "));
if (num % 7 === 0) {
    console.log(`${num} is divisible by 7`);
}