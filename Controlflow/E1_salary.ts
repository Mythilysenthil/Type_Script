import promptSync from "prompt-sync";

const prompt = promptSync();

let name: string = prompt("Employee Name: ");
let w: number = Number(prompt("Daily Wage: "));
let d: number = Number(prompt("Number of Days Worked: "));

if (w > 0 && d > 0) {
    let total: number = w * d;
    console.log("\nEmployee Details");
    console.log(`Employee Name: ${name}`);
    console.log(`Daily Wage: ${w}`);
    console.log(`Days Worked: ${d}`);
    console.log(`Total Salary: ${total}`);
}
else {
    console.log("Invalid wage or days worked.");
}