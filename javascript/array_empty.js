let a = [1, 2, 3, 4];

// console.log(a);

// First Method

// a=[];
// console.log(a);

// SeconD method
// console.log(a.length);
// a.length=0;
// console.log(a);

// Third method
a.splice(0, 3);
console.log(a.length);
// a.splice(0, a.length)
console.log(a);


//Fourth

// while(a.length){
//     a.pop();
// }

// console.log(a);
let arr = [10, 20, 30, 40, 50];

let removed = arr.splice(1, 2);

// console.log(arr);     // [10, 40, 50]
// console.log(removed); // [20, 30]