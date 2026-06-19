let person = {
    name: "Jhones Reegan",
    age: 23,
    designation: "Graphic Designer",
    hobby: "Playing Cricket"
}

delete person.designation;
console.log(person);
person['designation'] = "Artist";

delete person.age;
let length = Object.keys(person).length;
console.log(length);

let newObj = Object.entries(person);
console.log(newObj);