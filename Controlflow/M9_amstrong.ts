let num: number = 153;
let temp: number = num;
let sum: number = 0;
while (temp > 0) {
    let d = temp % 10;
    sum += d*d*d;
    temp = Math.floor(temp / 10);
}
if (sum === num) {
    console.log("Armstrong Number");
} else {
    console.log("Not an Armstrong Number");
}