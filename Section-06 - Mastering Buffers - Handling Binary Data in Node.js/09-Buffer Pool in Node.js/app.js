import {Buffer} from 'buffer'

Buffer.poolSize=10000   // only appiled to the 2 pool not the 1 one which is created while node is runing 

//conditon for alloc unsafe to use buffer pull 
// buffer size < buffer.poolsize / 2
//our buffer pool size ia 8192  
// and buffer take 8 byte of it so it take 4095+4095-6 to create a difernt arrary buffer pool for it 
//otherwise it will use the same arrary buffer pool 
const a = Buffer.alloc(4)
const b = Buffer.allocUnsafe(4095)
const c = Buffer.allocUnsafe(4095-6)
b[2]=97;
c[0]=101;


console.log(a.byteLength)
console.log(b.byteLength)

console.log(a.buffer.byteLength)
console.log(b.buffer.byteLength)


