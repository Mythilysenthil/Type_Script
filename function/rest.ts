function sum(a: number, ...b: number[]): number {
    let res = a;

    for (let value of b) {
        res += value;
    }

    return res;
}

let res1 = sum(3, 5);
let res2 = sum(3, 5, 7, 9);

console.log(res1);
console.log(res2);