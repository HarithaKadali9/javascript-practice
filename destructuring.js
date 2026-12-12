// const arr=[10, 20, 30]
// const [a, b, c]=arr
// console.log(a, b, c) //10 20 30

// const user={
//     name: "Haritha",
//     age: 24,
//     city: "Hyderabad"
// }
// const {name, age}=user;
// console.log(name+" "+age)// Haritha 24
// console.log(name, age)// Haritha 24

// const arr = [10, 20, 30, 40];

// const [a, , b] = arr;

// console.log(a); //10
// console.log(b); //30
// Index	Value	Variable
// 0	10	a
// 1	20	Skipped
// 2	30	b
// 3	40	Unused

// const arr=[10]
// const [a, b=20, c=30]=arr;
// console.log(a, b, c) //10 20 30

// const user={
//     name: "Haritha",
//     age: 24
// }
// const { name: userName, age}=user
// console.log(userName)
// console.log(age)
// console.log(name) 
// //Haritha
// 24
// ReferenceError: name is not defined


// { name: firstName } → name is the property; firstName is the variable.
// { age } → age is both the property and variable name.
// { city: location } → city is the property; location is the variable.

// const user={
//     name: "Haritha",
//     age: 24,
//     address: {
//         city: "Hyderabad",
//         country: "India"
//     }
// }
// // const {address: city}=user
// // console.log(city) //{ city: 'Hyderabad', country: 'India' }
// // const {address: {city}}=user
// // console.log(city) //Hyderabad
// //console.log(address)// Reference Error
// const {address: {city1}}=user
// console.log(city1) //Hyderabad

// const {address, address: {city}}=user
// console.log(address)
// console.log(city)
//{ city: 'Hyderabad', country: 'India' }
// Hyderabad
//In object destructuring, when you use a colon, you're specifying a nested destructuring pattern or renaming the property.
//Here, address is only being used to identify which property to access. It does NOT automatically create a variable called address.

// const { address: myAddress } = user;
// console.log(myAddress); //{ city: 'Hyderabad', country: 'India' }

// const {name: firstName, address: {city: location}}=user
// console.log(firstName) //Haritha
// console.log(location) //Hyderabad
// console.log(city) //Reference Error

// const employee={
//     name: "Narendra",
//     department: {
//         name: "Software"
//     }
// }
// const {name, department: {name: deptname}}=employee
// console.log(name) //Narendra
// console.log(deptname) //Software
// console.log(department) //Reference error
//JavaScript allows properties with the same name in different nested objects. They don't conflict because they belong to different objects.

// const user = {
//     name: "Haritha",
//     address: {
//         city: "Hyderabad"
//     }
// };

// const {
//     name,
//     address: { city, country = "India" }
// } = user;

// console.log(name);
// console.log(city);
// console.log(country);
//Haritha, Hyderabad, India

// const user = {
//     name: "Haritha",
//     address: {
//         city: undefined,
//         country: null
//     }
// };

// const {
//     address: {
//         city = "Hyderabad",
//         country = "India"
//     }
// } = user;

// console.log(city);
// console.log(country); //Output: Hyderabad null
//Default values are NOT applied to null.

// const user = {
//     details: {
//         age: 0,
//         active: false,
//         city: ""
//     }
// };

// const {
//     details: {
//         age = 25,
//         active = true,
//         city = "Hyderabad"
//     }
// } = user;

// console.log(age);
// console.log(active);
// console.log(city); //0 false " "
// Actual value	Default applied?	Result
// Property missing	Yes	Default value
// undefined	Yes	Default value
// null	No	null
// 0	No	0
// false	No	false
// ""	No	Empty string