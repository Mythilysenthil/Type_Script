import promptSync from "prompt-sync";

const prompt = promptSync();
let age:number = Number(prompt("Enter the age: "));
if (age > 18 && age < 55){
    console.log("Eligile");
}
else{
    console.log("Not Eligible")
}