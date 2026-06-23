import promptSync from "prompt-sync";

const prompt = promptSync();
let n:number = Number(prompt("Enter the num:"));
for (let i=0; i<n; i++){
    console.log("Hello");
}