//promises
// const promise=new Promise((resolve, reject)=>{
//     resolve("Failure")
// })
// promise.then((result)=>{
//     console.log(result) //Failure
// })

// const promise=new Promise((resolve, reject)=>{
//     reject("Something went wrong")
// })
// promise.then((result)=>{ //.then() handles successful completion by default.
//     console.log("Success"+result)
// })
// promise.catch((error)=>{// .catch() handles rejected Promises.
//     console.log("Error", error)
// })
//output: Error Something went wrong....

// const promise=new Promise((resolve, reject)=>{
//     resolve("Completed")
// })
// promise
//     .then((result)=>{
//         console.log(result)
//     })
//     .catch(error=>{
//         console.log(error)
//     })
//     .finally(()=>console.log("Finished"))
//output: Completed Finished

// console.log("Start")//This is synchronous code, so it executes immediately.
// const promise=new Promise((resolve, reject)=>{
//     console.log("Inside promise")//The Promise executor function runs synchronously.That means console.log("Inside Promise") executes immediately/
//     resolve("Success") //After synchronous code finishes, JavaScript processes the microtask queue.
// })
// promise.then((result)=>{
//     console.log(result) //Even though the Promise is already resolved, the .then() callback doesn't execute immediately.It gets scheduled as a microtask.
// }).catch((error)=>{
//     console.log("Error")
// })
// console.log("End") //JavaScript continues executing synchronous code first.
// Output: Start Inside promise End Success

//Promise vs setTimeout
// console.log("Start")
// setTimeout(()=>{
//     console.log("timeout function")
// }, 0) //The callback is scheduled as a timer task. It doesn't execute immediately.
// Promise.resolve().then(()=>{
//     console.log("Promise")
// }); //.then() callback is scheduled in the microtask queue.
// console.log("End")
// //Output: Start End Promise timeout function
//After synchronous execution finishes:
//1. JavaScript processes the microtask queue first.
//2. Then it processes the next eligible task, such as the setTimeout callback.

// console.log("A")
// setTimeout(()=>{
//     console.log("B")
// }, 0) //The callback is scheduled as a timer task.
// Promise.resolve().then(()=>{
//     console.log("C") //C is added to the microtask queue.
// })
// Promise.resolve().then(()=>{
//     console.log("D") //D is added to the microtask queue, after C.
// })
// console.log("E")
//Microtasks execute in FIFO order (First In, First Out).
//- First: C
//- Second: D
//Output A E C D B

//Promise Chaining
// Promise.resolve(10)
// .then(value=>{
//     console.log(value)
//     return value*2;
// })
// .then(value=>{
//     console.log(value)
//     return value*2;
// })
// .then(value=>{
//     console.log(value)
// })
//Output: 10 20 40
//Each .then() receives the value returned by the previous .then().
//Each .then() returns a new Promise.

//what if it is not returning anything
// Promise.resolve(10)
// .then(value=>{
//     console.log(value)
//     value*2 //We didn't write return value * 2. So the callback implicitly returns undefined.
// })
// .then(value=>{
//     console.log(value)
// })
//10 undefined
//Look carefully at the first .then(). Is it returning anything?
// Promise.resolve(10)
//     .then(value=>{
//         console.log(value)
//         throw new Error("something went wrong")
//     })
//     .then(value=>{
//         console.log("Second"+value)
//     })
//     .catch(error=>{
//         console.log("Error occured: "+error)
//     })
//Output: 10 Error occured: Error: something went wrong

// const promise=new Promise((resolve, reject)=>{
//     console.log("Inside Executor") //The Promise executor runs synchronously.So it immediately prints:Inside executor
//     resolve("First") //The Promise is now fulfilled with "First".
// })
// Promise.resolve("Second").then(data=>{
//     console.log(data)
// }) //The Promise is already fulfilled, but its .then() callback is scheduled in the microtask queue.It doesn't print yet.
// promise.then(value=>{
//     console.log(value)
// }) //This callback is also scheduled in the microtask queue.
// console.log("End") //Synchronous execution continues
//Inside executor
// End
// Second
// First
//JavaScript processes the callbacks in FIFO order 1. Second 2. First

