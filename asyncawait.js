// async function greet(){
//     return "Hello Haritha"
// }
// console.log(greet()) //Promise { 'Hello Haritha' }
// greet().then(value=>{
//     console.log(value) //Hello Haritha
// }) //Even though we return a normal string, JavaScript automatically wraps it in a fulfilled Promise.

// async makes a function return a Promise.
// If you return a normal value, it becomes a fulfilled Promise.
// If you throw an error inside an async function, its returned Promise becomes rejected.

// async function test() {
//     return 100;
// }

// test().then((result) => {
//     console.log(result);
// }); //100
// Conceptually, JavaScript treats it like:
// function test() {
//     return Promise.resolve(100);
// }

// async function getData(){
//     const res=await Promise.resolve("Hello")
//     console.log(res)
// }
// getData() //Hello
// Here Promise.resolve("Hello") creates a fulfilled Promise.
// await gets its value: "Hello".
// result stores "Hello".
// console.log() prints it.

// async function greet(){
//     const res=await Promise.resolve(50)
//     console.log(res)
// }
// greet()
// console.log("Hello") //Hello 50
// Step 1: greet() is called.
// Step 2: Promise.resolve(50) creates an already fulfilled Promise.
// Step 3: await pauses the execution of the greet() function and schedules its continuation as a microtask.
// Step 4: JavaScript continues executing the synchronous code outside the async function.
// Remember:
// - await pauses the async function, not the entire JavaScript program.
// - Code after await runs asynchronously as a microtask.
// - Synchronous code executes before microtasks.

// console.log("Start")
// async function greet(){
//     console.log("Inside async")
//     await Promise.resolve("Hello") //The Promise is already fulfilled, but await pauses the function and schedules the remaining code as a microtask.
//     console.log("After await")
// }
// greet() // The async function starts executing immediately.
// console.log("End") //JavaScript continues with synchronous execution
//Output: Start
// Inside async
// End
// After await
// //An async function executes synchronously until it reaches its first await. The code after await resumes asynchronously.

// console.log("A")
// async function first(){
//     console.log("B")
//     await Promise.resolve()
//     console.log("C")
// }
// async function second(){
//     console.log("D")
//     await first()
//     console.log("E")
// }
// second()
// console.log("F") //Output A D B F C E.
// Output Explanation: A
// The second() function starts executing immediately. prints D
// Now first() starts executing.
// Inside first():B
// first() pauses and schedules its continuation as a microtask.
// The second() function also pauses because it is waiting for first() to complete.
// JavaScript continues with synchronous execution: F
// The microtask resumes first(): C
// Now first() completes. The second() function resumes: E

// console.log("Start")
// async function test(){
//     console.log("A")
//     await Promise.resolve()
//     console.log("B")
// }
// test()
// Promise.resolve().then(()=>console.log("C"))
// console.log("End")
// Remember: async doesn't mean the entire function executes asynchronously. Only the continuation after await is deferred.

// Output: Start A End B C

// 1. console.log("Start") prints Start.
// 2. test() is called and starts executing immediately.
// 3. console.log("A") prints A.
// 4. await Promise.resolve() pauses test() and schedules B as a microtask.
// 5. Promise.resolve().then() schedules C as another microtask.
// 6. Synchronous execution continues and console.log("End") prints End.
// 7. The first microtask executes and prints B.
// 8. The second microtask executes and prints C.
// 9. Microtasks execute in FIFO order (First In, First Out).

// console.log("Start")
// async function test(){
//     console.log("A")
//     await Promise.resolve()
//     console.log("B")

//     await Promise.resolve()
//     console.log("C")

// }
// test()
// Promise.resolve().then(()=>{
//     console.log("D")
// })
// console.log("End")
// Output: Start A End B D C

// 1. console.log("Start") prints Start.
// 2. test() starts executing immediately.
// 3. console.log("A") prints A.
// 4. First await pauses test() and schedules B as a microtask.
// 5. Promise.resolve().then() schedules D as another microtask.
// 6. Synchronous execution continues and prints End.
// 7. First microtask executes and prints B.
// 8. Second await pauses test() again and schedules C as a microtask.
// 9. The already queued D microtask executes and prints D.
// 10. Finally, C executes and prints C.

//Only after synchronous execution finishes does JavaScript process microtasks.

// console.log("1")
// Promise.resolve().then(()=>{
//     console.log("2")
// })
// async function test(){
//     console.log("3")
//     await Promise.resolve()
//     console.log("4")
// }
// test();
// console.log("5")
// Output: 1 3 5 2 4

