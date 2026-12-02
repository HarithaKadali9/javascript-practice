// const user = {
//     name: "Haritha",
//     address: {
//         city: "Hyderabad"
//     }
// };

// console.log(user.address.city); //Hyderabad
// console.log(user.company.name); //TypeError: Cannot read properties of undefined

// const user = {
//     name: "Haritha",
//     address: {
//         city: "Hyderabad"
//     }
// };

// console.log(user.address?.city);
// console.log(user.company?.name);
// Hyderabad
// undefined

// Optional chaining with arrays
// const users = ["Haritha", "Narendra"];

// console.log(users?.[0]); // Haritha
// console.log(users?.[5]); // undefined

//Optional chaining with functions
// const user = {
//     name: "Haritha"
// };

// user.greet?.(); //If greet doesn't exist, JavaScript doesn't throw an error.

// const user=null
// const res=user ?? "Guest"
// console.log(res) //Guest
//Because user is null, JavaScript takes the default value "Guest".

// let age = 0;
// console.log(age || 18); //18 //It checks whether the left-hand value is falsy.Since 0 is falsy, it returns 18.
// console.log(age ?? 18); //0

// Using ?? (Nullish coalescing):
// It checks only:
// - null
// - undefined

// console.log(null ?? "Default");      // Default
// console.log(undefined ?? "Default"); // Default
// console.log(0 ?? 100);               // 0
// console.log(false ?? true);          // false
// console.log("" ?? "Hello");          // ""

//Object.keys(), Object.values(), Object.entries()
// const obj={
//     name: "Haritha",
//     age: 24,
//     city: "Hyderabad"
// }
// console.log(Object.keys(obj))
// console.log(Object.values(obj))
// console.log(Object.entries(obj))
// [ 'name', 'age', 'city' ]
// [ 'Haritha', 24, 'Hyderabad' ]
// [ [ 'name', 'Haritha' ], [ 'age', 24 ], [ 'city', 'Hyderabad' ] ]

// const user = {
//     name: "Haritha",
//     age: 24,
//     city: "Hyderabad"
// };

// for (let [key, value] of Object.entries(user)) {
//     console.log(key, value);
// }
// name Haritha
// age 24
// city Hyderabad

//Mutable operations
// let numbers = [10, 20, 30];

// numbers.push(40);

// console.log(numbers); //[10, 20, 30, 40] The original array itself is modified.

// Some common mutable array methods:
// Method	Purpose
// push()	Adds element at the end
// pop()	Removes last element
// shift()	Removes first element
// unshift()	Adds element at the beginning
// splice()	Adds, removes or replaces elements
// sort()	Sorts the original array
// reverse()	Reverses the original array
//Immutable operations
// let numbers = [10, 20, 30];

// let newNumbers = [...numbers, 40];

// console.log(numbers);
// console.log(newNumbers);
// [10, 20, 30]
// [10, 20, 30, 40]
// Original array remains unchanged.
// New array contains the additional element.
// Some common immutable approaches:
// Method / Operator	Purpose
// map()	Creates a new transformed array
// filter()	Creates a new filtered array
// slice()	Returns a shallow copy or portion
// concat()	Creates a combined array
// Spread (...)	Creates a shallow copy
// toSorted()	Returns a sorted copy
// toReversed()	Returns a reversed copy

// A higher-order function is a function that either:
// 1. Takes another function as an argument.
// 2. Returns another function.

//Taking a function as an argument
// function greet(name){
//     return "Hello "+name;
// }
// function processUser(callback){
//     console.log(callback("Haritha"))
// }
// processUser(greet) //Output: Hello Haritha
// We create a function called greet.
// We create another function called processUser.
// processUser accepts a function as an argument.
// We pass greet into processUser.
// processUser executes the received function using callback().

// B. Returning another function
// function outer(){
//     return function inner(){
//         console.log("Hello Haritha")
//     }
// }
// const res=outer()
// res() //Hello Haritha
// outer() executes.
// It returns the inner function.
// result stores the returned function.
// result() executes the inner function.

// JavaScript provides some commonly used higher-order functions.
// map(): Creates a new array by transforming each element.
// const arr=[1, 2, 3, 4, 5]
// const res=arr.map(num=>num*2)
// console.log(res) //[ 2, 4, 6, 8, 10 ]

// Creates a new array containing elements that satisfy a condition.
// const numbers=[1, 2, 3, 4, 5]
// const res=numbers.filter(num=>num%2==0)
// console.log(res) //[ 2, 4 ]

// reduce(): Reduces an array into a single value.
// const arr1=[1, 2, 3, 4, 5]
// const res=arr1.reduce((sum, num)=>sum+num, 0)
// console.log(res) //15
// console.log(typeof res) //number
// Step by step:
// - Initial sum = 0
// - First iteration: 0 + 10 = 10
// - Second iteration: 10 + 20 = 30
// - Third iteration: 30 + 30 = 60