// const promise=new Promise((resolve, reject)=>{ //Promise is created Initially, the Promise is in the pending state.
//     resolve("Haritha")//Now the Promise becomes fulfilled with the value "Success". //A Promise becomes fulfilled when resolve() is called, NOT when .then() executes.
// })
// promise.then(result=>{ //Because the Promise is fulfilled, the .then() callback is scheduled to execute.
//     console.log(result)
// })
// resolve("Haritha") → Promise becomes fulfilled.
// "Haritha" → Fulfillment value.
// result → Receives "Haritha" inside .then().
//Once a Promise is fulfilled or rejected, its state cannot change again. Calling resolve() or reject() afterward won't change its settled state.

//promise.all
// const p1=Promise.resolve("Apple")
// const p2=Promise.resolve("Mango")
// const p3=Promise.resolve("Banana")
//All three Promises are already fulfilled.
// Promise.all([p1, p2, p3]) //Promise.all() produces an array containing all three fulfillment values.
//     .then((result)=>{
//         console.log(result) //[ 'Apple', 'Mango', 'Banana' ]
//     })

// const p1=Promise.resolve("Apple")
// const p2=Promise.reject("Mango failed") //Since one Promise (p2) is rejected, the entire Promise.all() returned Promise becomes rejected.
// const p3=Promise.resolve("Banana")
// Promise.all([p1, p2, p3])
//     .then(value=>{
//         console.log(value)
//     })
//     .catch(error=>{
//         console.log(error+" Error occured") //The .catch() receives "Mango failed".
//     })
// //Mango failed Error occured

// const p1=new Promise((resolve)=>{
//     setTimeout(()=>resolve("Apple"), 3000)
// })
// const p2=new Promise((resolve)=>{
//     setTimeout(()=>resolve("Banana"), 1000)
// })
// const p3=new Promise((resolve)=>{
//     setTimeout(()=>resolve("Mango"), 2000)
// })
// Promise.all([p1, p2, p3]) //Promise.all() maintains the original array order, not the completion order.
//     .then((result)=>console.log(result))
    //Output: ["Apple", "Banana", "Mango"]
//Promise.all() preserves the input order, regardless of which Promise completes first.

// const p1=Promise.resolve(10)
// const p2=20
// const p3=Promise.resolve(30)
// Promise.all([p1, p2, p3]) //Promise.all() accepts both Promises and normal values.
//     .then((value)=>{
//         console.log(value)
//     })
// Promise.all([
//     Promise.resolve(10),
//     Promise.resolve(20),
//     Promise.resolve(30)
// ]).then((value)=>{
//     console.log(value)
// }) //Output: [ 10, 20, 30 ]

//Next: Promise.allSettled()
// const p1 = Promise.resolve("Apple");
// const p2 = Promise.reject("Banana failed");
// const p3 = Promise.resolve("Mango");

// Promise.allSettled([p1, p2, p3])
//     .then((result) => {
//         console.log(result);
//     });
////The result contains three objects
//Output:
//     [
//   { status: 'fulfilled', value: 'Apple' },
//   { status: 'rejected', reason: 'Banana failed' },
//   { status: 'fulfilled', value: 'Mango' }
// ]
// Notice two important properties:
// - status tells us whether the Promise fulfilled or rejected.
// - value contains the successful result.
// - reason contains the rejection reason.

// const p1 = Promise.resolve(100);
// const p2 = Promise.reject("Error"); //p2 is rejected with the reason "Error".
// const p3 = Promise.resolve(300);

// Promise.allSettled([p1, p2, p3])
//     .then((result) => {
//         console.log(result[1].status);
//         console.log(result[1].reason);
//     });

//Output: rejected
//Error

// const p1=Promise.resolve("A")
// const p2=Promise.reject("B")
// Promise.allSettled([p1, p2])
//     .then(result=>{
//         console.log(result.length)
//         console.log(result[0].value)
//         console.log(result[1].reason)
//     })
//     .catch(error=>console.log("Error: "+error))
//Output: 2 A B
//Why doesn't .catch() execute?
// Promise.allSettled() fulfills with the results of all input Promises, even when some input Promises reject.
// Therefore, .then() executes and .catch() does not execute.
// Method	Key behaviour
// Promise.all()	Rejects if any input rejects
// Promise.allSettled()	Waits for every input to settle