// 1. console.log("1") prints 1.
// 2. Promise.resolve().then() schedules 2 as a microtask.
// 3. test() starts executing immediately.
// 4. console.log("3") prints 3.
// 5. await Promise.resolve() pauses test() and schedules 4 as a microtask.
// 6. Synchronous execution continues and console.log("5") prints 5.
// 7. The first microtask executes and prints 2.
// 8. The second microtask executes and prints 4.
// 9. Microtasks execute in FIFO order.

// console.log("Start")
// const p1=Promise.resolve("A")
// const p2=Promise.reject("Error")
// Promise.all([p1, p2])
//     .then(value=>{
//         console.log(value)
//     })
//     .catch(err=>console.log(err))
// console.log("End") //Start
// End
// Error

// Output: Start End Error

// 1. console.log("Start") prints Start.
// 2. p1 is created as an already fulfilled Promise with value "A".
// 3. p2 is created as an already rejected Promise with reason "Error".
// 4. Promise.all() receives both Promises.
// 5. Since p2 is rejected, Promise.all() immediately rejects.
// 6. The .catch() callback is scheduled as a microtask.
// 7. Synchronous execution continues and prints End.
// 8. The microtask executes and .catch() prints Error.
// 9. The .then() callback is skipped because Promise.all() was rejected.

// console.log("Start")
// async function test(){
//     console.log("A")
//     const res=await 100;
//     console.log(res)
//     console.log("B")
// }
// test()
// console.log("End")
// Output:Start A End 100 B
// console.log("Start") → prints Start.
// test() is called.
// console.log("A") → prints A.
// JavaScript encounters await 100.
// Even though 100 is a normal value, await pauses the async function and schedules its continuation as a microtask.
// JavaScript continues executing outside the function.
// console.log("End") → prints End.
// The microtask resumes the async function.
// result contains 100, so it prints 100.
// console.log("B") prints B.


// Question: Understand multiple await statements with normal values.

// async function test() {
//     console.log("A");

//     const x = await 10;
//     console.log("B", x);

//     const y = await 20;
//     console.log("C", y);
// }

// console.log("Start");
// test();
// console.log("End");

// Output:
// Start
// A
// End
// B 10
// C 20

// Step-by-step explanation:

// 1. console.log("Start") prints Start.

// 2. test() is called, and the async function starts executing immediately.

// 3. console.log("A") prints A.

// 4. JavaScript encounters await 10.
//    Even though 10 is a normal value, await pauses the async function
//    and schedules its continuation as a microtask.

// 5. JavaScript continues executing the synchronous code outside
//    the async function.

// 6. console.log("End") prints End.

// 7. The first microtask resumes the async function.
//    The value 10 is assigned to x.

// 8. console.log("B", x) prints B 10.

// 9. JavaScript encounters the second await 20.
//    The async function pauses again, and its continuation is
//    scheduled as another microtask.

// 10. The next microtask resumes the async function.
//     The value 20 is assigned to y.

// 11. console.log("C", y) prints C 20.

// console.log("Start");

// async function first() {
//     console.log("A");
//     await Promise.resolve();
//     console.log("B");
// }

// async function second() {
//     console.log("C");
//     await first();
//     console.log("D");
// }

// second();

// Promise.resolve().then(() => {
//     console.log("E");
// });

// console.log("End");
// Output: Start C A End B E D

// 1. console.log("Start") prints Start.
// 2. second() is called and starts executing immediately.
// 3. console.log("C") prints C.
// 4. await first() calls first() immediately.
// 5. Inside first(), console.log("A") prints A.
// 6. first() encounters await and schedules B as a microtask.
// 7. second() pauses because it is waiting for first() to complete.
// 8. Promise.resolve().then() schedules E as another microtask.
// 9. Synchronous execution continues and prints End.
// 10. First microtask executes and prints B.
// 11. first() completes, scheduling second()'s continuation (D) as a microtask.
// 12. E was already waiting, so it executes before D.
// 13. Finally, D executes.

// console.log("Start");

// Promise.resolve()
//     .then(() => {
//         console.log("A");
//     })
//     .then(() => {
//         console.log("B");
//     });

// async function test() {
//     console.log("C");
//     await Promise.resolve();
//     console.log("D");
// }

// test();

// console.log("End");

// Output: Start C End A B D

