const a =new ArrayBuffer(4)

const view = new DataView(a)


view.setInt8(0,80)
view.setInt8(1,0b01010000)
view.setInt8(2,0x50)
view.setInt8(3,0o120)

console.log(a)




//get senirio

view.setInt8(0,-1)
view.setInt8(1,127)
view.setInt8(2,128)


// readed as the singed interger 
console.log(view.getInt8(0))  // -1
console.log(view.getInt8(1))  // 127
console.log(view.getInt8(2))  // -128

//read as the unsigned integer 
console.log(view.getUint8(0))  // 255
console.log(view.getUint8(1))  // 127
console.log(view.getUint8(2))  // 128