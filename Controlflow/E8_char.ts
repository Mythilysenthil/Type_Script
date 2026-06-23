let c:string = 'a';
if ((c >= 'A' && c <= 'Z') || (c >= 'a' && c <= 'z')) {
    console.log(`Given '${c}' is an alphabet`);
}
else if (c >= '0' && c <= '9') {
    console.log(`Given '${c}' is a digit`);
}
else {
    console.log(`Given '${c}' is a special character`);
}