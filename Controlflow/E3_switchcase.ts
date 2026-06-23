let ch: string = 'e';

switch (true) {
    case (ch == 'a' || ch == 'e' || ch == 'i' || ch == 'o' || ch == 'u' ||
          ch == 'A' || ch == 'E' || ch == 'I' || ch == 'O' || ch == 'U'):
        console.log("Vowel");
        break;
    case ((ch >= 'a' && ch <= 'z') || (ch >= 'A' && ch <= 'Z')):
        console.log("Consonant");
        break;
    default:
        console.log("Symbol");
}