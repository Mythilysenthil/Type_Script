let Name: string = "Mythily";
let w: number = 500;
let d: number = 25;

if (w > 0 && d > 0) {
    let total: number = w * d;
    console.log("\nEmployee Details");
    console.log(`Employee Name: ${Name}`);
    console.log(`Daily Wage: ${w}`);
    console.log(`Days Worked: ${d}`);
    console.log(`Total Salary: ${total}`);
}
else {
    console.log("Invalid wage or days worked.");
}