//Promise.race
// const p1=Promise.resolve("A")
// const p2=Promise.reject("B")
// Promise.race([p1, p2])
//     .then(value=>{
//         console.log(value)
//     }) //A

// const p1=new Promise((resolve, reject)=>{
//     setTimeout(()=>{resolve("After 3 seconds")}, 3000)
// })
// const p2=new Promise((resolve, reject)=>{
//     setTimeout(()=>{resolve("After 2 seconds")}, 2000)
// })
// const p3=new Promise((resolve, reject)=>{
//     setTimeout(()=>{resolve("After 1 second")}, 1000) //Here, p3 finishes first, after 1 second, so its value  wins.
// })
    
// Promise.race([p1, p2, p3])
//     .then(value=>{
//         console.log(value)
//     })//After 1 second

// const p1=new Promise(reject=>{
//     setTimeout(()=>reject("Apple failed"), 1000)
// })
// const p2=new Promise(resolve=>{
//     setTimeout(()=>resolve("Apple Succeeded"), 3000)
// })
// Promise.race([p1, p2])
//     .then(value=>{
//         console.log(value)
//     })
//     .catch(error=>{
//         console.log(error)
//     })//Apple failed
    //Promise.race() considers the first Promise to settle, whether fulfilled OR rejected.

// const p1=Promise.resolve("Without timer")
// const p2=new Promise(resolve=>{
//     setTimeout(()=>resolve("With timer 2seconds"), 2000)
// })
// Promise.race([p1, p2])
//     .then(value=>{
//         console.log(value)
//     }) //Without timer
// What are resolve and reject?
// They are functions provided by JavaScript to the Promise executor function.

// const p1=new Promise((resolve, reject)=>{
//     let apiResult=true
//     if(apiResult) resolve("Data fetched successfully")
//     else reject("Something went wrong")
// }).then(value=>{
//     console.log(value)
// })
//Data fetched successfully

// const promise = new Promise((resolve, reject) => {
//     resolve("Success");
//     reject("Error");
// });

// promise
//     .then((result) => console.log(result))
//     .catch((error) => console.log(error));
// //Success
// resolve("Success") is called first.
// The Promise becomes fulfilled with the value "Success".
// reject("Error") is called afterward, but it cannot change the Promise's state.
// Therefore, .then() executes, and .catch() does not.
// A Promise can settle only once.
// - First resolve() → Fulfilled.
// - First reject() → Rejected.
// - Any subsequent calls to either function are ignored.

//Promise.any
// const p1=Promise.resolve("first")
// const p2=Promise.resolve("second")
// Promise.any([p1, p2])
//     .then(value=>{
//         console.log(value)
//     })//first

// const p1=Promise.reject("first")
// const p2=Promise.resolve("second")
// Promise.any([p1, p2])
//     .then(value=>{
//         console.log(value)
//     })//second

// const p4=new Promise((resolve, reject)=>{
//     setTimeout(()=>reject("first failed promise with 3sec"), 3000)
// })
// const p1=new Promise((resolve, reject)=>{
//     setTimeout(()=>resolve("first succeed promise with 0sec"), 0)
// })
// const p2=new Promise((resolve, reject)=>{
//     setTimeout(()=>resolve("first succeed promise with 1sec"), 2000)
// })
// const p3=new Promise((resolve, reject)=>{
//     setTimeout(()=>resolve("first succeed promise with 3sec"), 3000)
// })
// Promise.race([p1, p2, p3, p4])
//     .then(value=>{
//         console.log(value)
//     })//first succeed promise with 0sec