// 1. console.log("Start") prints Start.
// 2. Promise.resolve().then() schedules the first callback (A) as a microtask.
// 3. The second .then() waits for the first .then() to complete.
// 4. test() starts executing immediately.
// 5. console.log("C") prints C.
// 6. await Promise.resolve() pauses test() and schedules D as a microtask.
// 7. Synchronous execution continues and prints End.
// 8. The first Promise callback executes and prints A.
// 9. The second .then() callback is scheduled as a microtask and prints B.
// 10. The already scheduled async continuation executes and prints D.

// console.log("Start");

// async function test() {
//     const result = await Promise.all([
//         Promise.resolve("A"),
//         Promise.resolve("B")
//     ]);

//     console.log(result);
//     console.log("End");
// }

// test();

// console.log("Outside");

// Output: Start Outside ["A", "B"] End

// 1. console.log("Start") prints Start.
// 2. test() is called and starts executing immediately.
// 3. Promise.all() receives two already fulfilled Promises.
// 4. Promise.all() returns a Promise containing the combined result ["A", "B"].
// 5. await pauses test() and schedules its continuation as a microtask.
// 6. Synchronous execution continues outside the function.
// 7. console.log("Outside") prints Outside.
// 8. The microtask resumes test() and prints ["A", "B"].
// 9. console.log("End") prints End.

// async function getData(){
//     try{
//         const result=await Promise.reject("Something went wrong");
//         console.log("Haritha")
//     }
//     catch(error){
//         console.log(error)
//     }
// }
// getData() //Something went wrong

// async function test(){
//     console.log("A")
//     try{
//         console.log("B")
//         await Promise.reject("Error")
//         console.log("C")
//     }catch(error){
//         console.log(error)
//     }
//     console.log("D")
// }
// console.log("Start")
// test()
// console.log("End")
// Output:
// Start
// A
// B
// End
// Error
// D

// async function test(){
//     console.log("A")
//     await Promise.reject("Failed")
//     console.log("B")
// }
// console.log("Start")
// test()
// console.log("End") //Start A End  Uncaught (in promise) Failed

// async function test(){
//     console.log("A")
//     await Promise.reject("Failed")
//     console.log("B")
// }
// console.log("Start")
// test().catch(error=>console.log(error))
// console.log("End") //Start A End Failed 

// async function test(){
//     try{
//         await Promise.reject("Error")
//     }catch(err){
//         console.log("Caught: ", err)
//     }
//     console.log("End")
// }
// test().catch(err=>console.log("outside: ", err)) //Caught:  Error End

// Step-by-step explanation:
// 1. test() is called and execution enters the try block.
// 2. await encounters a rejected Promise with reason "Error".
// 3. The async function pauses and resumes as a microtask.
// 4. The rejection is handled by the internal catch block.
// 5. console.log("Caught:", err) prints Caught: Error.
// 6. Execution continues after the catch block.
// 7. console.log("End") prints End.
// 8. The async function returns a fulfilled Promise with undefined.
// 9. External .catch() does not execute because the rejection was already handled.

// async function test(){
//     try{
//         await Promise.reject("Error")
//     }catch(err){
//         console.log("caught: ", err)
//         throw err;
//     }
//     console.log("End")
// }
// test().catch(err=>{
//     console.log("Outside: ", err)
// })
// Output: Caught: Error → Outside: Error

// Step-by-step explanation:
// 1. test() is called and execution enters the try block.
// 2. await encounters a rejected Promise with reason "Error".
// 3. The async function pauses and resumes as a microtask.
// 4. The internal catch block handles the rejection and prints Caught: Error.
// 5. throw err rethrows the same error.
// 6. The async function returns a rejected Promise.
// 7. console.log("End") is skipped because the error is rethrown.
// 8. The external .catch() handles the rejection and prints Outside: Error.

// async function test(){
//     try{
//         console.log("A")
//         await Promise.resolve()
//         console.log("B")
//         await Promise.reject("Failed")
//         console.log("C")
//     }catch(err){
//         console.log(err)
//     }
//     console.log("D")
// }
// console.log("Start")
// test()
// console.log("End") //Start A End B Failed D

//Sequential Execution
// async function test(){
//     const a=await Promise.resolve("A")
//     const b=await Promise.resolve("B")
//     console.log(a, b)
// }
// test() //A B

