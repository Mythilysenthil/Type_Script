import promptSync from "prompt-sync";

const prompt = promptSync();
let age: number = Number(prompt(""));
if (age >= 4) {
    console.log("Eligible");
} else {
    console.log("Not Eligible");
}