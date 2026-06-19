let love = {
    name: "Jhones Reegan",
    age: 12
}

// console.log("love", love);
let person = JSON.stringify(love);
let newPerson = JSON.parse(person);
console.log(person);
// console.log(newPerson.name);

let people = [
    {
        id: 1,
        ename: "Ish",
        age: 22
    },
    {
        id: 2,
        ename: "Vithya",
        age: 24
    },
    {
        id: 1,
        ename: "Gayathiri",
        age: 26
    }
];
var output = '';
var age = '';
for (i = 0; i < people.length; i++) {
    output += '<li>' + people[i].ename + '</li>';
    age += '<li>' + people[i].age + '</li>';
}
console.log(age)
document.getElementById('people').innerHTML = output;
document.getElementById('age').innerHTML = age;
