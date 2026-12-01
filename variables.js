// console.log(a);//undefined
// var a=10;
// console.log(a);//10
// a=100;
// console.log(a);//100
// //console.log(b);
// let b=20;
// console.log(b);//20
// b=200;
// console.log(b);//200
// //console.log(c);
// const c=30;
// console.log(c);//30
// // c=300; //TypeError: Assignment to constant variable.
// // console.log(c);

//Scope
// function practice(){
//     var d=40;
//     let e=50;
//     const f=60;
//     function greet(){
//         d=400;
//         e=500
           //f=600 TypeError: Assignment to constant variable.
//         const f=600; //variable shadowing
//         console.log(d);//400
//         console.log(e);
//         console.log(f);
//     }
//     console.log(d);//40
//     console.log(e);
//     console.log(f);
//     greet();//400
// }
    
// practice()
//console.log(d); //ReferenceError: d is not defined

// {
//     var a1=10;
//     let b1=20;
//     const c1=30; 
// }
// console.log(a1); //10
// console.log(b1); //ReferenceError: b1 is not defined
// console.log(c);

// let b2=30;
// console.log(b2);//30
// {
//     b2=20;
//     console.log(b2);//20
// }
// console.log(b2);//20

// const c2=30;
// console.log(c2);//30
// {
//     //c2=20; //TypeError: Assignment to constant variable.
//     const c2=20
//     console.log(c2);//20
// }
// console.log(c2);//30

// let b3=30;
// {
//     let b3=40;
//     console.log(b3);//40 variable shadowing
// }
// console.log(b3);//30

//type coercion
// console.log(typeof null); //object
// console.log(typeof undefined); //undefined
// console.log(typeof []); //object
// console.log(typeof {}); //object
// console.log(typeof function(){}); //function
// //console.log(typeof function); //SyntaxError: Unexpected token ')'
// console.log(typeof NaN); //number

// console.log("5"+2)//52
// console.log("5"-2)//3
// console.log("5"*2)//10
// console.log("5"/2)//2.5
// console.log("5"**2)//25
// console.log("5"+"5")//55
// console.log("5"+2+3)//523
// console.log("5"+2+"3")//523
// console.log(5+"2"+3)//523
// console.log(false+1)//1
// console.log(true+5)//6
// console.log(null+6)//6
// console.log(undefined+1)//NaN
// console.log("10"-"5"+"2")//52
// console.log("10"+"5"-"2")//103
//console.log(5+2+"3")//73

//primitive types vs reference types
// let data=20;
// let data1=data;
// console.log(data+ " "+data1);//20 20
// data1=30;
// console.log(data+ " "+data1); // 20 30

// let user={
//     name: "Haretha",
//     age: 24
// }
// let user1=user;
// console.log(user);// { name: 'Haretha', age: 24}
// console.log(user1);// { name: 'Haretha', age: 24}
// user.name="Haritha"
// console.log(user);// { name: 'Haritha', age: 24}
// console.log(user1);// { name: 'Haritha', age: 24}

// let arr=[1, 2, 3];
// let arr1=arr;
// console.log(arr);//[1, 2, 3]
// console.log(arr1); //[1, 2, 3]
// arr.push(4);
// console.log(arr);//[1, 2, 3, 4]
// console.log(arr1);//[1, 2, 3, 4]

// let obj1={value: 10};
// let obj2={value: 10};
// console.log(obj1==obj2); //false
// console.log(obj1===obj2); //false
// objects are compared based on their reference (identity), not their content.

// console.log(10=="10"); //true
// console.log(10==="10"); //false

// let course1={name: "Javascript"}
// let course2=course1;
// console.log(course1==course2); //true
// console.log(course1===course2); //true
// course2.name="React";
// console.log(course1==course2); //true
// console.log(course1===course2); //true
// console.log(course1.name+" "+course2.name); //React React

// let o1={value: 10}
// let o2=o1;
// o2={value : 20}
// console.log(o1==o2);//false
// console.log(o1===o2); //false
// console.log(o1+" "+o2);//[object Object] [object Object]
// console.log(o1.value+" "+o2.value);//10 20

