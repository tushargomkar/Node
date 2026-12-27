import fs from 'fs/promises'
const uint8= new Uint8Array([0x54,0x55,0x53,0x48,0x41,0x52])

// const a =uint8.buffer()

// const decoder = new TextDecoder()

// console.log(decoder.decode(uint8))
// fs.writeFile('bufferText.txt',uint8)


//writing in file uusing the dataView 

const view = new DataView(uint8.buffer)

console.log(view)

fs.writeFile('buffer_Text.txt',view)
