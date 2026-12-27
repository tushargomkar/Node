// const a = new ArrayBuffer(4)
// const uint8Array= new Uint8Array(a)
// console.log(uint8Array.buffer)


// const uint8Array =new Uint8Array(4);


// uint8Array[0]=0xbe;
// uint8Array[1]=0x8a;
// console.log(uint8Array.buffer)


// const uint8Array =new Uint8Array([0xff,0,0xfe,0x8e])
// const uint8Array1 =new Uint8Array(4).fill(0xff)

// console.log(uint8Array)
// console.log(uint8Array1)


//how to resize the array buffer 

const a =new ArrayBuffer(4,{ maxByteLength:16})

console.log(a)
const b=a.transfer()
a.resize(8)
console.log(a)

console.log(b)



