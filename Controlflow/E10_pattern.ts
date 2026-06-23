import promptSync from "prompt-sync";

const prompt = promptSync();
let N:number = Number(prompt("Enter the N value: "));
for (let i = 1; i <= N; i++) {
    let row = "";
    for (let j = 1; j <= i; j++) {
        row += i + " ";
    }
    console.log(row);
}