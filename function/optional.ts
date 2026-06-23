function details(name: string, age: number, gender?: string) {
    console.log("Name:", name, "Age:", age);
    if (gender !== undefined) {
        console.log("Gender:", gender);
    }
}
details("Mythily", 21);
details("Gopinath", 24, "Male");