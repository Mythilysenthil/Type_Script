let globalvar:string = "I am a global variable";
function exampleFunc(): void {
    console.log(globalvar);
}
exampleFunc()

let funVar = 10;
console.log(funVar);
if (true){
    console.log(funVar);
}