import {Buffer} from 'buffer'


const nodebuffer = new Buffer.alloc(1000)
const nodebuffer1 = new Buffer.allocUnsafe(1000)


//alloc and unsafe is that allow will ad the specfic byte with zero in int 
//but the unsafe method is fast but will add random cunck of 
// data in it which might leak the data or sensitive information 
//we can use unsafe only when we need toi fill the array with fill method 

// console.log(nodebuffer)
// console.log(nodebuffer1)



console.log(nodebuffer.toString())
console.log(nodebuffer1.toString())