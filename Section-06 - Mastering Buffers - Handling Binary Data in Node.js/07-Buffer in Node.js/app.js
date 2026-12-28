import {Buffer} from 'buffer'
const a = new ArrayBuffer(4)
const uint8Array = new Uint8Array(a)

//buffer.from we can assing the created buffer like a but in alloc it 
// will create the empty array with zero byte
const nodeBuffer = new Buffer.from(a)


nodeBuffer[0]=0x34
nodeBuffer[1]=0x3f
nodeBuffer[2]=0x3d
nodeBuffer[3]=0x65


console.log(uint8Array.buffer)
console.log(nodeBuffer.buffer)