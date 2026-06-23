let arr = [10,20,30];
for (var val of arr){
    console.log(val);
}

let str: string = "Haii";
for (let index in str.split("")) {
    console.log(`Index: ${index}, Value: ${str[index]}`);
}