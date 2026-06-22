"use strict";
let globalvar = "I am a global variable";
function exampleFunc() {
    console.log(globalvar);
}
exampleFunc();
let funVar = 10;
console.log(funVar);
if (true) {
    console.log(funVar);
}
function someFn() {
    if (true) {
        var localVar = 1000;
        console.log(localVar);
    }
    console.log(localVar);
    function nested() {
        console.log(localVar);
    }
}