//Parallel Execution
// async function test(){
//     const a=Promise.resolve("A")
//     const b=Promise.resolve("B")
//     const res=await Promise.all([a, b])
//     console.log(res)
// }
// test() //[ 'A', 'B' ]

// async function test(){
//     const a=new Promise((resolve, reject)=>{
//         setTimeout(()=>{console.log("A")}, 3000)
//     })
//     const b=new Promise((resolve, reject)=>{
//         setTimeout(()=>{console.log("B")}, 1000)
//     })
// }
// test() //B A
//Remember, these Promises never call resolve() or reject(), so they remain pending. But the timers still execute.

// async function test(){
//     const a=new Promise((resolve, reject)=>{
//         setTimeout(()=>{resolve("A")}, 3000)
//     })
//     const b=new Promise((resolve, reject)=>{
//         setTimeout(()=>{resolve("B")}, 1000)
//     })
//     Promise.all([a, b])
//         .then(value=>console.log(value))
// }
// test() //['A', 'B']
//B resolves after 1 second.
// A resolves after 3 seconds.
// Promise.all() waits for both.
// The result is still [ 'A', 'B' ] because original input order is maintained.
// async function test() {
//     console.log("A");

//     const p1 = await Promise.resolve(10);
//     console.log("B", p1);

//     const p2 = await Promise.resolve(20);
//     console.log("C", p2);
// }

// console.log("Start");
// test();
// console.log("End"); //Start A End B 10 C 20
// 1. "Start" is printed, and test() starts executing.
// 2. "A" is printed, and the first await pauses the function.
// 3. Synchronous execution continues and prints "End".
// 4. The first await resumes, p1 receives 10, and "B 10" is printed.
// 5. The second await pauses the function again.
// 6. The second await resumes, p2 receives 20, and "C 20" is printed.

// async function test() {
//     const p1 = Promise.resolve("A");
//     const p2 = Promise.resolve("B");

//     console.log("Start");

//     const result = await Promise.all([p1, p2]);

//     console.log(result);
//     console.log("End");
// }

// console.log("Outside");
// test();
// console.log("Finish");
// Output: Outside Start Finish [ 'A', 'B' ] End

// Step-by-step explanation:
// 1. "Outside" is printed.
// 2. test() starts executing and prints "Start".
// 3. p1 and p2 are already fulfilled Promises.
// 4. Promise.all() combines both Promises, and await pauses the async function.
// 5. Synchronous execution continues and prints "Finish".
// 6. The async function resumes after the Promise.all() result is available.
// 7. console.log(result) prints [ 'A', 'B' ].
// 8. console.log("End") prints End.

// async function test() {
//     const p1 = new Promise(resolve => {
//         setTimeout(() => resolve("A"), 3000);
//     });

//     const p2 = new Promise(resolve => {
//         setTimeout(() => resolve("B"), 1000);
//     });

//     const p3 = new Promise(resolve => {
//         setTimeout(() => resolve("C"), 2000);
//     });

//     const result = await Promise.all([p1, p2, p3]);

//     console.log(result);
// }

// test();
// console.log("Start"); //Output: Start [ 'A', 'B', 'C' ]

// async function test(){
//     const p1=new Promise((resolve)=>setTimeout(()=>resolve("3Sec"), 3000))
//     const p2=new Promise((resolve)=>setTimeout(()=>resolve("2Sec"), 2000))
//     const p3=new Promise((resolve)=>setTimeout(()=>resolve("1Sec"), 1000))
//     Promise.all([p1, p2, p3])
//     .then(value=>console.log(value))
// }
// test() //[ '3Sec', '2Sec', '1Sec' ]
//Remember: Sequential = add all durations. Parallel = approximately the longest duration.
// async function test() {
//     console.log("Start");

//     const a = new Promise(resolve =>
//         setTimeout(() => resolve("A"), 3000)
//     );

//     const b = new Promise(resolve =>
//         setTimeout(() => resolve("B"), 1000)
//     );

//     const result = await Promise.all([a, b]);

//     console.log(result);
//     console.log("End");
// }

// test(); //Start [ 'A', 'B' ] End

// async function test() {
//     const a = new Promise(resolve =>
//         setTimeout(() => resolve("A"), 2000)
//     );

//     const b = new Promise((resolve, reject) =>
//         setTimeout(() => reject("Error B"), 1000)
//     );

//     try {
//         const result = await Promise.all([a, b]);
//         console.log(result);
//     } catch (error) {
//         console.log(error);
//     }
// }

// test(); //Error B