// console.log(10 && 20) //20
// console.log(10 || 20) //10
// console.log(0 && 20) // 0
// console.log(10 && 0) //0
// console.log(0 || 20) // 20
// console.log(10 || 0) // 10
// console.log(!10) // false
// console.log(!0) // true
// //&& It checks all three because each value is truthy, and returns the last value.
// // || JavaScript finds first value is truthy, so it stops checking the remaining values. it returns first value
// console.log(!"Hello");                 // false
// console.log(!"");                      // true
// console.log(100 && 200 && 300);        // 300
// console.log(100 || 200 || 300);        // 100
// console.log(0 || null || "JavaScript"); // "JavaScript"

//Function Definitions
// add(30, 40)//70 //This works because function declarations are hoisted with their function body available before execution reaches the declaration.
// function add(a, b){
//     console.log(a+b)
// }
// add(10, 20)//30

// //Function Expressions
// console.log(func)// undefined
// //func() //TypeError: func is not a function
// var func=function sayHello(){
//     console.log("Hello")
//     sayHello(); // Allowed inside the function. if we call now func() outside it executes infinite times eventually gives stackoverflow error
// }
// func()
// func()// Hello
// sayHello() //ReferenceError: sayHello is not defined
//sayHello is the function's internal name. Since this is a named function expression, its name is accessible only inside the function itself.

//Outside the function, sayHello is not defined.
// //console.log(func()) //Hello undefined

// var func2=function(){
//  console.log("Haritha")
//  //return true; //true
// }
// func2(); //Haritha
// console.log(func2()) //Haritha undefined
// //return true; //true console.log(func2()) //Haritha true

//Arrow Functions
// const add =function(a, b){
//     return a+b;
// }
// console.log(add(10, 20))//30

// var addition=(a, b)=> a+b
// console.log(addition(10, 40))//50 

// const square=num=>num*num //implicit return and no paranthesis since only one parameter
// console.log(square(5))//25

// const sayHi=()=> "HI";
// console.log(sayHi()) //HI

// console.log(typeof xyz); // "undefined"
// console.log(xyz);        // ReferenceError

// var testing=10;
// function test(){
//     console.log(testing); // undefined
//     var testing=20;
// }
// test();

//closure
// var x=10;
// function outer(){
//     console.log("inside outer function: "+x); //inside outer function: undefined
//     var x=20;
//     function inner(){
//         console.log("inside inner function: "+x); //inside inner function: 20
//     }
//     return inner;
// }
// console.log("outer x: "+x); // outer x: 10
// var result=outer();
// result();

// function counter(){
//     let count=0; //for both let and var produces same result
//     //const gives  count++; TypeError: Assignment to constant variable.
//     return function(){
//         count++;
//         console.log(count);
//     }
// }
// let result=counter();
// result(); //1
// result(); //2
// result(); //3

//This is called closure-based data privacy.below code 👇🏻
// function counter(){
//     let count=0; 
//     return function(){
//         count++;
//        return count;
//     }
// }
// let a=counter();
// let b=counter();
// console.log(a()); //1
// console.log(a()); //2
// console.log(b());//1
// console.log(a());//3
// console.log(b());//2

// function demo(){
//     for(var i=1;i<=3;i++){
//         setTimeout(function(){
//             console.log(i) //4 4 4 
//         }, 1000)
//     }
// }
// demo()

// function demo(){
//     //In a for loop, let creates a new lexical binding for each iteration.
//     for(let i=1;i<=3;i++){
//         setTimeout(function(){
//             console.log(i) //1 2 3 
//         }, 1000)
//     }
// }
// demo()

//IIFE
// function demo(){
//     //Every IIFE execution creates a separate function scope with its own j.
//     //setTimeout doesn't wait before the loop continues. It schedules the callback, and the loop continues immediately. The callbacks execute later.
//     for(var i=1;i<=3;i++){
//         (function(j){
//             setTimeout(function(){
//                 console.log(j) //1 2 3
//             }, 1000)
//         })(i)
//     }
// }
// demo()

