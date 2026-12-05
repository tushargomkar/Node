// const a =new ArrayBuffer(0.5 *1024 *1024 *1024)

// const view =new DataView(a)


// for( i=0;i<view.byteLength; i++){
//     view.setUint8(i, i+1)

// }

// console.log(view)




const a  =new ArrayBuffer(4)
const view =new DataView(a)

view.setUint8(0,78)
view.setUint8(1,111)
view.setUint8(2,100)
view.setUint8(3,101)


console.log(new Uint8Array(a))

const b= new TextDecoder().decode(a)

console.log(b)

