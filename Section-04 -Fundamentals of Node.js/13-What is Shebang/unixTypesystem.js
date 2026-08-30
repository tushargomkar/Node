#!/usr/bin/env node

console.log('Hi using shebang which tell the bash that which excatable to use to run the file')
console.log('we can use the same commdand that we use ./file name to run ')
console.log('can be used in the bash terminal  only ')

var count=0;
setInterval(()=>{
 count+=1
 console.log(count)
},500)