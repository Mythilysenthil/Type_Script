let quan: number = 600;
let price: number = 10;
let total: number = quan*price;
if (quan > 500) {
    total = total-(total*0.15);
}
console.log("Total Expense =",total);