// const p1=new Promise((resolve, reject)=>{
//     setTimeout(()=>reject("A failed"), 1000)
// })
// const p2=new Promise((resolve, reject)=>{
//     setTimeout(()=>resolve("B"), 2000)
// })
// const p3=new Promise((resolve, reject)=>{
//     setTimeout(()=>resolve("C"), 3000)
// })
// Promise.any([p1, p2, p3]) //Promise.any() ignores rejected Promises and waits for the first fulfilled Promise.
//     .then(value=>{
//         console.log(value)
//     })
//     .catch(error=>{
//         console.log(error)
//     })
//Output: B

// const p1 = Promise.reject("Apple failed");
// const p2 = Promise.reject("Banana failed");
// const p3 = Promise.reject("Mango failed");

// Promise.any([p1, p2, p3])
//     .then((result) => {
//         console.log(result);
//     })
//     .catch((error) => {
//         console.log(error)
//         console.log(error.name);
//         console.log(error.errors);
//     });
// [AggregateError: All promises were rejected] {
//   [errors]: [ 'Apple failed', 'Banana failed', 'Mango failed' ]
// }
// AggregateError
// [ 'Apple failed', 'Banana failed', 'Mango failed' ]
// Step 1: All three Promises reject.
// Step 2: Promise.any() waits for a successful Promise.
// But none of the three Promises fulfills.
// Step 3: What happens?
// Promise.any() rejects with an AggregateError containing all the rejection reasons.

// const p1 = new Promise((resolve, reject) => {
//     setTimeout(() => reject("Error 1"), 1000);
// });

// const p2 = new Promise((resolve) => {
//     setTimeout(() => resolve("Success 2"), 2000);
// });

// const p3 = new Promise((resolve) => {
//     setTimeout(() => resolve("Success 3"), 3000);
// });
// Promise.race([p1, p2, p3]).then(value=>console.log(value)).catch(err=>console.log(err)) //Error 1
// Promise.any([p1, p2, p3]).then(value=>console.log(value)) //Success 2

// const p1 = Promise.resolve("A");
// const p2 = Promise.reject("B");
// const p3 = Promise.resolve("C");

// // Promise.race([p1, p2, p3])
// //     .then((result) => console.log("Then:", result)) //Then A
// //     .catch((error) => console.log("Catch:", error));
// Promise.race([p2, p1, p3])
//     .then((result) => console.log("Then:", result)) 
//     .catch((error) => console.log("Catch:", error)); //Catch: B
//     //A An important detail: when multiple Promises are already settled, their reactions are scheduled in the order they are iterated.

// const p1 = Promise.reject("Error A");
// const p2 = Promise.resolve("Success B");
// const p3 = Promise.resolve("Success C");

// Promise.any([p1, p2, p3])
//     .then((result) => console.log(result))
//     .catch((error) => console.log(error));
//Success B Since p2 is the first fulfilled Promise in the input array, it wins.

// const p1 = Promise.resolve(10);
// const p2 = Promise.reject(20);
// const p3 = Promise.resolve(30);

// Promise.allSettled([p1, p2, p3])
//     .then((result) => {
//         console.log(result[1].status);
//         console.log(result[1].value);
//     });//rejected undefined
// [
//     { status: "fulfilled", value: 10 },
//     { status: "rejected", reason: 20 },
//     { status: "fulfilled", value: 30 }
// ]
//Notice that it has a reason property, not a value property.

// const p1 = Promise.resolve(10);
// const p2 = Promise.reject(20);
// const p3 = Promise.resolve(30);

// Promise.all([p1, p2, p3])
//     .then((result) => {
//         console.log("Success:", result);
//     })
//     .catch((error) => {
//         console.log("Failed:", error);
//     }); //Failed: 20
// Since one Promise rejects, Promise.all() rejects.
// Therefore, .then() is skipped and .catch() executes.

// const p1 = Promise.resolve("First");

// const p2 = new Promise((resolve) => {
//     resolve("Second");
//     resolve("Third");
// });

// Promise.race([p1, p2])
//     .then((result) => {
//         console.log(result);
//     });//First

// const p1 = Promise.reject("Error 1");
// const p2 = Promise.reject("Error 2");

// Promise.any([p1, p2])
//     .catch((error) => {
//         console.log(error.name);
//         console.log(error.errors[0]);
//         console.log(error.errors[1]);
//     });
// AggregateError
// Error 1
// Error 2