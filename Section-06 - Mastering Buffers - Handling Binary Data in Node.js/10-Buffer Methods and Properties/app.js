import {Buffer} from 'buffer'
import fs from 'node:fs/promises'

const nodeBuffer = Buffer.from("Hellow World!",'utf-16le')


//use create the nodeBuffer with 16le while reading still we can read using utf-8
//as zero will be ignored 
console.log(nodeBuffer.toString('utf-8')) 
console.log(nodeBuffer.toString('utf-16le')) 

//but for writr will will not be te same bull will be added to so we have to use the encoding which was used for 

fs.writeFile('file.txt',nodeBuffer)

// for utf 8 it will look like  open file in utf 8 

const nodeBuffer2 = Buffer.from('abc')

console.log(nodeBuffer2)


console.log(nodeBuffer2.toString('hex'))



const buffernode = Buffer.alloc(8)

// /buffernode.write
buffernode.write("abc",'utf-8')

console.log(buffernode.toString())


//toJson()

const bufferJson= buffernode.toJSON()

console.log(bufferJson)


//slice emthod
//console.log(nodeBuffer.slice(5,8).toString())
console.log(nodeBuffer.subarray(2).toString())


//copy method

const buff1= Buffer.from('Hellow world')
const buff2= Buffer.from('abcd')


buff1.copy(buff2,0,5)
console.log(buff1.toString())
console.log(buff2.toString())



// console.log(buff1.includes('He'))
// console.log(buff1.includes('He',5,10))


console.log(buff1.fill(1));


console.log(buff1.readInt8(1));



const emptyBuffer = Buffer.alloc(8)

// console.log(emptyBuffer.writeInt8(0x65));
// console.log(emptyBuffer.writeInt16LE(0x65,0));
// console.log(emptyBuffer.writeInt16LE(0x65,2));

console.log(emptyBuffer.writeInt16BE(0x65,0));
console.log(emptyBuffer.writeInt16BE(0x67,2));

console.log(emptyBuffer);


//properties 

console.log(buff1.buffer);
console.log(buff1.byteLength);
console.log(buff1.byteOffset);
console.log(buff1.length);