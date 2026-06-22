"use strict";
function someFn() {
    if (true) {
        var localVar = 1000;
        console.log(localVar); // 1st output
    }
    console.log(localVar); // 2nd output
    function nested() {
        console.log(localVar); // 3rd output
    }
    nested(); // Call the function
}
someFn();
