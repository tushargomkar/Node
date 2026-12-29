import {Buffer,constants} from 'buffer'

// Buffer.poolSize=10000   // only appiled to the 2 pool not the 1 one which is created while node is runing 

//conditon for alloc unsafe to use buffer pull 
// buffer size < buffer.poolsize / 2
//our buffer pool size ia 8192  
// and buffer take 8 byte of it so it take 4095+4095-6 to create a difernt arrary buffer pool for it 
//otherwise it will use the same arrary buffer pool 
const a = Buffer.alloc(4)
const z = Buffer.alloc(4)

const joinBuffer = Buffer.concat([a,z])

const b = Buffer.allocUnsafe(4095)
const c = Buffer.allocUnsafe(4095)
const d = Buffer.from('abc')
b[2]=97;
c[0]=101;


console.log(a.byteLength)
console.log(b.byteLength)

console.log(a.buffer.byteLength)
console.log(b.buffer.byteLength)


console.log(constants.MAX_LENGTH)
console.log(constants.MAX_STRING_LENGTH)




//Buffer.allocUnsafeSlow
//it will not asisng zero to the buffer array 
// but this will not bee  using the buffer pool like unsafe 
// ..but will the faster that the alloc 
//used when we ned to fill it imedalty other wise it will have junk data


const x= Buffer.allocUnsafe(4)  // 8192 buffer poolsize

const y=Buffer.allocUnsafeSlow(4) // 4

console.log(x.buffer.byteLength) // 8192 buffer poolsize
console.log(y.buffer.byteLength) // 4