let basic: number = 15000;
let hra: number = 0;
let da: number = 0;
if (basic <= 10000) {
    hra = basic * 0.20;
    da = basic * 0.80;
}else if (basic >= 10001 && basic <= 20000) {
    hra = basic * 0.25;
    da = basic * 0.90;
}else {
    hra = basic * 0.30;
    da = basic * 0.95;
}
let gross: number = basic + hra + da;
console.log("Gross Salary =", gross);