//Data privacy
// function BankAccount(){
//     let balance=1000;
//     return{
//         deposit: function(amount){
//             balance+=amount
//             console.log(balance)
//         },
//         withdraw: function(amount){
//             balance-=amount;
//             console.log(balance)
//         }
//     }
// }
// let account=BankAccount();
// //We return an object containing two methods:
// //we have two methods in this object, dont have variable. so we cant access that variable
// //Both methods can access the balance variable because of closures.
// account.deposit(500)//1500
// account.withdraw(200)//1300
// //Because balance is a local variable inside bankAccount(). It is not a property of the returned object.
// //Only deposit and withdraw are properties of account.
// console.log(account.balance)//undefined

//this keyword
// const user={
//     name: "Haritha",
//     normalFunction:function func(){
//         console.log(this.name);
//     },
//     arrowFunction: ()=>{
//         console.log(this.name)
//     }
// }
// user.normalFunction() //Haritha
// user.arrowFunction() //undefined


// function greet(){
//     console.log(this)
// }
// greet() // in strict mode it is undefined
// in non strict mode it is window object

// const user={
//     name: "Asish",
//     greet: function(){
//         return ()=>{
//             console.log(this.name)
//         }
//     }
// }
// console.log("Hi Haritha")
// const result=user.greet(); //stores the result of returned function
// result() //prints Asish

// const user ={
//     name:"Kadali",
//     greet:()=>{
//         return function(){
//             console.log(this.name);
//         }
//     }
// }
// const result=user.greet();
// result() //undefined

// const user={
//     name: "Kanakam",
//     greet: function(){
//         console.log(this.name);
//     }
// }
// user.greet()// Kanakam
// const res=user.greet;
// res()//undefined

// const user={
//     name: "Kanakam",
//     greet: ()=>{
//         console.log(this.name);
//     }
// }
// user.greet()// undefined
// const res=user.greet;
// res()//undefined

//call
// const user={
//     name: "Kanakam",
//     greet: function(){
//         console.log(this.name);
//     }
// }
// user.greet()// Kanakam
// const res=user.greet;
// res.call(user)//Kanakam
//another refers to the test function.
//.call(person) tells JavaScript that this should refer to the person object.

// const user={
//     name: "Kanakam",
//     greet: ()=>{
//         console.log(this.name);
//     }
// }
// user.greet()// undefined
// const res=user.greet;
// res.call(user)//undefined

// const user={
//     name: "Kanakam",
//     greet: function(){
//         console.log(this.name);
//     }
// }
// user.greet()// Kanakam
// const res=user.greet.bind(user);
// res()//Kanakam

// const user={
//     name: "Kanakam",
//     greet: ()=>{
//         console.log(this.name);
//     }
// }
// user.greet()// undefined
// const res=user.greet.bind(user);
// res.call(user)//undefined

// const person={
//     name: "Haritha",
//     greet: function(){
//         const arrowFunc=(obj)=>{
//             console.log(obj.name)
//             //obj.name → Narendra (because we passed the object as an argument).
//             console.log(this.name)
//             //this.name → Haritha (because the arrow function inherits this from the regular greet() method).
//         }
//         arrowFunc({name: "Narendra"})
//     },
//     // sayHi: function(){
//     //     return greet()//reference error
//     // }
// }
// person.greet()//Narendra Haritha


// const person={
//     name:"Nagasai",
//     greet:function(){
//         console.log(this.name)//Nagasai
//         const another=function(){
//             console.log(this.name)//undefined
//         }
//         another()
//     }
// }
// person.greet(); //Nagasai undefined

// const person={
//     name:"Manohar",
//     greet:function(){
//         name:"Narendra"
//         console.log(this.name)//Manohar
//         const another=function(){
//             console.log(this.name)//undefined
//         }
//         another()
//     }
// }
// person.greet(); //Nagasai undefined

// const person={
//     name:"Manohar",
//     greet:function(){
//         name="Narendra"
//         console.log(this.name)//Manohar Because person.greet() is called using the person object.
//         const another=function(){
//             console.log(this.name)//Narendra In a typical non-strict browser script, this creates or updates the global window.name property.
//         }
//         another()
//     }
// }
// person.greet(); //

