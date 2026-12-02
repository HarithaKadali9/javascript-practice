// const arr=[10, 20, 30, 40, 50]
// const [a, b, ...rest]=arr
// console.log(a)
// console.log(b)
// console.log(rest)
// 10
// 20
// [ 30, 40, 50 ]

// const arr=[10]
// const [a, b=20, ...rest]=arr
// console.log(a)
// console.log(b)
// console.log(rest)
// 10
// 20
// // []
// a → Gets the first element → 10.
// b = 20 → Second element doesn't exist, so default value 20 is assigned.
// ...rest → Collects all remaining elements. There are no remaining elements, so it becomes an empty array [].
// let a=10;
// let b=20;
// [a, b]=[b, a];
// console.log(a);
// console.log(b);
//20 10
//Remember: JavaScript evaluates all the right-hand values before assigning them. That's why the original values aren't lost during swapping.

// const arr1=[10, 20, 30]
// const arr2=[...arr1, 40, 50]
// console.log(arr2) //[ 10, 20, 30, 40, 50 ]

