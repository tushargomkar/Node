console.log(' is the current file susyem ');

const {name ,age }  = require('./timer.js')
console.log(name, age)


// import timer from './timer.js'
// with common js modules 
// (async ()=>{  
//   const result = await fetch('https://jsonplaceholder.typicode.com/todos');
//   console.log(result);
// })();


// // with es6 module 
// const result = await fetch('https://jsonplaceholder.typicode.com/todos');
// console.log(result);