// const person={
//     name:"Narendra",
//     greet:function(){
//         const arrowFunc=()=>{
//             console.log(this.name)
//         }
//         return arrowFunc
//     }
// }
// const result=person.greet(); //now it contains arrowFunc
// const newPerson={
//     name: "Haritha"
// }
// result.call(newPerson)//only prints narendra. It tries to change this to newPerson.
//arrow functions don't allow .call() to override their lexical this.

// const person={
//     name:"Haritha",
//     greet: function(){
//         const arrowFunc=()=>{
//             console.log(this.name)//
//         }
//         const regularFunc=function(){
//             console.log(this.name)//
//         }
//         arrowFunc();//Haritha
//         regularFunc.call({name: "Narendra"})//Narendra
//         regularFunc({name: "Narendra"})//undefined
        
        
//     }
// }
// person.greet()

//closures
// function outer(){
//     const value=30
//     function inner(){
//         console.log(value)
//     }
//     inner();
// }
// outer();//30
//This is called lexical scoping.

// function user(){
//     let name="Haritha"
//     function  nameofUser(){
//         console.log(name);
//     }
//     return nameofUser
// }
// const res=user();
// res()//Haritha
//This is called a closure.

// function outer(){
//     let count=0;
//     function inner(){
//         count++;
//         console.log(count);
//     }
//     return inner
// }
// const res=outer()
// res()//1
// res()//2
// res()//3
//Important: Even though outer() has finished executing, the inner function remembers the count variable through its closure.
//A closure doesn't create a new copy of the variable every time the function executes.
//It remembers the same variable and its updated value.

// function outer(){
//     let count=10;
//     return function inner(){
//         let count=20;
//         count++;
//         console.log(count)
//     }
// }
// const res=outer();
// res();//21
// res();//21
// res();//21
//The outer count is 10, but notice something important: the inner function declares another variable with the same name.

// function outer(){
//     let count=10;
//     function inner(){
//         count=20;
//         count++;
//         console.log(count)
//     }
//     return inner
// }
// const res=outer()
// res()//21
// res()//21
// res()//21
//Here, we are NOT creating a new variable.
//We are updating the existing outer count variable.
//Every time the function executes, we reset it to 20, increment it, and print 21.

// function outer(){
//     let count=0;
//     function inner(){
//         count++;
//         console.log(count)
//     }
//     return inner;
// }
// const res1=outer();
// const res2=outer();
// res1()//1
// res1()//2
// res2()//1
// res1()//3
// res2()//2

//setTimout with closures
// function outer(){
//     let count=10;
//     setTimeout(function(){
//         console.log(count)
//     }, 2000) //for 0 0r 1000 or 2000 etc. it will be same
//     count=20
// }
// outer()//20
// This schedules the callback to execute after approximately 2 seconds.
// Important: The callback remembers the count variable through closure. It doesn't take a snapshot of its current value.

// function test(){
//     for(var i=1; i<=3;i++){
//         setTimeout(()=>{ //either arrow or regular function. It is same output
//             console.log(i)
//         }, 2000)
//     }
// }
// test()// 4 4 4
// var is function-scoped, not block-scoped.
// That means all three callback functions share the same i variable.

// function test(){
//     for(let i=1; i<=3;i++){
//         setTimeout(()=>{ //either arrow or regular function. It is same output
//             console.log(i)
//         }, 0)
//     }
// }
// test()// 1 2 3

// function outer(){
//     for(var i=1;i<=3;i++){
//         (function(j){
//             setTimeout(function(){
//                 console.log(j)
//             }, 3000)
//         })(i)
//     }
// }
// outer()//1 2 3
// IIFE is a function that executes immediately after it is created.
// The IIFE executes immediately and schedules the callback.
// The callback remembers j = 1 through closure.
//Before let was introduced, developers used IIFEs to create a separate function scope for each loop iteration. By passing the current value of i as an argument, each IIFE creates its own variable j, which is remembered by the callback through closure.

