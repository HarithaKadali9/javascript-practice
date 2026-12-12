// const arr1=[10, 20, 30]
// const arr2=[...arr1] //The spread operator creates a new array and copies all the elements from arr1.
// arr2.push(40)
// console.log(arr1)
// console.log(arr2)
// [ 10, 20, 30 ]
// [ 10, 20, 30, 40 ]

// const arr1=[{name: "Haritha"}] //Here, arr1 contains an object. The array contains a reference to the object.
// const arr2=[...arr1] 
//The spread operator creates a new array, but it copies the object reference, not the actual nested object.
// arr2[0].name="Narendra"
// console.log(arr1[0].name) //Narendra
// console.log(arr2[0].name) //Narendra
//But remember, arr2[0] and arr1[0] refer to the same object!
//Therefore, changing the object through arr2 also affects what we see through arr1.
// console.log(arr2[1].name) //TypeError: Cannot read properties of undefined (reading 'name')

// const arr1=[{name: "Haritha"}]
// const arr2=[...arr1]
// arr2[0]={name: "Narendra"}
// We are NOT modifying the existing object's property.
// Instead, we are creating a completely new object and replacing the element at index 0 in arr2.
// // console.log(arr1.name)//undefined
// // console.log(arr2.name)//undefined
// console.log(arr1[0].name)//Haritha
//The original object was not modified. Only the reference stored at arr2[0] was replaced.
// console.log(arr2[0].name)//Narendra

// const obj1 = { age: 25 };
// const obj2 = obj1;
// obj2.age = 30;
// //obj2 = { age: 40 }; //TypeError: Assignment to constant variable.
// console.log(obj1.age); //30

// var obj1={age: 25}
// var obj2=obj1
// //var obj4=[...obj1] //TypeError: obj1 is not iterable
// var obj3={...obj1} //TypeError: obj1 is not iterable
// obj2.age=30
// console.log(obj1.age) //30
// console.log(obj2.age) //30
// console.log(obj3.age) //25
// obj2={age: 40}
// obj3={age: 40}
// console.log(obj1.age) //30
// console.log(obj2.age) //40
// console.log(obj3.age) //40

//allowing changing objects property even declared with const. But when trying to replace entirely it is gettinfg typeError.
//It will not get this error when using var or let
// const protects the variable binding.
// It does not freeze the object.
// Multiple variables can reference the same object.

// const user1={name: "Haritha"}
// const user2={...user1}
// user2.name="Narendra" //Only the second object is updated.
// console.log(user1.name) //Haritha
// console.log(user2.name) //Narendra
//spread copies the properties into a new object.