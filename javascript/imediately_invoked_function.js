//this function is automatically call that is called imediately invoked function


// (function add(a, b) {
//     let result = a + b;
//     console.log("a +b is : " + result);
// }(10, 20));

// ((a, b) => {
//     let result = a + b;
//     console.log("a +b is : " + result);
// })(10, 20);

(function calc(c, b) {
    let result = c + b;
    console.log("Added Value :", result);
}(10, 20));